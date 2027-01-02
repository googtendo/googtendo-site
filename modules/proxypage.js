/**
 * @param {import('../serverobj')} serverobj
 * @param {String} endpoint
 * @param {String} target
 * @param {Number} status
 */
module.exports = function(serverobj, endpoint, target) {
    serverobj.app.use(endpoint, (req, res) => {
        fetch(target, {
            method: req.method
        }).then(
            r => r.blob(),
            r => {
                res.status(500).end()
                console.warn(r)
            }
        ).then(b => { 
            if(!b) return
            res.contentType(b.type)
            b.bytes().then(b => res.send(b))
        })
    })
}
