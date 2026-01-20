import react from '@vitejs/plugin-react-swc';
import { resolve } from 'path';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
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
			input: {
				main: resolve(__dirname, 'index.html'),
				resume: resolve(__dirname, 'resume.html'),
			},
		},
	},
});
