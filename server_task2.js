const http = require('http');
const fs = require('fs');


const server = http.createServer((req, res) => {

    if (req.url === '/home') {

        fs.readFile('home.html', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading home.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(data);
                res.end();
            }
        });

    } else if (req.url === '/about') {

        fs.readFile('about.html', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading about.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(data);
                res.end();
            }
        });

    } else if (req.url === '/contact') {

        fs.readFile('contact.html', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading contact.html');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.write(data);
                res.end();
            }
        });

    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('Invalid Request!');
    }

});

server.listen(5000, () => {
    console.log('The NodeJS server on port 5000 is now running....');
});
