const mongoose = require ("mongoose");
const Chat = require ("./models/chats.js"); 

main()
.then(() => {
    console.log("connection successful!");
})    
.catch((err) => {
    console.log(err);
 
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/whatsapp");
}

let allChats = [
    {
    from : "neha",
    to : "priya",
    message : "send me your exam sheets",
    created_at : new Date()
    },
    {
        from : "rohit",
        to : "mohit",
        message : "teache me JS callbacks",
        created_at : new Date(),
    },
    {
        from:"arya",
        to : "riya",
        message : "Done with classes today?",
        created_at  : new Date(),
        
    },
    {
        from : "priya",
        to :"amit",
        message : "What's up?",
        created_at : new Date(),
    }
]

Chat.insertMany(allChats);
