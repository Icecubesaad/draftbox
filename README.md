# DraftBox

Synthetic Express content manager using SQLite. Includes article CRUD, draft/published state, validation, and `/health`.

## Local run

Node.js 22+: install with npm, run `npm test`, then `npm start`. API listens on port 4200. SQLITE_PATH selects the SQLite file (default `./data/draftbox.db`); PORT overrides the port. Docker builds with `docker build -t draftbox .`. The PostgreSQL client listed in package.json is intentionally unused; runtime exclusively uses SQLite. Test content is synthetic.
