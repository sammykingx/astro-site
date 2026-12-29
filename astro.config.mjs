// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // site: "domain name e.g https://example.com"
  vite: {
    plugins: [tailwindcss()]
  }
});





// // @ts-check
// import { defineConfig } from 'astro/config';
// import tailwindcss from '@tailwindcss/vite';
// import fs from 'node:fs';
// import path from 'node:path';
// import { fileURLToPath } from 'node:url';

// // https://astro.build/config
// export default defineConfig({
//   // site: 'https://yourdomain.com', // Uncomment and set your live domain for canonical URLs

//   // 1. Replace Astro's default `data-astro-cid-*` HTML attributes with standard CSS classes
//   scopedStyleStrategy: 'class',

//   build: {
//     // 2. Rename `/_astro/` asset paths so scanners can't match Astro's folder signature
//     assets: 'assets',
//   },

//   security: {
//     // 3. Keep built-in CSRF protection enabled for any SSR forms/actions
//     checkOrigin: true,
//   },

//   vite: {
//     plugins: [tailwindcss()],
//     build: {
//       // 4. Prevent `.map` files from leaking your unminified source code & package versions
//       sourcemap: false,
//     },
//   },

//   integrations: [
//     {
//       name: 'harden-html-output',
//       hooks: {
//         // 5. Strip `<meta name="generator" content="Astro vX.X.X">` from all built HTML files
//         'astro:build:done': ({ dir }) => {
//           const distPath = fileURLToPath(dir);

//           const cleanHtmlFiles = (folder) => {
//             for (const entry of fs.readdirSync(folder, { withFileTypes: true })) {
//               const fullPath = path.join(folder, entry.name);
//               if (entry.isDirectory()) {
//                 cleanHtmlFiles(fullPath);
//               } else if (entry.name.endsWith('.html')) {
//                 const html = fs.readFileSync(fullPath, 'utf8');
//                 const cleaned = html.replace(
//                   /<meta\s+name=["']generator["']\s+content=["']Astro[^"']*["']\s*\/?>/gi,
//                   ''
//                 );
//                 fs.writeFileSync(fullPath, cleaned, 'utf8');
//               }
//             }
//           };

//           cleanHtmlFiles(distPath);
//         },
//       },
//     },
//   ],
// });
