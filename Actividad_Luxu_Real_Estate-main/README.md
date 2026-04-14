# Luxu Real Estate — Plataforma de propiedades residenciales de lujo

## Descripción
Luxu Real Estate es una plataforma premium diseñada para la búsqueda, gestión y visualización de propiedades de lujo. Con un enfoque en el minimalismo empresarial y la elegancia nórdica, ofrece una experiencia de usuario fluida para compradores y vendedores del mercado inmobiliario de alta gama.

## Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Base de Datos & Auth:** Supabase
- **Autenticación Social:** GitHub OAuth

## Instalación

1.  Clona el repositorio.
2.  Instala las dependencias:
    ```bash
    npm install
    ```
3.  Configura las variables de entorno en un archivo `.env.local`:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=TU_SUPABASE_URL_AQUI
    NEXT_PUBLIC_SUPABASE_ANON_KEY=TU_SUPABASE_ANON_KEY_AQUI
    NEXT_PUBLIC_SITE_URL=http://localhost:3000
    GITHUB_CLIENT_ID=TU_GITHUB_CLIENT_ID_AQUI
    GITHUB_CLIENT_SECRET=TU_GITHUB_CLIENT_SECRET_AQUI
    ```
4.  Inicia el servidor de desarrollo:
    ```bash
    npm run dev
    ```

## Configuración de Supabase y GitHub OAuth

1.  Crea un proyecto en [Supabase](https://supabase.com/).
2.  Ve a **Authentication > Providers** y habilita **GitHub**.
3.  En GitHub, crea una nueva **OAuth App** en **Settings > Developer settings**.
4.  Copia el `Client ID` y `Client Secret` a tu `.env.local`.
5.  Configura el `Callback URL` en GitHub con la URL proporcionada por Supabase.
