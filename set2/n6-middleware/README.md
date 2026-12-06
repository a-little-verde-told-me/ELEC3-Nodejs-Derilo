# N6: Middleware and API Testing

A small API for students, built with Node's http module. The data is kept in an array inside index.js, so it goes back to the three sample students when the server restarts.

**How to run:** `cd set2/n5-api` then `node index.js`. The API runs at http://localhost:3000

| Method | Endpoint | What it does | Success status |
| --- | --- | --- | --- |
| GET | /api/students | returns all students | 200 |
| GET | /api/students/:id | returns one student, or 404 if the id does not exist | 200 |
| POST | /api/students | adds a new student from the JSON body | 201 |
| PUT | /api/students/:id | updates a student from the JSON body, or 404 if the id does not exist | 200 |
| DELETE | /api/students/:id | removes a student, or 404 if the id does not exist | 200 |

Student format: `{ "name": "Ethel Cain", "section": "IV-BSIT-B", "average": 99 }`