/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_MODEL_GLB_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
