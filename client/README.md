# Client (React)

Place your images into `public/assets/`. The client dev server proxies `/api` to `http://localhost:5000` for local testing (see package.json proxy).

To deploy to GitHub Pages:
1. Set `"homepage"` in package.json to your GitHub Pages URL (e.g. `https://yourusername.github.io/repo-name`).
2. Install `gh-pages` and add deploy scripts:
   - `npm install --save-dev gh-pages`
   - Add scripts:
     ```
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
     ```
3. Run `npm run deploy`.

Or build and push the contents of `build/` to your Pages branch.
