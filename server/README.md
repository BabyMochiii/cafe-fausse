# Server (Flask)

## Quick start (local, using sqlite)
```bash
cd server
python3 -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
export FLASK_APP=app.py
export FLASK_ENV=development
flask run
```

By default the server will create `cafe_fausse.db` (SQLite) in the server folder. To use PostgreSQL, set `DATABASE_URL` environment variable before running, e.g.:

```bash
export DATABASE_URL='postgresql://user:password@host:5432/dbname'
```
