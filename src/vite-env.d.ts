/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_LARAVEL_URL?: string;
  readonly VITE_USE_BOOKING_API?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
