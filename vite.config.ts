import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild: ssrBuild }) => ({
	plugins: [
		react(), // Custom plugin to load markdown files
		{
			name: 'markdown-loader',
			transform(code, id) {
				if (id.slice(-3) === '.md') {
					// For .md files, get the raw content
					return `export default ${JSON.stringify(code)};`;
				}
			},
		},
	],
	base: '/portfolio/',
	build: {
		rollupOptions: {
			input: ssrBuild
				? undefined
				: {
						main: resolve(__dirname, 'index.html'),
						resume: resolve(__dirname, 'resume.html'),
					},
			output: ssrBuild
				? { inlineDynamicImports: true }
				: {
						manualChunks: (id) => {
							if (!id.includes('node_modules')) return;
							if (
								id.includes('/three/') ||
								id.includes('@react-three') ||
								id.includes('@react-spring')
							) {
								return 'three';
							}
							if (id.includes('@mui')) return 'mui';
							if (id.includes('react-markdown') || id.includes('unified') || id.includes('remark') || id.includes('micromark')) {
								return 'markdown';
							}
							if (
								id.includes('/react/') ||
								id.includes('/react-dom/') ||
								id.includes('/scheduler/')
							) {
								return 'react';
							}
						},
					},
		},
	},
	ssr: {
		noExternal: true,
	},
}));
