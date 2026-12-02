const dns = require('node:dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose')
const jwt = require("jsonwebtoken");
const res = require("express/lib/response");
mongoose.set('strictQuery', false)
require('dotenv').config()
const {  ServerApiVersion } = require('mongodb')

// mongoose.connect(`mongodb+srv://${process.env.USER}:${process.env.PASS}@chatapp.t4fgyxk.mongodb.net/?appName=Chatapp`, {
//     useNewUrlParser: true,
//     useUnifiedTopology: true,
//     serverApi: {
//         version: ServerApiVersion.v1,
//         strict: true,
//         deprecationErrors: true
//     }
mongoose.connect(`mongodb://0.0.0.0/netchat`, {
    useNewUrlParser: true,
    useUnifiedTopology: true
}).then(() => {
    console.log('Connection Successful')
}).catch((e) => {
    console.log(e)
})


const users = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    pic: {
        type: String,
        default: '/pics/default_profile.jpg'
    },
    email: {
        type: String,
        unique: true,
        required: true
    },
    dob: String,
    username: {
        type: String,
        unique: true,
        required: true
    },
    password: String,
    success: {
        type: Boolean,
        default: false
    },
    subscription: [
        {
            endpoint: String,
            p256dh: String,
            auth: String,
            deviceId: String,
            serverKey: String
        }
    ],
    friends: [
        {
            friend: String,
            success: {
                type: Boolean,
                default: false
            },
            num: {
                type: Number,
                default: 5
            }
        }
    ],
    requests: [
        {
            user: String
        }
    ],
    tokens: [{
        token: {
            type: String,
            required: true
        }
    }],
    vapidKeys: [
        {
            publicKey: String,
            privateKey: String,
            deviceId: String
        }
    ]
})


users.methods.generateAuthToken = async function () {
    try {
        const token = await jwt.sign({_id: this._id.toString()}, process.env.SECRET_KEY)
        this.tokens = this.tokens.concat({token})
        await this.save()
        return token
    } catch (e) {
        res.send("Error!")
        console.log(e)
    }
}


const Users = new mongoose.model('User', users)


const conn = new mongoose.Schema({
    twoUser: {
        type: String,
        unique: true
    },
    deleteChat: {
        type: String,
        default: 'none'
    },
    chats: [
        {
            username: String,
            msg: {
                type: String,
                required: true
            },
            status: String,
            all: {
                type: String,
                default: "1"
            },
            msgType: String,
            msgId: Number,
            del: String,
            date: {
                type: Date,
                default: new Date()
            }
        }
    ]
})

const Chats = new mongoose.model('Chat', conn)

// async function deleteUsers() {
//     await Users.deleteMany({
//         success: true
//     }).then(r => console.log(r))
// }
//
// async function deleteChats() {
//     await Chats.deleteMany({
//         deleteChat: 'none'
//     }).then(r => console.log(r))
// }

// deleteChats()
// deleteUsers()

module.exports = {
    Chats,
    Users
}
