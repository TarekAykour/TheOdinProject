const fs = require('fs')


// always use async. Synchronous is single thread which is not good for a lot of clients coming to your webapp
fs.readdir('./', function(err,files) {
    if(err) console.log('Error', err)
    else console.log('Results', files)
})

