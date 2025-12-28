const mongoose = require("mongoose");
const Chat = require("./models/chat.js");


main()
.then(() => {
    console.log("connection successful");
})

.catch((err) => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/FakeWhatsapp');
} 

let allChats = [
    {
    from: "stranger1",
    to: "stranger2",
    msg: "To clearfy your Document in Clg",
    created_at: new Date(),
    },
    {
    from: "deepak",
    to: "chaman",
    msg: "send me your personal document",
    created_at: new Date(),
    },
    {
    from: "kedar",
    to: "gotaya",
    msg: "Today u go school or not",
    created_at: new Date(),
    },
    {
    from: "thakur",
    to: "tachni",
    msg: "You did'nt come school tomorrow",
    created_at: new Date(),
    },
    {
    from: "mulyo",
    to: "kulyo",
    msg: "she does not come school today",
    created_at: new Date(),
    },
];

Chat.insertMany(allChats);
