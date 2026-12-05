import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        home: 'index.html',
        catalog: 'catalog.html',
        product: 'product.html',
        contacts: 'contacts.html'
      }
    }
  }
});
