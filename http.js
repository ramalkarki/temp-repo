const http = require('http');

const server = http.createServer((req, res) => {

  if (req.url === '/') {
    return res.end('Welcome to our home page');
  }

  if (req.url === '/about') {
    return res.end('here is our short history');
  }

  res.end(`
    <h1> Ooops </h1>
    <p>We can't seem to find the page that you are looking for</p>
    <a href="/">Back Home</a>
  `);

});

server.listen(5000);