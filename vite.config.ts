import { resolve } from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
   // Caminhos relativos: o build funciona em qualquer pasta ou hospedagem.
   base: "./",
   build: {
      rollupOptions: {
         // 404.html: a Vercel mostra esta página para endereços que não existem.
         input: {
            principal: resolve(__dirname, "index.html"),
            naoEncontrada: resolve(__dirname, "404.html"),
         },
      },
   },
});
