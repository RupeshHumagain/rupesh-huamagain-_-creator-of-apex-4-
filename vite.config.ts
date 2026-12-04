import fs from 'fs';
import path from 'path';
import {build as esbuild} from 'esbuild';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    base: './',
    plugins: [
      {
        name: 'serve-raw-static-css-in-dev',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            if (req.url && req.url.split('?')[0] === '/css/styles.css') {
              const cssPath = path.resolve(import.meta.dirname, 'css/styles.css');
              if (fs.existsSync(cssPath)) {
                res.statusCode = 200;
                res.setHeader('Content-Type', 'text/css; charset=utf-8');
                res.setHeader('Cache-Control', 'no-cache');
                res.end(fs.readFileSync(cssPath, 'utf8'));
                return;
              }
            }
            next();
          });
        },
      },
      {
        name: 'build-static-portfolio-dist',
        apply: 'build',
        async closeBundle(error?: Error): Promise<void> {
          if (error) {
            return;
          }
          const rootDir = import.meta.dirname;
          const distDir = path.resolve(rootDir, 'dist');
          if (!fs.existsSync(distDir)) {
            return;
          }

          for (const dirName of ['assets', 'css', 'js']) {
            const srcPath = path.resolve(rootDir, dirName);
            const destPath = path.resolve(distDir, dirName);
            if (fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }

          for (const fileName of ['favicon.svg', 'Rupesh_Huamagain_CV.pdf', '.nojekyll']) {
            const srcFile = path.resolve(rootDir, fileName);
            const destFile = path.resolve(distDir, fileName);
            if (fs.existsSync(srcFile)) {
              fs.copyFileSync(srcFile, destFile);
            }
          }

          const distAssetsDir = path.resolve(distDir, 'assets');
          fs.mkdirSync(distAssetsDir, {recursive: true});

          // Compile & minify CSS and JS into dist/assets/ without CORS/ESM barriers
          await esbuild({
            entryPoints: [path.resolve(rootDir, 'css/styles.css')],
            outfile: path.resolve(distAssetsDir, 'styles.min.css'),
            minify: true,
            bundle: false,
          });

          await esbuild({
            entryPoints: [path.resolve(rootDir, 'js/main.js')],
            outfile: path.resolve(distAssetsDir, 'main.min.js'),
            minify: true,
            bundle: false,
            target: ['es2020'],
          });

          // Ensure dist/index.html connects cleanly to compiled CSS and JS across HTTP and file://
          const distIndexPath = path.resolve(distDir, 'index.html');
          if (fs.existsSync(distIndexPath)) {
            let html = fs.readFileSync(distIndexPath, 'utf8');
            html = html
              .replace(
                /<link[^>]+href="\.\/assets\/index-[^"]+\.css"[^>]*>/g,
                '<link rel="stylesheet" href="./assets/styles.min.css" />',
              )
              .replace(
                /<link[^>]+href="\.\/css\/styles\.css"[^>]*>/g,
                '<link rel="stylesheet" href="./assets/styles.min.css" />',
              )
              .replace(/<script[^>]+src="\.\/assets\/index-[^"]+\.js"[^>]*><\/script>/g, '')
              .replace(
                '<script defer src="./js/main.js"></script>',
                '<script defer src="./assets/main.min.js"></script>',
              );
            fs.writeFileSync(distIndexPath, html, 'utf8');
          }
        },
      },
    ],
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
