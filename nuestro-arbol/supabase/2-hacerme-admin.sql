-- Ejecuta esto DESPUÉS de crear tu usuario en Authentication > Users.
-- Cambia SOLO el correo entre comillas por el que usaste al crear tu cuenta.
insert into public.admins (user_id)
select id from auth.users where email = 'CAMBIA-ESTO@tucorreo.com'
on conflict do nothing;

-- Comprobación: debe mostrar 1 fila con tu correo.
select u.email from public.admins a join auth.users u on u.id = a.user_id;
