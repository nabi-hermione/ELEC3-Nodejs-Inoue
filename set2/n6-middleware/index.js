// Full Name: Kate Diane Inoue
// Section: IV-BSIT B
// Activity: Set 2 - N6: Middleware and API Testing
// Date: December 7, 2026

const http = require("http");

const PORT = 8000;

// sample student records na naka-store sa array
let students = [
    { id: 1, name: "Kim Taehyung", section: "IV-BSIT B" },
    { id: 2, name: "Kim Namjoon", section: "IV-BSIT B" },
    { id: 3, name: "Min Yoongi", section: "IV-BSIT B" }
];

// mag-send ng JSON response with status code
function sendJSON(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data, null, 2));
}

// basahin at i-convert ang request body into JSON
async function readJSONBody(req) {
    let body = "";

    for await (const chunk of req) {
        body += chunk;
    }

    return JSON.parse(body);
}

// i-check kung valid ang student information
function isValidStudent(data) {
    return data &&
        typeof data.name === "string" &&
        data.name.trim().length > 0 &&
        typeof data.section === "string" &&
        data.section.trim().length > 0;
}

 // i-log ang details ng bawat incoming request
function loggerMiddleware(req, res, next) {
    const dateTime = new Date().toLocaleString("en-PH", {
        timeZone: "Asia/Manila"
    });

    console.log(`[${dateTime}] ${req.method} ${req.url}`);

    // ipasa ang request sa next function
    next();
}

// i-set ang JSON header para sa lahat ng API responses
function jsonMiddleware(req, res, next) {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    // ipasa ang request sa next function
    next();
}

// gumawa ng server para mag-handle ng API requests

// i-process ang existing API endpoints
async function handleRequest(req, res) {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    // kunin ang lahat ng student records
    if (req.method === "GET" && pathname === "/api/students") {
        sendJSON(res, 200, students);

    // hanapin ang student gamit ang ID
    } else if (
        req.method === "GET" &&
        /^\/api\/students\/\d+$/.test(pathname)
    ) {
        const id = Number(pathname.split("/")[3]);
        const student = students.find(student => student.id === id);

        if (student) {
            sendJSON(res, 200, student);
        } else {
            sendJSON(res, 404, {
                message: "Student not found."
            });
        }

    // mag-add ng bagong student record
    } else if (req.method === "POST" && pathname === "/api/students") {
        try {
            const data = await readJSONBody(req);

            if (!isValidStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Valid name and section are required."
                });
            }

            const newStudent = {
                id: Math.max(0, ...students.map(student => student.id)) + 1,
                name: data.name.trim(),
                section: data.section.trim()
            };

            students.push(newStudent);

            sendJSON(res, 201, newStudent);

        } catch (error) {
            sendJSON(res, 400, {
                message: "Invalid JSON request body."
            });
        }

    // i-update ang existing student record
    } else if (
        req.method === "PUT" &&
        /^\/api\/students\/\d+$/.test(pathname)
    ) {
        const id = Number(pathname.split("/")[3]);
        const student = students.find(student => student.id === id);

        if (!student) {
            return sendJSON(res, 404, {
                message: "Student not found."
            });
        }

        try {
            const data = await readJSONBody(req);

            if (!isValidStudent(data)) {
                return sendJSON(res, 400, {
                    message: "Valid name and section are required."
                });
            }

            student.name = data.name.trim();
            student.section = data.section.trim();

            sendJSON(res, 200, student);

        } catch (error) {
            sendJSON(res, 400, {
                message: "Invalid JSON request body."
            });
        }
    
    // mag-delete ng student gamit ang ID
    } else if (
        req.method === "DELETE" &&
        /^\/api\/students\/\d+$/.test(pathname)
    ) {
        const id = Number(pathname.split("/")[3]);

        // hanapin ang index ng student
        const index = students.findIndex(student => student.id === id);

        if (index === -1) {
            return sendJSON(res, 404, {
                message: "Student not found."
            });
        }

        // alisin ang student sa array
        const deletedStudent = students.splice(index, 1)[0];

        sendJSON(res, 200, {
            message: "Student deleted successfully.",
            student: deletedStudent
        });

    } else {
        sendJSON(res, 404, {
            message: "Endpoint not found."
        });
    }
}

// patakbuhin ang middlewares bago ang API routes
const server = http.createServer((req, res) => {
    loggerMiddleware(req, res, () => {
        jsonMiddleware(req, res, () => {
            handleRequest(req, res);
        });
    });
});

// i-start ang API server
server.listen(PORT, () => {
    console.log(`Student API running at http://localhost:${PORT}`);
});