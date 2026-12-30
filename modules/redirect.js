/**
 * @param {import('../serverobj')} serverobj
 * @param {String} endpoint
 * @param {String} target
 * @param {Number} status
 */
module.exports = function(serverobj, endpoint, target, status = 302) {
    serverobj.app.use(endpoint, (req, res) => {
        res.redirect(status, target)
    })
}
