# Alejandro Torres — Portfolio

Portfolio bilingüe (ES/EN) en Vite + React + TypeScript + Tailwind CSS, listo para GitHub Pages.

## Desarrollo local
```powershell
npm install
npm run dev
```

## Build de producción
```powershell
npm run build
npm run preview
```

## Publicar en GitHub Pages
1. Creá un repositorio en GitHub (ej. `portfolio` o `aletorres73.github.io`).
2. Subí este proyecto a la rama `main`:
   ```powershell
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin git@github.com:aletorres73/portfolio.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` detecta automáticamente el nombre del repositorio, configura `VITE_BASE_PATH` y publica el sitio.

Para cargar capturas, videos, CV o testimonios ver `MEDIA_GUIDE.md`.
