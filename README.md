# Student Management REST API

CRUD API built with Node.js, Express and MongoDB (Mongoose).

## Run it
You need Node.js 20.19 or later, and MongoDB (installed locally or a free MongoDB Atlas cluster).

    npm install
    npm start

The default database is `mongodb://127.0.0.1:27017/studentdb`.
To use Atlas, set `MONGO_URI` first. In Windows PowerShell:

    $env:MONGO_URI="your-connection-string"
    npm start

## Endpoints

| Task | Method | URL | Success |
|---|---|---|---|
| Add a student | POST | /students | 201 |
| List all students | GET | /students | 200 |
| Get one student | GET | /students/:id | 200 |
| Update a student | PUT | /students/:id | 200 |
| Delete a student | DELETE | /students/:id | 200 |

Sample body for POST:

    { "name": "Asha", "rollNo": "101", "course": "CSE", "marks": 85 }

For PUT, send only the fields you want to change.

## Error codes

| Status | When |
|---|---|
| 400 | Missing field, marks outside 0-100, marks not a number, invalid id, bad JSON, empty update |
| 404 | No student with that id, or unknown route |
| 409 | rollNo already exists |
| 500 | Unexpected server error |

## Files
- `server.js` - starts Express and connects to MongoDB
- `models/Student.js` - schema and validation rules
- `routes/students.js` - the five CRUD routes
- `middleware/errorHandler.js` - maps errors to status codes
- `requests.http` - sample requests for the VS Code "REST Client" extension
