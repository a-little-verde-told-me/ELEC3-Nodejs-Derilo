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
    else if (req.url === '/about') {
        sendPage(res, 200, 'About', `
        <p>Hello world (walang katapusan)! I'm Ian Gabriel S. Derilo, a 4th-year BSIT student who chose a degree I'm not even sure I'm good at, powered entirely by chocolates, and music playlists while coding. Designing clean UIs is the only thing keeping me sane (sometimes) while the rest of this course drains my battery. Also, I genuinely like bugssssss! just not the ones in my terminal.</p>
        `);
    } else if (req.url === '/contact') {
        sendPage(res, 200, 'Contact', 
            `<p>Contact No#: 09123456789</p>\n
            <p>Email Address: 23ln5057_ms@psu.edu.ph</p>\n
            <p>GitHub: <a href="https://github.com/a-little-verde-told-me">a-little-verde-told-me</a></p>\n
            <p>Facebook: <a href="https://www.facebook.com/igderilo/">Ian Derilo</a></p>`
        );
    }
    else {
        sendPage(res, 404, '404', '<p>Page not found</p>');
    }
});

server.listen(port, () => {
    console.log(`server is running at http://localhost:${port}`);
});