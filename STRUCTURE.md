# Check, Please! File Structure and Build Order

This is the planned folder tree for the whole app. The number next to each file is the step where I create it (step numbers match my build checklist). Files marked "edit" are changed again in a later step.

## Folder tree

```
check-please/
├── PROJECT_PLAN.md                  1.1  the plan
├── SCHEMAS.md                       1.2  fields, relationships, ERD
├── STRUCTURE.md                     --   this file, added Dec 4
├── README.md                        3.7  API endpoints (edit 7.4: setup, live URLs)
├── .gitignore                       1.3  node_modules, .env
│
├── server/                          the API (Express + Mongoose)
│   ├── package.json                 1.3  npm init, packages, scripts
│   ├── .env                         2.1  real secrets, never committed
│   ├── .env.example                 1.3  placeholders, committed
│   ├── server.js                    1.4  starts Express (edit 2.2: wait for db, edit 4.2: cors)
│   ├── config/
│   │   └── connection.js            2.2  connects to MongoDB Atlas
│   ├── models/
│   │   ├── Checklist.js             2.3  (edit 3.4: add owner)
│   │   ├── Task.js                  2.7
│   │   └── User.js                  3.1  bcrypt pre-save hook
│   ├── controllers/
│   │   ├── checklistController.js   2.4  create, read, update, delete (edit 3.5: owner checks)
│   │   ├── taskController.js        2.8  (edit 3.5: owner checks)
│   │   └── userController.js        3.3  register, login
│   ├── middleware/
│   │   └── auth.js                  3.2  signToken, authMiddleware
│   └── routes/
│       ├── index.js                 1.4  mounts /api, 404 catch-all
│       └── api/
│           ├── index.js             1.4  mounts each router below
│           ├── checklistRoutes.js   2.4  /api/checklists
│           ├── taskRoutes.js        2.8  /api/checklists/:checklistId/tasks
│           └── userRoutes.js        3.3  /api/users
│
└── client/                          the React app (Vite)
    ├── package.json                 4.1  made by npm create vite
    ├── .env.example                 4.5  VITE_API_URL placeholder
    ├── index.html                   4.1  made by Vite
    └── src/
        ├── main.jsx                 4.1  made by Vite (edit 4.3: BrowserRouter, 4.4: AuthProvider)
        ├── App.jsx                  4.3  the routes
        ├── index.css                6.1  variables and base styles
        ├── context/
        │   └── AuthContext.jsx      4.4  user, token, login, logout
        ├── utils/
        │   └── api.js               4.5  fetch helper with the Authorization header
        ├── hooks/
        │   └── useFetch.js          5.1  data, loading, error
        ├── components/
        │   ├── ProtectedRoute.jsx   4.7  sends logged-out users to Login
        │   ├── Navbar.jsx           6.2
        │   ├── ChecklistForm.jsx    5.3  create and edit a checklist
        │   ├── TaskForm.jsx         5.5  add a task
        │   └── TaskItem.jsx         5.5  one task row: status, edit, delete
        └── pages/
            ├── Login.jsx            4.6
            ├── Register.jsx         4.6
            ├── Dashboard.jsx        5.2  my checklists
            └── ChecklistPage.jsx    5.4  one checklist and its tasks
```

## How a request moves through the server

This is the order the files are used when a request comes in, which is also why I build them in this order.

1. `server.js` receives the request.
2. `routes/index.js` sends anything starting with `/api` to `routes/api/index.js`.
3. `routes/api/index.js` picks the router, for example `checklistRoutes.js`.
4. `middleware/auth.js` checks the token (from step 3.4 on).
5. The controller function runs, for example `checklistController.js`.
6. The controller uses a model, for example `Checklist.js`, to talk to the database.
7. The controller sends back JSON.

## Build order by day

| Day       | Steps   | Files                                                                   |
| --------- | ------- | ----------------------------------------------------------------------- |
| Fri Dec 4 | 1.1-2.6 | setup files, server.js, connection.js, Checklist model and routes       |
| Sat Dec 5 | 2.7-3.7 | Task model and routes, User model, auth.js, user routes, owner checks   |
| Sun Dec 6 | 4.1-4.7 | Vite app, App.jsx, AuthContext, api.js, Login, Register, ProtectedRoute |
| Mon Dec 7 | 5.1-5.5 | useFetch, Dashboard, ChecklistForm, ChecklistPage, TaskForm, TaskItem   |
| Tue Dec 8 | 6.1-6.6 | index.css, Navbar, responsive styles                                    |
| Wed Dec 9 | 7.1-7.5 | Render settings, README                                                 |

File names may change slightly as I build. If one does, I update this file in the same commit.
