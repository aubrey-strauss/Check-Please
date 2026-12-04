# Check, Please! Project Plan

**Author:** Aubrey
**Presentation:** Thursday, December 10, 2026

## Overview

Check, Please! is a full-stack MERN app that replaces the paper sidework checklist in a restaurant. A user creates a checklist for a shift (opening, mid or closing, for the server or bar area), adds the sidework tasks for each station, and moves each task from To Do to In Progress to Done.

It follows the Pro-Tasker requirements: a **checklist** takes the place of a project, and its **tasks** are the sidework duties.

## Features

**Must have**

- Register, log in and log out. Passwords are hashed with bcrypt, and login returns a JWT.
- Create, view, update and delete my own checklists.
- Add, view, update and delete tasks on a checklist I own, and change a task's status.
- Users can only see and change their own data.
- Loading, error and empty states on every page that loads data.
- Responsive on phone, tablet and desktop.
- Backend and frontend deployed on Render.

**Stretch goals (only after the must-haves work)**

- Share a checklist with coworkers.
- A percent-complete bar on each checklist.

## Tech stack

| Part     | Tools                                                          |
| -------- | -------------------------------------------------------------- |
| Frontend | React (Vite), react-router-dom, Context API, custom hooks      |
| Backend  | Node.js, Express, Mongoose, bcrypt, jsonwebtoken, dotenv, cors |
| Database | MongoDB Atlas                                                  |
| Tools    | Git and GitHub, Postman, Render                                |

One repository holds both apps: `server/` for the API and `client/` for React.

## Data models

| Model     | Fields                                                                                | Relationship                   |
| --------- | ------------------------------------------------------------------------------------- | ------------------------------ |
| User      | username, email, password (hashed)                                                    | owns many checklists           |
| Checklist | name, description, shiftType (opening, mid, closing), area (server, bar), date, owner | owner references User          |
| Task      | title, description, status (To Do, In Progress, Done), station, checklist             | checklist references Checklist |

The full field types and an ERD are in `SCHEMAS.md`.

## API endpoints

| Method | Route                                      | Purpose                 |
| ------ | ------------------------------------------ | ----------------------- |
| POST   | /api/users/register                        | Create an account       |
| POST   | /api/users/login                           | Log in and get a token  |
| GET    | /api/checklists                            | Get my checklists       |
| POST   | /api/checklists                            | Create a checklist      |
| GET    | /api/checklists/:id                        | Get one checklist       |
| PUT    | /api/checklists/:id                        | Update a checklist      |
| DELETE | /api/checklists/:id                        | Delete a checklist      |
| GET    | /api/checklists/:checklistId/tasks         | Get a checklist's tasks |
| POST   | /api/checklists/:checklistId/tasks         | Add a task              |
| PUT    | /api/checklists/:checklistId/tasks/:taskId | Update a task           |
| DELETE | /api/checklists/:checklistId/tasks/:taskId | Delete a task           |

Every route except register and login will require a token and check that the user owns the checklist.

## Build order and timeline

Backend first: connect the database, build the CRUD routes, then add login and ownership checks.

| Day                    | Focus                                                               |
| ---------------------- | ------------------------------------------------------------------- |
| Fri Dec 4              | Setup, schemas, database connection, checklist CRUD                 |
| Sat Dec 5 to Sun Dec 6 | Task CRUD, then auth and ownership checks, all tested in Postman    |
| Mon Dec 7              | React setup: routing, login and register, AuthContext               |
| Tue Dec 8              | React screens: dashboard, checklist page, tasks, responsive styling |
| Wed Dec 9              | Deploy to Render, write the README, rehearse                        |
| Thu Dec 10             | Present                                                             |

I will commit after each working step with a clear message.

## How I am working

I am writing the code myself. I use Claude, an AI assistant, as a tutor to keep me on track, explain concepts when I get stuck, and keep notes for my README and presentation.
