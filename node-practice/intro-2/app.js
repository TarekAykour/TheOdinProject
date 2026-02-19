// function sayHello(name){
//     console.log(`sup ${name}`)
// }


// sayHello('ereh')

//global
// console.log() 
// setTimeout()
// clearTimeout()
// setInterval()
// clearInterval()



// global.console.log()
// global.setTimeout
// var message = 'hi'
// console.log(global.message)
// >>> undefined, because not global


/*
Do not declare in variables in global scope, so we use modules
*/


// importing module
const logger = require('./logger')

logger.log('yooo!')