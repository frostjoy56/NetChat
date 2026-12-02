const socket = io.connect()

let cookieUser

if (window.location.pathname === '/') {
    socket.emit('/')
}

function loaded() {
    if (document.getElementById('input_text').value.length !== 0) {
        document.getElementById('clear').style.display = 'block'
    } else {
        document.getElementById('clear').style.display = 'none'
    }
}


socket.on('searchData', searchData => {
    console.log(searchData)

    const mainDiv = document.getElementsByClassName('main')[0]

    for (let i = 0; i < searchData.length; i++) {
        const friendContainer = document.createElement('div')
        friendContainer.classList.add('friend_container')
        friendContainer.setAttribute('onclick', 'this.childNodes[0].click()')
        friendContainer.setAttribute('style', 'padding: 10px 0 8px 0; margin: 7px 0 0 0;')

        const pfp = document.createElement('img')
        pfp.src = searchData[i].pic
        pfp.classList.add('profile')
        pfp.setAttribute('onclick', `document.getElementById("${searchData[i].friend}").click()`)

        friendContainer.appendChild(pfp)

        const aUser = document.createElement('a')
        aUser.classList.add('username')
        aUser.setAttribute('href', `/users?user=${searchData[i].friend}`)
        aUser.id = searchData[i].friend
        aUser.setAttribute('style', 'display: inline-block; text-decoration: none;')

        const h3User = document.createElement('h3')
        h3User.innerText = searchData[i].friend

        aUser.appendChild(h3User)

        friendContainer.appendChild(aUser)

        mainDiv.appendChild(friendContainer)

    }

    if (searchData.length === 0) {
        setTimeout(() => {
            const divEl = document.createElement('div')
            divEl.classList.add('friend_container')
            divEl.style.display = 'flex'
            divEl.style.margin = '5px'
            divEl.style.textAlign = 'center'
            divEl.style.alignItems = 'center'
            divEl.style.justifyContent = 'center'
            const p = document.createElement('p')
            p.style.color = 'white'
            p.innerText = 'No User Found'
            p.style.fontSize = '18px'
            divEl.appendChild(p)
            mainDiv.appendChild(divEl)
        }, 100)
    }
})


socket.on('sendCookie', cookie => {
    cookieUser = cookie
})

async function search(input) {

    socket.emit('inputValue', input.value.toLowerCase())

    document.querySelectorAll('.friend_container').forEach(element => {
        element.remove()
    })

    if (input.value.length !== 0) {
        document.getElementById('clear').style.display = 'inline-block'
    } else {
        document.getElementById('clear').style.display = 'none'
        window.location.reload()
    }

    const focusEl = document.getElementById('input_text')
    focusEl.focus()
}


socket.on('pendingChats', chats => {
    for (let i = 0; i < chats.chats.length; i++) {
        const pendingUser = chats.chats[i].replace(`${chats.name}`, "")
        const pen = document.getElementById(pendingUser)
        const parentPending = pen.parentElement
        parentPending.classList.add('pending')
        const circle = document.createElement('div')
        circle.classList.add('circle')
        parentPending.appendChild(circle)
    }
})

socket.on('requests', requests => {
    if (requests.length !== 0) {
        const add = document.getElementsByClassName('add')[0]
        add.src = '/addRequests.jpg'
    }
})

document.onselectstart = () => {
    event.preventDefault()
}
