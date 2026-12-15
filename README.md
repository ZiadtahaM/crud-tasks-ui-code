# CRUD tasks UI

The login screen is a stub: `LoginService` is an empty class, so nothing is checked and nothing guards the admin screens. The rest of the workspace is a working set of task screens that keep their data in memory.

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
- `LoginService` is an empty class. There is no authentication, no token, and nothing is checked before the admin screens open.

## Running it

`npm install`, then `npm start` and pick a project with `ng serve admin` or `ng serve user`.
