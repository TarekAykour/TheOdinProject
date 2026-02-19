const http = require('node:http');
const EventEmitter = require('node:events');
const axios = require('axios');

let data = ''
axios
  .get('https://example.com/todos')
  .then(res => {
    console.log(`statusCode: ${res.status}`);
     data = res
  })
  .catch(error => {
    console.error(error);
  });



const eventEmitter = new EventEmitter();

const hostname = '127.0.0.1';
const port = 3000;

const password = process.env.DDW;

eventEmitter.on('start', () => {
  console.log('started!!!!');
  
})
eventEmitter.emit('start');

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain');


  res.end(data)
  
});

server.listen(port, hostname, () => {
  console.log(`Server running at http://${hostname}:${port}/`);
});

