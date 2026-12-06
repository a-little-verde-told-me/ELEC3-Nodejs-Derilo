// Name: Ian Gabriel S. Derilo
// Section: IV-BSIT-B
// Activity: N5 - REST-style API
// Date: December 5, 2026

const http = require('http');

const port = 3000;

let students = [
    { id: 1, name: 'Ethel Cain', section: 'IV-BSIT-A', average: 91 },
    { id: 2, name: 'Carly Rae Jepsen', section: 'IV-BSIT-B', average: 88 },
    { id: 3, name: 'Lorde', section: 'IV-BSIT-C', average: 99 },
];
let nextId = 4; 

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(data));
}

function getAllStudents(res) {
    sendJson(res, 200, students);
}

const server = http.createServer((req, res) => {
    const parts = req.url.split('?')[0].split('/').filter(Boolean);
    const method = req.method;

    if (parts[0] !== 'api' || parts[1] !== 'students' || parts.length > 3) {
        sendJson(res, 404, { message: 'route not found' });
        return;
    }

    const id = parts[2] ? Number(parts[2]) : null;
    if (method === 'GET' && id === null) {
        getAllStudents(res);
    } else {
        sendJson(res, 405, { message: 'method not allowed' });
    }
});

server.listen(port, () => {
    console.log(`api is running at http://localhost:${port}`);
});