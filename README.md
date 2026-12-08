# Todo List Management System

A Full Stack Todo List Management Application built using React, Node.js, Express.js and MongoDB.

## Features
- Create new tasks
- View all tasks
- Update existing tasks
- Delete tasks
- Set task priority
- Mark tasks as completed
- Manage task due dates
- REST API integration

## Tech Stack

**Frontend**
- React.js
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## Project Structure

```text
Todo-List-Management-System/
│
├── client/
│   ├── src/
│   └── package.json
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── .gitignore
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/Yeshapatel2223/Todo-List-Management-System.git
```

### 2. Backend Setup

```bash
cd server
npm install
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/todos | Get all tasks |
| POST | /api/todos | Create task |
| PUT | /api/todos/:id | Update task |
| DELETE | /api/todos/:id | Delete task |

## Author

Yesha Patel

GitHub: https://github.com/Yeshapatel2223
