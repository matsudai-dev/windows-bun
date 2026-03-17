interface ViteTypeOptions {
	strictImportMetaEnv: unknown;
}

interface ImportMetaEnv {
	readonly VITE_TEST?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
