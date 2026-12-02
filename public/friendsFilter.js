const socket = io.connect()

let cookieUser

socket.on('cookieUser', cookie => cookieUser = cookie)

socket.on('searchData', data => {
    if (data.length) {
        for (let i = 0; i < data.length; i++) {
            if (data[i].username !== cookieUser) {
                if (data[i].success === true) {
                    const mainDiv = document.getElementsByClassName('main')[0]

                    const container = document.createElement('div')
                    container.classList.add('friend_container')
                    container.id = "removeAct"
                    container.setAttribute('style', 'padding: 10px 0 8px 0;')

                    const img = document.createElement('img')
                    img.src = data[i].pic
                    img.classList.add('profile')
                    container.appendChild(img)

                    const a_username = document.createElement('a')
                    a_username.classList.add('username')
                    a_username.setAttribute('style', 'display: inline-block; text-decoration:none;')

                    const h3_username = document.createElement('h3')
                    h3_username.innerText = data[i].username
                    a_username.appendChild(h3_username)
                    container.appendChild(a_username)

                    const button = document.createElement('button')
                    button.setAttribute('onclick', 'add(this)')
                    button.classList.add('link_container')
                    button.id = data[i].username

                    const a_btn = document.createElement('a')
                    a_btn.classList.add('link')
                    a_btn.id = "link"
                    a_btn.setAttribute('style', 'font-size: 15px;')
                    a_btn.innerText = "Add"

                    button.appendChild(a_btn)
                    container.appendChild(button)

                    mainDiv.appendChild(container)
                    mainDiv.appendChild(document.createElement("br"))

                    socket.emit('callList')
                }
            }
        }
    } else {
        const div = document.getElementsByClassName('container')
        setTimeout(() => {
            if (div.length === 0) {
                const mainDiv = document.getElementsByClassName('main')[0]
                const divEl = document.createElement('div')
                divEl.classList.add('container')
                divEl.style.display = 'block'
                divEl.style.margin = '5px'
                const p = document.createElement('p')
                p.style.color = 'white'
                p.innerText = 'No User Found'
                p.style.fontSize = '18px'
                divEl.appendChild(p)
                mainDiv.appendChild(divEl)
            }
        }, 100)
    }
})

socket.on('requests', requests => {
    if (requests > 0) {
        let reqCircle = document.getElementsByClassName('request_circle');
        reqCircle[0].style.display = 'inline'
        reqCircle[0].innerText = requests

    }
})

function add(btn) {
    if (btn.childNodes[0].innerHTML === 'Requested') {
        btn.childNodes[0].innerHTML = 'Add'
        socket.emit('cancelRequest', btn.id)
    } else if (btn.childNodes[0].innerHTML === 'Add') {
        socket.emit('addFriend', btn.id)
        btn.childNodes[0].innerHTML = 'Requested'
    }

}

function loaded() {
    socket.emit('/find')
    if (document.getElementById('input_text').value.length !== 0) {
        document.getElementById('clear').style.display = 'block'
    } else {
        document.getElementById('clear').style.display = 'none'
    }
}

try {
    socket.on('list', list => {
        for (let i = 0; i < list.length; i++) {
            const elem = document.getElementById(list[i].friend)
            if (list[i].success === true) {
                elem.childNodes[0].innerHTML = 'Added';
            } else {
                elem.childNodes[0].innerHTML = 'Requested';
            }
        }
    })
} catch (e) {
    console.log(e)
}

async function search(input) {

    document.querySelectorAll('.friend_container').forEach(element => {
        element.remove()
    })

    document.querySelectorAll('br').forEach(element => {
        element.remove()
    })

    try {
        document.getElementsByClassName('container')[0].remove()
    } catch (e) {
    }

    if (input.value.length !== 0) {
        document.getElementById('clear').style.display = 'inline-block'
    } else {
        document.getElementById('clear').style.display = 'none'
        window.location.reload()
    }

    socket.emit('inputValue', input.value.toLowerCase())
}

const clearSearch = (clearBtn) => {
    document.getElementById('input_text').value = ''
    clearBtn.style.display = 'none'
    window.location.reload()
}

document.onselectstart = () => {
    event.preventDefault()
}

const redirect = () => {
    window.location.href = "/requests"
}