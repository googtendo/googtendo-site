exports.EXPRESS_PORT = 8080

const startup = require('./startup')

/**
 * @param {import('./serverobj')} serverobj 
 */
exports.startup = function(serverobj) {
    startup(serverobj)
}
