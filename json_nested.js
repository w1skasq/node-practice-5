const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Проверяем метод POST и нужный роут
    if (req.method === 'POST' && req.url === '/json-nested') {
        let body = '';

        // Собираем поток данных
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                // Если тело запроса пустое — это ошибка валидации
                if (!body.trim()) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                const data = JSON.parse(body);

                // Edge Cases: Проверяем наличие объекта user и корректность структуры
                if (!data.user || typeof data.user !== 'object') {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                // Edge Cases: Проверяем наличие имени и массива ролей
                if (data.user.name === undefined || data.user.roles === undefined || !Array.isArray(data.user.roles)) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                // Формируем успешный JSON-ответ по условиям
                const responseObj = {
                    name: data.user.name,
                    roleCount: data.user.roles.length,
                    isAdmin: data.user.roles.includes('admin')
                };

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(responseObj));

            } catch (error) {
                // На случай синтаксически битого JSON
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
    console.log(`Nested JSON worker running on port ${PORT}`);
});