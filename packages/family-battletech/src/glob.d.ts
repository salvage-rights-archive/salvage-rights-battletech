/** Vite's own way to take in a folder of files. The host's build has its full types; this package uses only this form. */
interface ImportMeta {
  glob<T>(pattern: string, options: { eager: true; query: string; import: string }): Record<string, T>;
}
