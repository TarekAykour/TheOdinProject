const EventMitter = require('events');
// const emitter = new EventMitter();


/* with the args we can pass data when an event occurs 
*/

// listener will be called when event has been raised
// two args (name of event, callback function or the actual listner)


const Logger = require('./logger')
const logger = new Logger()

// register a listener
logger.on('messageLogged', (arg) => { //e, eventArg, arg
    console.log('listened!', arg)
})

logger.log('message')

// emit to raise an event. produce something or signaling
// sending multiple events of an event
// emitter.emit('messageLogged',{id: 1, url: 'http://'})

// raise: loggin (data:message)