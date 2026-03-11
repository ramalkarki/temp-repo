// Node uses common js, every file is module in node (by default)
// Moduels = encapsulated code (only share minimum)



const names = require('./4-name')
const sayHi = require('./app')
const data = require('./6-alternative-flavor')

require('./7')

console.log(names)
console.log(data)

sayHi('Ramal');
sayHi(names.johnn);
sayHi(names.peterr);






