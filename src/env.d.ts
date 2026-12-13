/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly SAMPLE_ONE_URL?: string;
  readonly SAMPLE_TWO_URL?: string;
  readonly PUBLIC_API_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare namespace App {
  interface Locals {
    signedIn: boolean;
  }
}
