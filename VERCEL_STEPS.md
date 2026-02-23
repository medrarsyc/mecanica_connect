# Guía de Despliegue: Vercel + Supabase

Para poner "Mecánica Connect" en producción, sigue estos pasos:

## 1. Configurar Supabase (Base de Datos)
1. Ve a [Supabase.com](https://supabase.com/) y crea un nuevo proyecto llamado `MecanicaConnect`.
2. Una vez creado, ve al **SQL Editor** en el panel izquierdo.
3. Abre el archivo `supabase_schema.sql` (está en la raíz de tu proyecto local), copia todo el contenido y pégalo en el editor de Supabase. Dale a **Run**.
   * Esto creará las tablas de `activos`, `tecnicos` y `logs` con datos de prueba.
4. Ve a **Project Settings** > **API**. Copia la `Project URL` y la `service_role key` (o la `anon key`).

## 2. Configurar Variables de Entorno en Local
1. Abre el archivo `.env.local` en tu código.
2. Pega los valores que copiaste de Supabase:
   ```
   NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
   NEXT_PUBLIC_SUPABASE_ANON_KEY=tu_clave_anon_key
   ```
3. Reinicia tu servidor local (`npm run dev`) y la app ahora leerá los datos reales de la nube.

## 3. Desplegar en Vercel
1. Instala el CLI de Vercel si no lo tienes: `npm install -g vercel`
2. En la terminal, corre: `vercel`
3. Sigue los pasos:
   * **Set up and deploy?** yes
   * **Which scope?** tu usuario
   * **Link to existing project?** no
   * **What's your project's name?** mecanica-connect
   * **In which directory is your code located?** ./
4. **IMPORTANTE**: Cuando te pregunte por variables de entorno o cuando el proyecto esté creado en el dashboard de Vercel (vercel.com), añade las mismas variables que pusiste en `.env.local`.

## 4. ¿Por qué veas el diseño anterior?
Si todavía ves el diseño "retro", es probable que el navegador tenga la caché guardada o que el servidor de desarrollo necesite un "hard reset".
* **En el navegador**: Presiona `Ctrl + Shift + R` (o `Cmd + Shift + R`) para forzar la recarga sin caché.
* **En VS Code**: Detén el servidor (`Ctrl + C`) y bórralo todo corriendo `rm -rf .next` (o bórralo manualmente) y vuelve a correr `npm run dev`.
