# CRUD tasks UI

The login screen accepts any email and password and sets an in-memory session, and a guard sends a visitor there first. Nothing is really checked. The task and user screens keep their data in memory and are wired: add, edit, delete and a task detail screen.

An Angular 14 workspace with two applications, `admin` and `user`, around a task list: the admin side manages users and tasks, the user side reads and opens them.

## What is in here

- `projects/admin` - login screen, user management, and add/list task screens.
- `projects/user` - the task list and a task detail screen.
- `projects/*/src/app/**/services/` - a service per feature: `users`, `tasks`, `login`.
- Angular Material and Bootstrap 4 for the UI.

## What it does

Routes between the login screen, the user list and the task screens, and holds the data in the services.

## What it is not

- No backend: the services keep their data in memory, so a reload starts over.
- `LoginService` accepts any non-empty email and password and keeps the session in memory. An `AuthGuard` sends a visitor to `/login` first, but there is no server, no token and no real authentication.

## Running it

`npm install`, then `npm start` and pick a project with `ng serve admin` or `ng serve user`.

## The published demo (docs/)

https://ziadtaham.github.io/crud-tasks-ui-code/ serves a built copy of the admin app from `docs/`.

- Login, add, edit, delete, the task detail screen and the user list are wired, all in memory. Nothing is persisted: a reload restores the seed rows. This is a demo, not client work.
- The build is committed as ordinary output files, with one exception: the 616 KB main bundle is split byte-for-byte across `main.part1.js` to `main.part4.js`, and `main.loader.js` fetches the four parts, joins them and runs the result inline. It is split only because the tooling that published it could write at most 256 KB per file and had no `git push`; the four files are the bundle, not a different build.
- If you have the repo locally, rebuild with `ng build admin --base-href /crud-tasks-ui-code/`, commit `dist/admin` into `docs/` normally, then delete the four parts and `main.loader.js` and point `docs/index.html` back at `main.<hash>.js`.
