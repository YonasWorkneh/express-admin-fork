/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** REST API base URL, e.g. https://api.example.com */
  readonly VITE_API_BASE_URL: string;
  /** Socket.IO server URL. Optional: defaults to VITE_API_BASE_URL. */
  readonly VITE_SOCKET_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
