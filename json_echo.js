const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Проверяем метод POST и правильный роут
    if (req.method === 'POST' && req.url === '/json-echo') {
        let body = '';

        // Собираем данные из потока
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            // Edge Case: Если тело запроса пустое
            if (!body.trim()) {
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                return res.end('Bad Request'); 
            }

            try {
                // Проверяем валидность JSON
                const parsedJson = JSON.parse(body);

                // Если всё ок, отправляем его обратно
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(parsedJson));
            } catch (error) {
                // Edge Case: Невалидный JSON
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Invalid JSON');
            }
        });

    } else {
        // Все остальные роуты
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Echo server running on port ${PORT}`);
});