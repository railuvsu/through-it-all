-- Change the email below to your organizer email, then run all of this once
-- in Supabase > SQL Editor.
create table public.docs (
  col  text  not null check (col in ('songs','rsvp','outfits','ids')),
  id   text  not null,
  data jsonb not null check (length(data::text) < 260000),
  uid  uuid  not null default auth.uid(),
  primary key (col, id)   -- one row per song, so no double picks
);
alter table public.docs enable row level security;
grant select, insert, update, delete on public.docs to authenticated;

create function public.is_admin() returns boolean language sql stable as
$$ select coalesce(auth.jwt() ->> 'email', '') = 'riana.monserrat07@gmail.com' $$;

-- Photos (ids) are visible only to their sender and the organizer
create policy "read" on public.docs for select to authenticated
  using (col <> 'ids' or uid = auth.uid() or public.is_admin());

create policy "add" on public.docs for insert to authenticated
  with check (uid = auth.uid() and (col = 'songs' or id = auth.uid()::text));

create policy "change own" on public.docs for update to authenticated
  using (uid = auth.uid())
  with check (uid = auth.uid() and (col = 'songs' or id = auth.uid()::text));

create policy "remove" on public.docs for delete to authenticated
  using (uid = auth.uid() or public.is_admin());
