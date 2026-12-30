/**
 * @param {import('./serverobj')} serverobj 
 */
module.exports = function(serverobj) {
    serverobj.loadModule('www')
    serverobj.loadModule('redirect', '/soggy.jpg', '/res/soggy.jpg', 301)
    serverobj.loadModule('redirect', '/aurorachat', 'http://googtendo.org:7080/', 301)
    serverobj.loadModule('redirect', '/discord', 'https://discord.com/invite/yxYYhcCGjV', 301)
    serverobj.loadModule('redirect', '/github', 'https://github.com/googtendo/', 301)
    serverobj.loadModule('redirect', '/reshop', 'http://googtendo.org:8091/reShop/', 301)
    serverobj.loadModule('on404', 'res/404.html')

    serverobj.listen()
}
