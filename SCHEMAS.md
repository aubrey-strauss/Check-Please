# Check, Please! Schemas

Three Mongoose models: User, Checklist and Task. Relationships use `ref`.

## User

A staff member with an account.

| Field    | Type   | Required | Notes                                                      |
| -------- | ------ | -------- | ---------------------------------------------------------- |
| username | String | yes      | unique, trimmed                                            |
| email    | String | yes      | unique, must be a valid email format                       |
| password | String | yes      | at least 8 characters, hashed by bcrypt in a pre-save hook |

## Checklist

One shift's sidework list for one day, for example "Closing sidework, Server, Dec 4".

| Field       | Type     | Required | Notes                       |
| ----------- | -------- | -------- | --------------------------- |
| name        | String   | yes      | trimmed                     |
| description | String   | no       |                             |
| shiftType   | String   | yes      | enum: opening, mid, closing |
| area        | String   | yes      | enum: server, bar           |
| date        | Date     | yes      | defaults to today           |
| owner       | ObjectId | yes      | ref: User                   |

## Task

One sidework duty on a checklist, for example "Restock to-go cups".

| Field       | Type     | Required | Notes                                         |
| ----------- | -------- | -------- | --------------------------------------------- |
| title       | String   | yes      | trimmed                                       |
| description | String   | no       |                                               |
| status      | String   | yes      | enum: To Do, In Progress, Done; default To Do |
| station     | String   | no       | for example bar, expo, side station           |
| checklist   | ObjectId | yes      | ref: Checklist                                |

All three models also get `createdAt` and `updatedAt` from Mongoose `timestamps`.

## Relationships

- One User owns many Checklists. Each Checklist stores its owner's id in `owner`.
- One Checklist has many Tasks. Each Task stores its checklist's id in `checklist`.
- A Task's owner is found through its Checklist, so every task route checks the parent checklist's `owner`.

## ERD

```mermaid
erDiagram
    USER ||--o{ CHECKLIST : owns
    CHECKLIST ||--o{ TASK : has
    USER {
        ObjectId _id
        String username
        String email
        String password
    }
    CHECKLIST {
        ObjectId _id
        String name
        String description
        String shiftType
        String area
        Date date
        ObjectId owner
    }
    TASK {
        ObjectId _id
        String title
        String description
        String status
        String station
        ObjectId checklist
    }
```
