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
            <h1>Hello and welcome to my personal homepage (˶ᵔᗜᵔ˶)ﾉﾞ</h1>
            <p><strong>Full Name:</strong> Kate Diane Inoue</p>
            <p><strong>Section:</strong> IV-BSIT B</p>
            <p><strong>Program:</strong> Bachelor of Science in Information Technology</p>

            <ul>
                <li>I am a fourth-year IT student who enjoys learning about technology and creating projects.</li>
                <li>I have gained knowledge in programming, web development, and database management.</li>
                <li>I am interested in developing websites and understanding how different applications work.</li>
            </ul>
        `);

    
    } else if (req.url === "/about") {
        // mag-display ng short introduction sa about page
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Get to Know Me (˶˃ ᵕ ˂˶)</h1>

            <p><strong>Name:</strong> Kate Diane Inoue</p>
            <p><strong>Section:</strong> IV-BSIT B</p>
            <p><strong>Program:</strong> Bachelor of Science in Information Technology</p>
            <p><strong>School:</strong> Pangasinan State University - Lingayen Campus</p>

            <h2>Skills and Interests</h2>
            <ul>
                <li>Programming (PHP, Java, C++, Python, and JavaScript)</li>
                <li>Web Development (HTML, CSS, and Laravel)</li>
                <li>Database Management (MySQL)</li>
                <li>Mobile Application and Game Development (Solar2D and Flutter)</li>
                <li>Backend Development (Currently Learning: Node.js)</li>
            </ul>

            <p style="text-align: justify;">
                &nbsp;&nbsp;&nbsp;&nbsp;I am a fourth-year IT student who continues
                to learn and improve my skills in technology. Throughout my studies,
                I have gained experience in programming, creating web pages,
                and understanding how databases are used in different systems
                and applications.
            </p>

            <p style="text-align: justify;">
                &nbsp;&nbsp;&nbsp;&nbsp;I have completed my lessons in Laravel,
                which helped me understand web application development and
                database integration. I have also explored Solar2D and Flutter
                for mobile application and game development. Currently,
                I am learning Node.js to further develop my understanding
                of server-side programming, HTTP servers, and web APIs.
                I am still improving my programming skills through
                hands-on activities and projects.
            </p>
        `);

    } else if (req.url === "/contact") {
        // mag-display ng contact page
        res.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8"
        });

        res.end(`
            <h1>Contact Me 𐔌՞ ܸ.ˬ.ܸ՞𐦯</h1>

            <p><strong>Email:</strong> 23ln5358_ms@psu.edu.ph</p>
            <p><strong>Contact Number:</strong> 09959206038</p>
            <p><strong>Address:</strong> Lingayen, Pangasinan</p>

            <hr>

            <p style="text-align: justify;">
                Thank you for visiting my page. If you want to know more about me,
                my skills, or my learning journey in programming, web development,
                and database management, you may contact me through the details above.
                Feel free to reach out if you have any questions or inquiries.
            </p>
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