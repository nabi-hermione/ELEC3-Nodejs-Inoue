// Full Name: Kate Diane Inoue
// Section: IV-BSIT B
// Activity: Set 2 - N4: Basic HTTP Server
// Date: December 7, 2026

const http = require("http");

const PORT = 8000;

// gumawa ng server para mag-handle ng requests
const server = http.createServer((req, res) => {

    // home page na may name at section
    if (req.url === "/") {
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Welcome to My Node.js Server!</h1>
            <p>Name: Kate Diane Inoue</p>
            <p>Section: IV-BSIT B</p>
        `);

    } else {
        // mag-display ng error kapag hindi existing ang page
        res.writeHead(404, {
            "Content-Type": "text/plain; charset=utf-8"
        });

        res.end("404 - Page not found");
    }
});

// i-start ang server sa port 8000
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});