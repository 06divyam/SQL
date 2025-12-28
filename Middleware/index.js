const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");
const ExpressError = require("./ExpressError");

// Setup EJS
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({extended: true}));
app.use(methodOverride("_method"));

// Connect to DB
main()
  .then(() => {
    console.log("connection successful");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/FakeWhatsapp");
}

// Index route - show all chats
app.get("/chats", asyncWrap(async (req, res) => {
    let chats = await Chat.find();
  res.render("index", { chats });
 
}));

// New chat form route
app.get("/chats/new", (req, res) => {
    throw new ExpressError(404, "Page not Found");
  res.render("new");
});

//create route
app.post("/chats", asyncWrap( async(req, res) => {
    let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    })
    newChat
    .save()
    .then(res => {
        console.log("chat was saved")})
    .catch((err) => {
        console.log(err);
    });
    res.redirect("/chats");

}));

function asyncWrap(fn) {
    return function(req, res, next){
        fn(req, res, next).catch((err) => next(Err));
    };
}

// New - Show Route
app.get("/chats/:id", asyncWrap( async (req, res, next) => {
   let{ id } = req.params;
    let chat = await Chat.findById(id);
    if(!chat){
        next(new ExpressError(404, "Page not Found"));
    }
    res.render("edit.ejs", {chat});
 
}));

//Edit Rout
app.get("/chats/:id/edit", asyncWrap(async (req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", {chat});

    
}));

//Update Route
app.put("/chats/:id", asyncWrap(async (req, res) => {
   let { id } = req.params;
  let { newMsg} = req.body;
  let updatedChat = await Chat.findByIdAndUpdate(
    
    id,
     {msg: newMsg},
     {runValidators: true, new: true}
    );
    console.log(updatedChat);
    res.redirect("/chats");
  
}));

//Destroy Route
app.delete("/chats/:id", async (req, res) => {
  let { id } = req.params;
  let deletedChat = await Chat.findByIdAndDelete(id);
  console.log(deletedChat);
  res.redirect("/chats");
});

// Root route
app.get("/", (req, res) => {
  res.send("root is working");
});

const handleValidationErr = (err) => {
    console.log("This was a Validation error. Please Follw rules");
    console.dir(err.message );
    return err;
}

app.use((err, req, res, next) => {
    console.log(err.name);
    if(err.name === "ValidationError"){
      err = handleValidationErr(err);
    }
    next(err);
});

// Error Handling middleware
app.use((err, req, res, next) =>{
    let {status = 500, message="Some error Occoured"} = err;
    res.status(status).send(message); 
})

// Start server
app.listen(8080, () => {
  console.log("Server is listening on port 8080");
});
