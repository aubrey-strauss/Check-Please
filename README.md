# Check, Please!

A MERN app for restaurant sidework checklists.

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
