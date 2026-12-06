// Name: Ian Gabriel S. Derilo
// Section: IV-BSIT-B
// Activity: N6 - Middleware and API Testing
// Date: December 5, 2026

const http = require('http');

const port = 3000;

let students = [
    { id: 1, name: 'Ethel Cain', section: 'IV-BSIT-A', average: 91 },
    { id: 2, name: 'Carly Rae Jepsen', section: 'IV-BSIT-B', average: 88 },
    { id: 3, name: 'Lorde', section: 'IV-BSIT-C', average: 99 },
];
let nextId = 4; 

function logger(req, res, next) {
    const time = new Date().toLocaleString();
    console.log(`${time} | ${req.method} ${req.url}`);
    next();
}


function jsonMiddleware(req, res, next) {
    res.setHeader('Content-Type', 'application/json');
    next();
}

const middlewares = [logger, jsonMiddleware];

function runMiddleware(req, res, finalHandler) {
    let index = 0;

    function next() {
        if (index < middlewares.length) {
            const current = middlewares[index];
            index++;
            current(req, res, next);
        } else {
            finalHandler(req, res);
        }
    }

    next();
}

function sendJson(res, statusCode, data) {
    res.statusCode = statusCode;
    res.end(JSON.stringify(data));
}

function getAllStudents(res) {
    sendJson(res, 200, students);
}

function getOneStudent(res, id) {
    const student = students.find((item) => item.id === id);
    if (!student) {
        sendJson(res, 404, { message: 'student not found' });
        return;
    }
    sendJson(res, 200, student);
}

function readBody(req, callback) {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk;
    });
    req.on('end', () => {
        try {
            callback(null, JSON.parse(body));
        } catch (error) {
            callback(error);
        }
    });
}

function checkStudent(data) {
    if (typeof data.name !== 'string' || data.name.trim() === '') {
        return 'name is required and must be text';
    }
    if (typeof data.section !== 'string' || data.section.trim() === '') {
        return 'section is required and must be text';
    }
    if (typeof data.average !== 'number' || data.average < 0 || data.average > 100) {
        return 'average is required and must be a number from 0 to 100';
    }
    return null;
}

function createStudent(req, res) {
    readBody(req, (error, data) => {
        if (error || data === null || typeof data !== 'object') {
            sendJson(res, 400, { message: 'the request body must be valid JSON' });
            return;
        }
        const problem = checkStudent(data);
        if (problem) {
            sendJson(res, 400, { message: problem });
            return;
        }
        const newStudent = { id: nextId, name: data.name.trim(), section: data.section.trim(), average: data.average };
        nextId++;
        students.push(newStudent);
        sendJson(res, 201, newStudent);
    });
}

function updateStudent(req, res, id) {
    const student = students.find((item) => item.id === id);
    if (!student) {
        sendJson(res, 404, { message: 'student not found' });
        return;
    }
    readBody(req, (error, data) => {
        if (error || data === null || typeof data !== 'object') {
            sendJson(res, 400, { message: 'the request body must be valid JSON' });
            return;
        }
        const problem = checkStudent(data);
        if (problem) {
            sendJson(res, 400, { message: problem });
            return;
        }
        student.name = data.name.trim();
        student.section = data.section.trim();
        student.average = data.average;
        sendJson(res, 200, student);
    });
}

function deleteStudent(res, id) {
    const index = students.findIndex((item) => item.id === id);
    if (index === -1) {
        sendJson(res, 404, { message: 'student not found' });
        return;
    }
    const removed = students.splice(index, 1)[0];
    sendJson(res, 200, { message: 'student deleted', student: removed });
}

function handleRequest(req, res) {
    const parts = req.url.split('?')[0].split('/').filter(Boolean);
    const method = req.method;

    if (parts[0] !== 'api' || parts[1] !== 'students' || parts.length > 3) {
        sendJson(res, 404, { message: 'route not found' });
        return;
    }

    const id = parts[2] ? Number(parts[2]) : null;
    if (method === 'GET' && id === null) {
        getAllStudents(res);
    } else if (method === 'GET') {
        getOneStudent(res, id);
    } else if (method === 'POST' && id === null) {
        createStudent(req, res);
    } else if (method === 'PUT' && id !== null) {
        updateStudent(req, res, id);
    } else if (method === 'DELETE' && id !== null) {
        deleteStudent(res, id);
    } 
    else {
        sendJson(res, 405, { message: 'method not allowed' });
    }
};

const server = http.createServer((req, res) => {
    runMiddleware(req, res, handleRequest);
});

server.listen(port, () => {
    console.log(`api is running at http://localhost:${port}`);
});