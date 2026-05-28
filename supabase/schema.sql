create extension if not exists pgcrypto;

create table if not exists public.properties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  price numeric(14, 2) not null check (price >= 0),
  location text not null,
  description text not null,
  bedrooms integer not null default 0 check (bedrooms >= 0),
  bathrooms integer not null default 0 check (bathrooms >= 0),
  square_meters integer not null check (square_meters > 0),
  property_type text not null,
  status text not null default 'sale' check (status in ('sale', 'rent', 'sold')),
  featured boolean not null default false,
  images text[] not null default '{}',
  amenities text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists properties_set_updated_at on public.properties;
create trigger properties_set_updated_at
before update on public.properties
for each row execute function public.set_updated_at();

create index if not exists properties_status_idx on public.properties(status);
create index if not exists properties_featured_idx on public.properties(featured);
create index if not exists properties_location_idx on public.properties using gin (to_tsvector('simple', location));
create index if not exists properties_title_idx on public.properties using gin (to_tsvector('simple', title));
create index if not exists properties_price_idx on public.properties(price);
create index if not exists properties_bedrooms_idx on public.properties(bedrooms);
create index if not exists properties_created_at_idx on public.properties(created_at desc);

alter table public.properties enable row level security;

drop policy if exists "Public can read properties" on public.properties;
create policy "Public can read properties"
on public.properties for select
to anon, authenticated
using (true);

drop policy if exists "Admin can insert properties" on public.properties;
create policy "Admin can insert properties"
on public.properties for insert
to authenticated
with check ((auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com');

drop policy if exists "Admin can update properties" on public.properties;
create policy "Admin can update properties"
on public.properties for update
to authenticated
using ((auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com')
with check ((auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com');

drop policy if exists "Admin can delete properties" on public.properties;
create policy "Admin can delete properties"
on public.properties for delete
to authenticated
using ((auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'property-images',
  'property-images',
  true,
  8388608,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Public can read property images" on storage.objects;
create policy "Public can read property images"
on storage.objects for select
to anon, authenticated
using (bucket_id = 'property-images');

drop policy if exists "Admin can upload property images" on storage.objects;
create policy "Admin can upload property images"
on storage.objects for insert
to authenticated
with check (
  bucket_id = 'property-images'
  and (auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com'
);

drop policy if exists "Admin can update property images" on storage.objects;
create policy "Admin can update property images"
on storage.objects for update
to authenticated
using (
  bucket_id = 'property-images'
  and (auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com'
);

drop policy if exists "Admin can delete property images" on storage.objects;
create policy "Admin can delete property images"
on storage.objects for delete
to authenticated
using (
  bucket_id = 'property-images'
  and (auth.jwt() ->> 'email') = 'pablomonteverde97@gmail.com'
);
