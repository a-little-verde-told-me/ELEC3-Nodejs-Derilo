// Name: Ian Gabriel S. Derilo
// Section: IV-BSIT-B
// Activity: N4 - Basic HTTP Server
// Date: December 5, 2026

const http = require('http');

const port = 8000;

function sendPage(res, statusCode, title, body) {
    res.writeHead(statusCode, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(`<!DOCTYPE html>
<html>
<head>
    <title>${title}</title>
</head>
<body>
    <h1>${title}</h1>
    ${body}
    <p><a href="/">home</a> | <a href="/about">about</a> | <a href="/contact">contact</a></p>
</body>
</html>`);
}

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        sendPage(res, 200, 'Home', '<p>Ian Gabriel S. Derilo</p><p>IV-BSIT-B</p>');
    }
});

server.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`);
});