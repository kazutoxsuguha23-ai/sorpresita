-- =====================================================================
-- NUESTRO ÁRBOL DE DESEOS · Configuración de Supabase
-- Pégalo ENTERO en Supabase > SQL Editor > New query > Run.
-- Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

-- 1) ADMINISTRADORES (solo tú). Se rellena con el archivo 2-hacerme-admin.sql
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

-- 2) CONFIGURACIÓN DEL ÁRBOL (una fila por usuario)
create table if not exists public.tree_config (
  user_id    uuid primary key default auth.uid() references auth.users(id) on delete cascade,
  tree       smallint not null default 0,
  lights     smallint not null default 0,
  star       smallint not null default 0,
  ornaments  smallint not null default 0,
  bg         smallint not null default 0,
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$ begin new.updated_at = now(); return new; end $$;
drop trigger if exists tree_config_touch on public.tree_config;
create trigger tree_config_touch before update on public.tree_config
  for each row execute function public.touch_updated_at();

-- 3) MENSAJES. El regalo (gift) vive DENTRO del mensaje: al borrar la fila,
--    el regalo desaparece con ella. Es imposible que quede un regalo huérfano.
create table if not exists public.messages (
  id         uuid primary key,                       -- lo genera la web (evita duplicados al reintentar)
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title      text,
  text       text not null check (length(btrim(text)) > 0),   -- sin límite de longitud
  gift       jsonb not null check (jsonb_typeof(gift) = 'object'),
  created_at timestamptz not null default now()
);
create index if not exists messages_user_idx    on public.messages (user_id);
create index if not exists messages_created_idx on public.messages (created_at);

-- 4) SEGURIDAD (RLS)
alter table public.admins      enable row level security;
alter table public.tree_config enable row level security;
alter table public.messages    enable row level security;

drop policy if exists admins_self_read on public.admins;
create policy admins_self_read on public.admins for select to authenticated
  using (user_id = auth.uid());

-- tree_config: cada usuario gestiona la suya; el admin puede leer todas
drop policy if exists cfg_select on public.tree_config;
drop policy if exists cfg_insert on public.tree_config;
drop policy if exists cfg_update on public.tree_config;
create policy cfg_select on public.tree_config for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy cfg_insert on public.tree_config for insert to authenticated
  with check (user_id = auth.uid());
create policy cfg_update on public.tree_config for update to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- messages: cada usuario ve/crea los suyos; el admin ve, edita y borra todos
drop policy if exists msg_select on public.messages;
drop policy if exists msg_insert on public.messages;
drop policy if exists msg_update on public.messages;
drop policy if exists msg_delete on public.messages;
create policy msg_select on public.messages for select to authenticated
  using (user_id = auth.uid() or public.is_admin());
create policy msg_insert on public.messages for insert to authenticated
  with check (user_id = auth.uid());
create policy msg_update on public.messages for update to authenticated
  using (public.is_admin()) with check (public.is_admin());
create policy msg_delete on public.messages for delete to authenticated
  using (public.is_admin());

-- 5) PERMISOS. Sin sesión (rol anon) no se puede tocar nada.
revoke all on public.admins, public.tree_config, public.messages from anon, authenticated;
grant select on public.admins to authenticated;
grant select, insert, update on public.tree_config to authenticated;
grant select, update, delete on public.messages to authenticated;
grant insert (id, user_id, title, text, gift) on public.messages to authenticated; -- created_at lo pone el servidor

-- 6) REALTIME: avisar a la web cuando se inserta, modifica o borra un mensaje
do $$ begin
  if not exists (select 1 from pg_publication_tables
                 where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'messages') then
    alter publication supabase_realtime add table public.messages;
  end if;
end $$;
