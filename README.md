# Check, Please!

A full-stack MERN app for restaurant sidework checklists. Staff sign up, log in, and keep checklists for their shift (Open, Mid or Close) and area (Server, Bar or Host). Each checklist holds tasks grouped by station, and each task moves from To Do to In Progress to Done. Users can only see and change their own checklists and tasks.

## Live App

- Frontend: https://check-please.onrender.com
- Backend API: https://check-please-api.onrender.com/api (test route: https://check-please-api.onrender.com/api/test)

The backend runs on Render's free tier, so the first request after a quiet period can take up to a minute while the server wakes up.

## Features

- Register and log in with JWT authentication. Passwords are hashed with bcrypt.
- Create, view, edit and delete checklists.
- Add, edit and delete tasks inside a checklist, and change each task's status.
- Tasks are grouped by station on the checklist page.
- Ownership checks on every route: another user's data returns 403 Forbidden.
- Loading and error messages on every page that fetches data.
- Dashboard board with Server, Bar and Host columns, each in its own color.
- Finished tasks fade and are crossed out.
- Dark "supper club" theme that works on phones, tablets and desktops.

## Tech Stack

- **Frontend:** React (Vite), React Router, Context API for auth, a custom `useFetch` hook
- **Backend:** Node.js, Express 5, Mongoose 9, JSON Web Tokens, bcrypt, cors
- **Database:** MongoDB Atlas
- **Deployment:** Render (Web Service for the API, Static Site for the client)

## Project Structure

One repository with two apps:

```
Check-Please/
  server/   Express API (config, models, controllers, middleware, routes)
  client/   React app (pages, components, context, hooks, utils)
```

See `STRUCTURE.md` for the full file tree and `SCHEMAS.md` for the data models.

## Run It Locally

You need Node.js and a MongoDB Atlas connection string.

1. Clone the repo:

   ```
   git clone https://github.com/aubrey-strauss/Check-Please.git
   cd Check-Please
   ```

2. Start the server:

   ```
   cd server
   npm install
   cp .env.example .env
   npm run dev
   ```

   Fill in `.env`:

   | Variable      | What it is                                        |
   | ------------- | ------------------------------------------------- |
   | PORT          | 3001                                              |
   | MONGO_URI     | Your MongoDB Atlas connection string              |
   | JWT_SECRET    | Any long random string                            |
   | CLIENT_ORIGIN | The React app's URL, `http://localhost:5173`      |

3. In a second terminal, start the client:

   ```
   cd client
   npm install
   cp .env.example .env
   npm run dev
   ```

   `client/.env` needs `VITE_API_URL=http://localhost:3001/api`.

4. Open `http://localhost:5173`, register an account and create a checklist.

## API Endpoints

All routes except register and login need a JWT in the header: `Authorization: Bearer <token>`.

| Method | Endpoint                                   | What it does                         | Protected |
| ------ | ------------------------------------------ | ------------------------------------ | --------- |
| POST   | /api/users/register                        | Create an account, returns a token   | No        |
| POST   | /api/users/login                           | Log in, returns a token              | No        |
| GET    | /api/checklists                            | List my checklists                   | Yes       |
| POST   | /api/checklists                            | Create a checklist                   | Yes       |
| GET    | /api/checklists/:id                        | Get one checklist (403 if not mine)  | Yes       |
| PUT    | /api/checklists/:id                        | Update a checklist (403 if not mine) | Yes       |
| DELETE | /api/checklists/:id                        | Delete a checklist (403 if not mine) | Yes       |
| GET    | /api/checklists/:checklistId/tasks         | List a checklist's tasks             | Yes       |
| POST   | /api/checklists/:checklistId/tasks         | Add a task                           | Yes       |
| PUT    | /api/checklists/:checklistId/tasks/:taskId | Update a task, including its status  | Yes       |
| DELETE | /api/checklists/:checklistId/tasks/:taskId | Delete a task                        | Yes       |

## Next Features

- Fixed sidework templates for each station and shift, so staff open today's checklist instead of building one.
- Manager accounts that assign stations and see everyone's progress at a glance.
- A color for each station and an iPad layout for use on the restaurant floor.

## Time Log

My work time is in `TIME_LOG.md`.

## Credits

Built by Aubrey Strauss as my bootcamp capstone. I typed all the code myself. I used Claude (Anthropic) as a tutor: it kept the project on track, explained concepts, checked my files for mistakes, and helped write the docs. Earlier class labs reused here: TaskMaster (server and auth), dynamic-routing (routing and auth), recipe-discovery (`useFetch`, Spinner, ErrorMessage).
