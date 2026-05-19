const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/json-calc') {
        let body = '';
        req.on('data', chunk => body += chunk.toString());
        req.on('end', () => {
            try {
                if (!body.trim()) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                const data = JSON.parse(body);
                const { a, b, operation } = data;

                // Edge Cases: Проверка отсутствующих полей и типов
                if (a === undefined || b === undefined || !operation || typeof a !== 'number' || typeof b !== 'number') {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                // Edge Cases: Невалидная операция
                const validOps = ['add', 'subtract', 'multiply', 'divide'];
                if (!validOps.includes(operation)) {
                    res.writeHead(400, { 'Content-Type': 'text/plain' });
                    return res.end('Invalid operation');
                }

                // Edge Cases: Деление на ноль
                if (operation === 'divide' && b === 0) {
                    res.writeHead(400, { 'Content-Type': 'text/plain' });
                    return res.end('Division by zero');
                }

                let result;
                if (operation === 'add') result = a + b;
                else if (operation === 'subtract') result = a - b;
                else if (operation === 'multiply') result = a * b;
                else if (operation === 'divide') result = a / b;

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ result }));

            } catch (error) {
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Invalid JSON');
            }
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(PORT, () => console.log(`Calc server running on port ${PORT}`));