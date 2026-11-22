create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('admin', 'customer_support')),
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = auth.uid()
      and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;
grant execute on function public.is_admin() to anon;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text,
  last_name text,
  phone text,
  date_of_birth date,
  gender text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  recipient_name text not null,
  phone text not null,
  address_line_1 text not null,
  address_line_2 text,
  landmark text,
  city text not null,
  state text not null,
  postal_code text not null,
  address_type text not null default 'home' check (address_type in ('home', 'work', 'other')),
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);

create unique index addresses_one_default_per_user
  on public.addresses(user_id) where is_default;

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  audience text not null check (audience in ('men', 'women', 'unisex')),
  is_active boolean not null default false,
  created_at timestamptz not null default now()
);

create table public.collections (
  id uuid primary key default gen_random_uuid(),
  collection_number integer not null unique check (collection_number > 0),
  slug text not null unique,
  name text not null,
  description text not null default '',
  image_url text,
  status text not null default 'draft' check (status in ('draft', 'upcoming', 'active', 'archived')),
  launch_at timestamptz,
  end_at timestamptz,
  created_at timestamptz not null default now(),
  check (end_at is null or launch_at is null or end_at > launch_at)
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text not null default '',
  category_id uuid not null references public.categories(id) on delete restrict,
  status text not null default 'draft' check (status in ('draft', 'published', 'retired')),
  price_minor integer not null check (price_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  fabric text,
  fit text,
  care text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null default '',
  sort_order integer not null default 0,
  unique (product_id, storage_path)
);

create table public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete restrict,
  sku text not null unique,
  color_name text not null,
  color_hex text,
  size text not null,
  price_minor integer check (price_minor is null or price_minor >= 0),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (product_id, color_name, size)
);

create table public.inventory (
  variant_id uuid primary key references public.product_variants(id) on delete restrict,
  quantity_on_hand integer not null default 0 check (quantity_on_hand >= 0),
  quantity_reserved integer not null default 0 check (quantity_reserved >= 0),
  updated_at timestamptz not null default now(),
  check (quantity_reserved <= quantity_on_hand)
);

create or replace function public.variant_available(p_variant_id uuid)
returns boolean
language sql
stable
security definer
set search_path = public, pg_temp
as $$
  select exists (
    select 1
    from public.product_variants v
    join public.products p on p.id = v.product_id
    join public.inventory i on i.variant_id = v.id
    where v.id = p_variant_id
      and v.is_active
      and p.status = 'published'
      and i.quantity_on_hand > i.quantity_reserved
  );
$$;

revoke all on function public.variant_available(uuid) from public;
grant execute on function public.variant_available(uuid) to anon, authenticated;

create table public.collection_products (
  collection_id uuid not null references public.collections(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  sort_order integer not null default 0,
  primary key (collection_id, product_id)
);

create or replace function public.assert_active_collection_design_count(p_collection_id uuid)
returns void
language plpgsql
security definer
set search_path = public, pg_temp
as $$
begin
  if not exists (
    select 1
    from public.collection_products cp
    join public.products p on p.id = cp.product_id
    where cp.collection_id = p_collection_id
      and p.status = 'published'
  ) then
    raise exception 'An active collection must contain published designs';
  end if;

  if exists (
    select p.category_id
    from public.collection_products cp
    join public.products p on p.id = cp.product_id
    where cp.collection_id = p_collection_id
      and p.status = 'published'
    group by p.category_id
    having count(distinct p.id) <> 21
  ) then
    raise exception 'Each category in an active collection must contain exactly 21 published designs';
  end if;
end;
$$;

create or replace function public.check_collection_design_count()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  affected_collection_id uuid;
begin
  if tg_table_name = 'collections' then
    if new.status = 'active' then
      perform public.assert_active_collection_design_count(new.id);
    end if;
    return new;
  end if;

  if tg_table_name = 'products' then
    for affected_collection_id in
      select distinct cp.collection_id
      from public.collection_products cp
      join public.collections c on c.id = cp.collection_id
      where cp.product_id = new.id
        and c.status = 'active'
    loop
      perform public.assert_active_collection_design_count(affected_collection_id);
    end loop;
    return new;
  end if;

  if tg_op <> 'INSERT' then
    affected_collection_id := old.collection_id;
    if exists (select 1 from public.collections where id = affected_collection_id and status = 'active') then
      perform public.assert_active_collection_design_count(affected_collection_id);
    end if;
  end if;
  if tg_op <> 'DELETE' then
    affected_collection_id := new.collection_id;
    if exists (select 1 from public.collections where id = affected_collection_id and status = 'active') then
      perform public.assert_active_collection_design_count(affected_collection_id);
    end if;
  end if;
  return null;
end;
$$;

revoke all on function public.assert_active_collection_design_count(uuid) from public;
revoke all on function public.check_collection_design_count() from public;

create trigger collections_require_21_designs
  before insert or update of status on public.collections
  for each row execute function public.check_collection_design_count();

create trigger collection_products_require_21_designs
  after insert or update or delete on public.collection_products
  for each row execute function public.check_collection_design_count();

create trigger products_require_21_designs
  after update of category_id, status on public.products
  for each row execute function public.check_collection_design_count();

create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  updated_at timestamptz not null default now()
);

create table public.cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references public.carts(id) on delete cascade,
  variant_id uuid not null references public.product_variants(id) on delete restrict,
  quantity integer not null check (quantity between 1 and 99),
  created_at timestamptz not null default now(),
  unique (cart_id, variant_id)
);

create table public.wishlists (
  user_id uuid primary key references auth.users(id) on delete cascade,
  updated_at timestamptz not null default now()
);

create table public.wishlist_items (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'packed', 'shipped', 'out_for_delivery', 'delivered', 'cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending', 'authorized', 'paid', 'failed', 'refunded')),
  currency text not null default 'INR' check (currency = 'INR'),
  subtotal_minor integer not null check (subtotal_minor >= 0),
  delivery_minor integer not null default 0 check (delivery_minor >= 0),
  total_minor integer not null check (total_minor >= 0),
  contact_email text not null,
  shipping_address jsonb not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  product_name text not null,
  sku text,
  color_name text not null,
  size text not null,
  quantity integer not null check (quantity > 0),
  unit_price_minor integer not null check (unit_price_minor >= 0),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  provider text not null,
  provider_payment_id text unique,
  status text not null check (status in ('created', 'authorized', 'captured', 'failed', 'refunded')),
  amount_minor integer not null check (amount_minor >= 0),
  currency text not null default 'INR' check (currency = 'INR'),
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.return_requests (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete restrict,
  order_item_id uuid not null references public.order_items(id) on delete restrict,
  user_id uuid references auth.users(id) on delete set null,
  reason text not null,
  status text not null default 'requested' check (status in ('requested', 'approved', 'rejected', 'received', 'refunded')),
  created_at timestamptz not null default now()
);

create table public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

create unique index newsletter_subscribers_email_lower_unique
  on public.newsletter_subscribers(lower(email));

create table public.journal_articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  summary text not null,
  body jsonb not null default '[]'::jsonb,
  hero_storage_path text,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.try_on_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  input_storage_path text not null,
  output_storage_path text,
  provider text,
  status text not null default 'pending' check (status in ('pending', 'processing', 'complete', 'failed', 'deleted')),
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index addresses_user_id_idx on public.addresses(user_id);
create index products_category_status_idx on public.products(category_id, status);
create index product_variants_product_active_idx on public.product_variants(product_id, is_active);
create index collection_products_product_id_idx on public.collection_products(product_id);
create index orders_user_created_idx on public.orders(user_id, created_at desc);
create index order_items_order_id_idx on public.order_items(order_id);
create index payments_order_id_idx on public.payments(order_id);
create index return_requests_user_created_idx on public.return_requests(user_id, created_at desc);
create index journal_articles_status_published_idx on public.journal_articles(status, published_at desc);
create index try_on_sessions_user_created_idx on public.try_on_sessions(user_id, created_at desc);

alter table public.user_roles enable row level security;
alter table public.profiles enable row level security;
alter table public.addresses enable row level security;
alter table public.categories enable row level security;
alter table public.collections enable row level security;
alter table public.products enable row level security;
alter table public.product_images enable row level security;
alter table public.product_variants enable row level security;
alter table public.inventory enable row level security;
alter table public.collection_products enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.wishlists enable row level security;
alter table public.wishlist_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payments enable row level security;
alter table public.return_requests enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.journal_articles enable row level security;
alter table public.try_on_sessions enable row level security;

create policy "Users read their own roles"
  on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy "Admins manage roles"
  on public.user_roles for all to authenticated
  using (public.is_admin()) with check (public.is_admin());

create policy "Users read their own profile"
  on public.profiles for select to authenticated using (id = auth.uid() or public.is_admin());
create policy "Users create their own profile"
  on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "Users update their own profile"
  on public.profiles for update to authenticated using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

create policy "Users manage their own addresses"
  on public.addresses for all to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

create policy "Read active categories"
  on public.categories for select to anon, authenticated using (is_active or public.is_admin());
create policy "Admins manage categories"
  on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read published collection schedule"
  on public.collections for select to anon, authenticated
  using (status in ('upcoming', 'active', 'archived') or public.is_admin());
create policy "Admins manage collections"
  on public.collections for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read published products"
  on public.products for select to anon, authenticated using (status = 'published' or public.is_admin());
create policy "Admins manage products"
  on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read images for published products"
  on public.product_images for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.status = 'published') or public.is_admin());
create policy "Admins manage product images"
  on public.product_images for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read active variants for published products"
  on public.product_variants for select to anon, authenticated
  using (is_active and exists (select 1 from public.products p where p.id = product_id and p.status = 'published') or public.is_admin());
create policy "Admins manage product variants"
  on public.product_variants for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage inventory"
  on public.inventory for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read active collection products"
  on public.collection_products for select to anon, authenticated
  using (
    exists (
      select 1 from public.collections c
      where c.id = collection_id and c.status in ('active', 'archived')
    )
    and exists (
      select 1 from public.products p
      where p.id = product_id and p.status = 'published'
    )
    or public.is_admin()
  );
create policy "Admins manage collection products"
  on public.collection_products for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users manage their own cart"
  on public.carts for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Users manage items in their own cart"
  on public.cart_items for all to authenticated
  using (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()))
  with check (exists (select 1 from public.carts c where c.id = cart_id and c.user_id = auth.uid()));

create policy "Users manage their own wishlist"
  on public.wishlists for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "Users manage items in their own wishlist"
  on public.wishlist_items for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "Users read their own orders"
  on public.orders for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "Admins manage orders"
  on public.orders for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users read items in their own orders"
  on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()) or public.is_admin());
create policy "Admins manage order items"
  on public.order_items for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users read payments for their own orders"
  on public.payments for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and o.user_id = auth.uid()) or public.is_admin());
create policy "Admins manage payments"
  on public.payments for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users read their own return requests"
  on public.return_requests for select to authenticated using (user_id = auth.uid() or public.is_admin());
create policy "Users request returns on their own delivered orders"
  on public.return_requests for insert to authenticated
  with check (
    user_id = auth.uid()
    and exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid() and o.status = 'delivered'
    )
    and exists (
      select 1 from public.order_items oi
      where oi.id = order_item_id and oi.order_id = return_requests.order_id
    )
  );
create policy "Admins manage return requests"
  on public.return_requests for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Read published journal articles"
  on public.journal_articles for select to anon, authenticated
  using (status = 'published' or public.is_admin());
create policy "Admins manage journal articles"
  on public.journal_articles for all to authenticated using (public.is_admin()) with check (public.is_admin());

create policy "Users manage their own try-on sessions"
  on public.try_on_sessions for all to authenticated
  using (user_id = auth.uid() or public.is_admin())
  with check (user_id = auth.uid() or public.is_admin());

grant select on public.categories, public.collections, public.products, public.product_images,
  public.product_variants, public.collection_products, public.journal_articles
  to anon;

grant select, insert, update, delete on public.user_roles, public.profiles, public.addresses,
  public.categories, public.collections, public.products, public.product_images,
  public.product_variants, public.inventory, public.collection_products, public.carts,
  public.cart_items, public.wishlists, public.wishlist_items, public.orders,
  public.order_items, public.payments, public.return_requests, public.newsletter_subscribers,
  public.journal_articles, public.try_on_sessions
  to authenticated;

grant usage on schema public to anon, authenticated;

comment on table public.inventory is 'Private inventory data; expose availability through public.variant_available(), never direct anonymous reads.';
comment on table public.newsletter_subscribers is 'Server-managed only. Do not grant anonymous insert or read access.';
comment on table public.payments is 'Server-managed only. Set paid status only after verified provider webhooks.';
