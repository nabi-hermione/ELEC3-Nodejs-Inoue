# N5 – REST-style Student API

**Name:** Kate Diane Inoue  
**Section:** IV-BSIT B  
**Course:** LNO1_ELEC3 – Elective 3 (Special Topics on Web and Mobile 1)
**Activity:** Set 2 – N5: REST-style API

## Description

This activity demonstrates a REST-style Student API using Node.js and the built-in HTTP module. It supports GET, POST, PUT, and DELETE requests for managing student records stored in an array.

## How to Run

From the repository root:

```cmd
node set2/n5-api/index.js
```

The API runs at `http://localhost:8000`.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all student records. |
| GET | `/api/students/:id` | Retrieve a student using their ID. |
| POST | `/api/students` | Add a new student record. |
| PUT | `/api/students/:id` | Update an existing student record. |
| DELETE | `/api/students/:id` | Delete a student record. |

## Sample JSON Request Body

For POST and PUT requests:

```json
{
  "name": "Jeon Jungkook",
  "section": "IV-BSIT B"
}
```

## Response Status Codes

- **200 OK** – Successful GET, PUT, or DELETE request.
- **201 Created** – New student successfully added.
- **400 Bad Request** – Invalid student information or JSON body.
- **404 Not Found** – Student or endpoint does not exist.

## Testing

The API endpoints can be tested using Postman.

Student records are stored in an array during runtime. Changes are not permanently saved after restarting the server.