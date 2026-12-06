// Full Name: Kate Diane Inoue
// Section: IV-BSIT B
// Activity: Set 2 - N5: REST-style API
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
    res.writeHead(statusCode, {
        "Content-Type": "application/json; charset=utf-8"
    });

    res.end(JSON.stringify(data, null, 2));
}

// gumawa ng server para mag-handle ng API requests
const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    const pathname = url.pathname;

    // kunin ang lahat ng students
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

    } else {
        // mag-display ng error kapag invalid ang endpoint
        sendJSON(res, 404, {
            message: "Endpoint not found."
        });
    }
});

// i-start ang API server
server.listen(PORT, () => {
    console.log(`Student API running at http://localhost:${PORT}`);
});