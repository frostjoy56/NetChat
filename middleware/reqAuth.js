const { Users } = require('../db/conn')
const jwt = require("jsonwebtoken");

const reqAuth = async (req, res, next) => {
    if (!req.cookies.jwt) {
        res.status(401).redirect('/login')
    } else {
        res.setHeader('Content-type', 'text/html')

        const _id = jwt.verify(req.cookies.jwt, process.env.SECRET_KEY)._id

        const users = await Users.find({_id})
        res.write('<head><title>NetChat</title><meta name="viewport" content="width=device-width, initial-scale=1"><meta charset="UTF-8"><link rel="icon" type="image/x-icon" href="/favicon.png"><link rel="stylesheet" type="text/css" href="/secret.css"><script src="/socket.io/socket.io.js"></script><script>const socket = io.connect(); window.onpageshow = function () { if (window.performance.navigation.type === 2) { window.location.reload() } }</script></head><body><div class="main">')

        for (let i = 0; i < users[0].requests.length; i++) {
            const username = users[0].requests[i].user

            res.write(`<div class="container"><img src="${users[0].pic}" class="profile" style="margin: 0 auto 0 0"><h3 class="username" style="display: inline-block">${username}</h3><button onclick="accept(this.childNodes[0])" class="link_container"><a id="${username}" class="link">✔️</a> </button><button onclick="decline(this.childNodes[0])" class="link_container"><a id="${username}" class="link">❌</a> </button> </div>`)
        }

        if (users[0].requests.length === 0) {
            res.write(`<div class="req_container"><h3 class="username" style="display: inline-block">No Requests</h3> </div>`)
        }

        res.write('</div><script src="/req.js"></script></body>')

        res.end()

        next()
    }
}

module.exports = reqAuth
