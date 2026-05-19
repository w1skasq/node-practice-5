const http = require('http');

const PORT = 3000;

const server = http.createServer((req, res) => {
    // Проверяем метод POST и нужный роут
    if (req.method === 'POST' && req.url === '/json-array') {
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

                // Edge Cases: Проверяем, что поле numbers существует и это действительно массив
                if (data.numbers === undefined || !Array.isArray(data.numbers)) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                // Edge Cases: Проверяем, чтобы ВСЕ элементы массива были строго числами
                const hasNonNumeric = data.numbers.some(num => typeof num !== 'number' || Number.isNaN(num));
                if (hasNonNumeric) {
                    res.writeHead(422, { 'Content-Type': 'text/plain' });
                    return res.end('Unprocessable Entity');
                }

                const count = data.numbers.length;

                // Если массив пустой, отдаем нули по условию Edge Cases
                if (count === 0) {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ count: 0, sum: 0, average: 0 }));
                }

                // Считаем сумму и среднее арифметическое
                const sum = data.numbers.reduce((acc, curr) => acc + curr, 0);
                const average = sum / count;

                // Формируем успешный ответ
                const responseObj = { count, sum, average };

                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(responseObj));

            } catch (error) {
                // Если прилетел синтаксически невалидный JSON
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
    console.log(`Array processing server running on port ${PORT}`);
});