import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/index.tsx'),
      name: 'CalculatorExtension',
      fileName: 'index',
      formats: ['es'],
    },
    outDir: 'dist',
    // 保证输出为 index.js
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        entryFileNames: 'index.js',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
  plugins: [react()],
})
