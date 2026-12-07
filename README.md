# ELEC 3 – Node.js Activities

## Prepared By:

**Kate Diane Inoue**
- IV-BSIT B
- LN01_ELEC3 – Elective 3 (Special Topics on Web and Mobile 1)

## Activities

| Activity | Description | Folder |
|---|---|---|
| Set 1 - N1: Project Setup and Package Management | A Node.js project initialized with npm. It includes a package.json file, installed dependencies, and a start script that runs a message with the student's name. | [N1 - Project Setup and Package Management](set1/n1-setup/) |
| Set 1 - N2: Modular Calculator | A Node.js calculator that uses custom modules to perform addition, subtraction, multiplication, division, and average calculations. It also handles division by zero and unknown operations. | [N2 - Modular Calculator](set1/n2-calculator/) |
| Set 1 - N3: File Manager with fs and path | A Node.js program that creates, reads, updates, deletes, and lists text files using the built-in fs and path modules. | [N3 - File Manager](set1/n3-file-manager/) |
| Set 2 - N4: Basic HTTP Server | A Node.js HTTP server using the built-in `http` module. It serves Home, About, and Contact pages on port 8000 and returns a 404 response for unknown URLs. | [N4 - Basic HTTP Server](set2/n4-server/) |
| Set 2 - N5: REST-style API | A Student API that handles GET, POST, PUT, and DELETE requests, stores student records in an array, validates input, and returns JSON responses with appropriate HTTP status codes. | [N5 - REST-style API](set2/n5-api/) |
| Set 2 - N6: Middleware and API Testing | An extension of the Student API with request-logging and JSON-header middleware using `next()`. The API endpoints were tested with Postman. | [N6 - Middleware and API Testing](set2/n6-middleware/) |

## How to Run

Before running any activity:

1. Open the repository folder in Visual Studio Code.
2. Open the terminal using CMD.
3. Make sure the terminal is in the repository's root directory.

### Set 1 - N1: Project Setup and Package Management

Execute the following command:

```cmd
cd set1/n1-setup && npm install && npm start
```

The program displays a welcome message with your name.

### Set 1 - N2: Modular Calculator

Execute the following command:

```cmd
node set1/n2-calculator/index.js add 12 8
```

Replace `add` with `subtract`, `multiply`, `divide`, or `average` to perform the other operations. Provide the required numbers after the operation.

### Set 1 - N3: File Manager with fs and path

Execute the following command:

```cmd
node set1/n3-file-manager/index.js list
```

Use the commands `create`, `read`, `update`, `delete`, and `list` to manage text files stored in the `files` folder.


### Set 2 - N4: Basic HTTP Server

Execute the following command from the repository root:

```cmd
node set2/n4-server/server.js
```

Open `http://localhost:8000/`, `/about`, and `/contact` in a browser. An unknown route such as `http://localhost:8000/unknown` returns **404 - Page not found**. The Home page displays the student's name and section.

### Set 2 - N5: REST-style API

Execute the following command from the repository root:

```cmd
node set2/n5-api/index.js
```

Use Postman to test the Student API at `http://localhost:8000`:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Retrieve all student records. |
| GET | `/api/students/:id` | Retrieve a student by ID. |
| POST | `/api/students` | Add a student using a JSON request body. |
| PUT | `/api/students/:id` | Update a student using a JSON request body. |
| DELETE | `/api/students/:id` | Delete a student by ID. |

See the [N5 API README](set2/n5-api/README.md) for endpoint details, a sample JSON request body, and HTTP response status codes. Student records are stored in an array and reset when the server restarts.

### Set 2 - N6: Middleware and API Testing

Execute the following command from the repository root:

```cmd
node set2/n6-middleware/index.js
```

Test all Student API endpoints in Postman. The logger middleware displays each request's HTTP method, URL, and date/time in the terminal. The JSON middleware sets the `Content-Type: application/json; charset=utf-8` response header before the route handler runs.

The written explanation is available in [N6_answers.pdf](set2/n6-middleware/N6_answers.pdf).

**Note:** N4, N5, and N6 each use port **8000**. Stop the currently running server with `Ctrl + C` before starting another one on the same port.

## Screenshots

### Set 1 - N1: Project Setup and Package Management

The screenshots below show the project setup, package configuration, and program execution.

**Node.js and npm Version Check**

![N1 Version Check](set1/n1-setup/screenshots/n1_version_check.png)

**Finished package.json**

![N1 Finished package.json](set1/n1-setup/screenshots/n1_finished%20package.json.png)

**npm start Output**

![N1 npm start Output](set1/n1-setup/screenshots/n1_npm%20_start_output.png)

### Set 1 - N2: Modular Calculator

**Calculator Operations**

![N2 Calculator Operations](set1/n2-calculator/screenshots/n2_calculator_operations.png)

**Error Handling**

![N2 Error Handling](set1/n2-calculator/screenshots/n2_error_handling_output.png)

### Set 1 - N3: File Manager with fs and path

**Creating a File**

![N3 Create File Screenshot](set1/n3-file-manager/screenshots/n3_create.png)

**Reading a File**

![N3 Read File Screenshot](set1/n3-file-manager/screenshots/n3_read.png)

**Updating a File**

![N3 Update File Screenshot](set1/n3-file-manager/screenshots/n3_update.png)

**Deleting a File**

![N3 Delete File Screenshot](set1/n3-file-manager/screenshots/n3_delete.png)

**Displaying All Files**

![N3 List Files Screenshot](set1/n3-file-manager/screenshots/n3_list.png)

### Set 2 - N4: Basic HTTP Server

**Home Page**

![N4 Home Page](set2/n4-server/screenshots/n4_home.png)

**About Page**

![N4 About Page](set2/n4-server/screenshots/n4_about.png)

**Contact Page**

![N4 Contact Page](set2/n4-server/screenshots/n4_contact.png)

**404 - Page not found**

![N4 404 Page](set2/n4-server/screenshots/n4_404.png)

### Set 2 - N5: REST-style API

**GET - Retrieve All Students**

![N5 GET All Students](set2/n5-api/screenshots/n5_get_all.png)

**GET - Retrieve Student by ID**

![N5 GET Student by ID](set2/n5-api/screenshots/n5_get_by_id.png)

**POST - Add Student**

![N5 POST Student](set2/n5-api/screenshots/n5_post.png)

**PUT - Update Student**

![N5 PUT Student](set2/n5-api/screenshots/n5_put.png)

**DELETE - Remove Student**

![N5 DELETE Student](set2/n5-api/screenshots/n5_delete.png)

**Error Handling - Student Not Found**

![N5 Error Handling](set2/n5-api/screenshots/n5_error_handling.png)

### Set 2 - N6: Middleware and API Testing

**GET - Retrieve All Students**

![N6 GET All Students](set2/n6-middleware/screenshots/n6_get_all.png)

**GET - Retrieve Student by ID**

![N6 GET Student by ID](set2/n6-middleware/screenshots/n6_get_by_id.png)

**POST - Add Student**

![N6 POST Student](set2/n6-middleware/screenshots/n6_post.png)

**PUT - Update Student**

![N6 PUT Student](set2/n6-middleware/screenshots/n6_put.png)

**DELETE - Remove Student**

![N6 DELETE Student](set2/n6-middleware/screenshots/n6_delete.png)

**Error Handling - Student Not Found**

![N6 Error Handling](set2/n6-middleware/screenshots/n6_error_handling.png)

**Logger Middleware - Terminal Request Logs**

![N6 Logger Middleware](set2/n6-middleware/screenshots/n6_logger_middleware.png)

**JSON Middleware - Response Content-Type Header**

![N6 JSON Middleware](set2/n6-middleware/screenshots/n6_json_middleware.png)