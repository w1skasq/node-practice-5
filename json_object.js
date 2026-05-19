const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Проверяем метод POST и нужный роут
    if (req.method === 'POST' && req.url === '/json-object') {
        let body = '';

        // Собираем поток данных
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                // Если тело пустое — это сразу ошибка валидации
                if (!body.trim()) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                const data = JSON.parse(body);

                // Валидация (Edge Cases): проверяем наличие name, age и тип данных для age
                if (data.name === undefined || data.age === undefined || typeof data.age !== 'number') {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                // Формируем ответ согласно бизнес-логике
                const responseObj = {
                    greeting: `Hello ${data.name}`,
                    isAdult: data.age >= 18
                };

                // Отправляем успешный ответ (статус 200)
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(responseObj));

            } catch (error) {
                // Если прислали сломанный/невалидный JSON синтаксически
                res.writeHead(400, { 'Content-Type': 'text/plain' });
                res.end('Bad Request: Invalid JSON');
            }
        });

    } else {
        // Все остальные роуты
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

server.listen(PORT, () => {
    console.log(`Object validation server running on port ${PORT}`);
});