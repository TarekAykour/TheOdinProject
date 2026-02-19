const EventMitter = require('events');



var url = 'http://mylogger.io/log'


// extending will have the logger class all the capabilities of the eventmitter
class Logger extends EventMitter {
    // method 
    log(message) {
        console.log(message)
    
    
        this.emit('messageLogged',{id: 1, url: 'http://'})
    }
}





//  this is export log function in an object, so you wont have to do log.log
module.exports = Logger;

// exporting as function
// module.exports = log;
// module.exports.url = url;