# Guía paso a paso: conectar tu árbol con Supabase

## 0. Qué ha cambiado
**Modificados:** `js/storage.js` (ahora habla con Supabase; si no está configurado usa el almacenamiento local de siempre), `js/app.js` (espera confirmación antes de crear el regalo, reintentos y cambios en vivo), `js/gifts.js` (guarda el nº de posición del regalo), `js/config.js` (un texto nuevo), `index.html` (carga la librería de Supabase), `README.txt`.
**Nuevos:** `js/supabase-config.js` (aquí pones tus 2 datos), `admin.html` (tu apartado privado), `supabase/1-setup.sql`, `supabase/2-hacerme-admin.sql`, `iniciar-servidor.bat` / `.command`, esta guía.

## 1. Crear el proyecto en Supabase
1. Entra en **supabase.com** → **Start your project** → regístrate (gratis).
2. Pulsa **New project**. Nombre: `arbol`. Inventa una contraseña de base de datos y guárdala. Región: la más cercana (p. ej. *West EU*). **Create new project** y espera 1-2 minutos.

## 2. Copiar la URL y la clave pública
Menú izquierdo → **Project Settings** (rueda dentada) → **API Keys** / **Data API**. Copia:
- **Project URL** (`https://xxxx.supabase.co`)
- La clave **anon** (o **publishable**). ⚠️ Nunca uses la `service_role` ni la `secret`.

## 3. Pegarlas en el proyecto
Abre `js/supabase-config.js` con el Bloc de notas y pon la URL y la clave entre las comillas. Guarda.

## 4. Ejecutar el SQL
1. En Supabase: **SQL Editor** → **New query**.
2. Abre `supabase/1-setup.sql`, copia todo, pégalo y pulsa **Run**. Debe decir *Success*.

## 5. Activar el acceso anónimo (para ella)
**Authentication** → **Sign In / Providers** → activa **Allow anonymous sign-ins** → **Save**.

## 6. Crear tu cuenta privada
1. **Authentication** → **Users** → **Add user** → **Create new user**.
2. Tu correo y una contraseña. Marca **Auto Confirm User**. **Create user**.
3. **SQL Editor** → New query → abre `supabase/2-hacerme-admin.sql`, cambia `CAMBIA-ESTO@tucorreo.com` por tu correo, pégalo y **Run**. Debe mostrar tu correo en el resultado.

## 7. Probarlo en tu ordenador
Haz **doble clic en `index.html`**: con la URL y la clave puestas, ya usa Supabase (y sin ellas, el almacenamiento local de prueba). Lo mismo con `admin.html`.
Si tu navegador diera algún problema con `file://`, usa el servidor incluido: `iniciar-servidor.bat` (Windows) o `iniciar-servidor.command` (Mac) y abre `http://localhost:8080`.

## 8. Comprobar que guarda
1. En la web: Comenzar → guarda el árbol → **Dejar mi deseo** → escribe → **Enviar**. Aparece el regalo.
2. Supabase → **Table Editor** → `messages`: verás tu mensaje. En `tree_config`, tu personalización.
3. Recarga la web: el regalo sigue en el mismo sitio y con el mismo aspecto. Púlsalo: se abre con título, texto y fecha.

## 9. Tu apartado privado
Abre `admin.html` con doble clic (o `tu-web/admin.html` cuando esté publicada), entra con tu correo y contraseña. Verás todos los mensajes, con botón para ordenar y actualizar (también se actualiza solo).

## 10. Borrar un mensaje desde Supabase
1. Deja la web abierta. En Supabase → **Table Editor** → `messages`.
2. Marca la casilla de la fila → **Delete 1 row** → confirma.
3. En unos segundos el regalo desaparece del árbol sin recargar, y no vuelve al recargar.

## 11. Publicarla para que ella la use (imprescindible)
Ella necesita una dirección web. La forma más fácil y gratuita: **app.netlify.com/drop** → arrastra la carpeta `nuestro-arbol` completa. Te da un enlace; ese es el árbol, y `/admin.html` tu apartado privado.

## Cosas que debes saber
- **Dispositivos de ella:** su sesión anónima vive en el navegador donde abre el árbol. En otro móvil/ordenador sería una usuaria nueva (árbol vacío). Si quiere usar varios dispositivos, el siguiente paso sería darle una cuenta con correo; dímelo y lo añado.
- `index.html?reset` solo borra la copia local; **nunca** borra datos de Supabase.
- Sin internet, la web muestra la última copia guardada, pero **no deja crear regalos** hasta que haya conexión (el texto escrito no se pierde).
- Realtime: si fallara, la web consulta cada 15 s y al volver a la pestaña.
