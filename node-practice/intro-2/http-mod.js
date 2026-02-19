const http = require('http')
const fs = require('fs')
const path = require('path')

// creating webserver
// works like an eventemitter
const server = http.createServer((req,res) => {
    if (req.url === '/'){
        res.write('Hello wor1ld!!!')
        res.end()
    }

    if(req.url === '/test'){
        fs.readFile(path.join(__dirname, 'public', 'test.html', 
        (err, content) => {
            if(err) throw err;
            res.writeHead(200, {'Content-Type': 'text/html'})
            res.end(content)
        }))
    }
})

// const test = fs.readFile('./test.html')
// server.on('connection', (socket)=> {
//     console.log('works')
    
// })

server.listen(3000);

console.log('listening on port 3000...')