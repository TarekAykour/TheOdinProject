const path = require('path')
const os = require('os')

const pathObj = path.parse(__filename)
// console.log(pathObj)


var totalMemory = os.totalmem()
var freeMemory = os.freemem()

console.log(`Total memory: ${totalMemory}`)
console.log(`Free memory: ${freeMemory}`)