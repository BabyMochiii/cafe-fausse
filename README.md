# Café Fausse — Full-stack Web App (React + Flask)

This repository contains a **front-end React application** (`/client`) and a **back-end Flask API** (`/server`) that together implement the features described in the Café Fausse SRS: Home, Menu, Reservations, About, Gallery, Newsletter.

## Quick overview

- Front-end: React (in `/client`)
  - Run locally:
    ```bash
    cd client
    npm install
    npm start
    ```
  - Build for production:
    ```bash
    npm run build
    ```
  - The `package.json` contains a `"proxy": "http://localhost:5000"` so the React dev server will forward API calls to the Flask backend when both are running locally.

- Back-end: Flask + SQLAlchemy (in `/server`)
  - Uses SQLite by default for quick local setup. To use PostgreSQL set `DATABASE_URL` environment variable (e.g. `postgresql://user:pass@host:port/dbname`).
  - Run locally:
    ```bash
    cd server
    python3 -m venv venv
    source venv/bin/activate   # Windows: venv\Scripts\activate
    pip install -r requirements.txt
    export FLASK_APP=app.py
    export FLASK_ENV=development
    flask run
    ```
  - Endpoints:
    - `POST /api/reservations` → JSON payload `{ "name","email","phone","time_slot","guests" }`
    - `POST /api/newsletter`  → JSON payload `{ "email" }`

## Images
I left clear TODO comments in the front-end components showing where to place your images (e.g. `public/assets/home-hero.jpg`). Place your images inside `client/public/assets/` and update names if needed.

## Notes about GitHub Pages
- GitHub Pages can only serve static content. To publish the front-end, run `npm run build` in `/client` then push the `build/` folder to a GitHub Pages branch or use `gh-pages` npm package. The README inside `/client` contains an example approach.

## Folder structure
```
cafe-fausse/
  client/      # React app scaffold
  server/      # Flask API
  README.md
  .gitignore
```

If you want, I can:
- Create the GitHub repository for you (I will provide the commands you can run), or
- Walk you through deploying the front-end to GitHub Pages and the back-end to a service (Heroku, Render, Fly, etc.).

Enjoy — the app is scaffolded and ready; you only need to install dependencies and add your images.
