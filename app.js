//? Basic Set Up
const express = require("express");
const app = express();
const PORT = 3000;

const path = require("path");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.static(path.join(__dirname,"public")));

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

app.use(express.urlencoded({ extended: true }));

const engine = require('ejs-mate');//Helps to create layouts
app.engine('ejs', engine);// Set engine to ejs-mate

const session = require('express-session');
app.use(session({ 
  secret: "mysecretcode",   // Used to sign (hash) the session ID cookie
  resave: false,            // Don’t save session again if nothing has changed
  saveUninitialized: true,  // Save empty sessions (before anything is stored)
  cookie: {
    expires: Date.now() + 1000 * 60 * 60 * 24 * 3, // Expiry time (3 days from now)
    maxAge: 1000 * 60 * 60 * 24 * 3,               // Lifespan of cookie (3 days)
    httpOnly: true,         // Cookie not accessible via JS (extra security)
  },
}));

const flash = require("connect-flash");
app.use(flash()); 

const mongoose = require("mongoose");
mongoose.connect('mongodb://127.0.0.1:27017/wanderlust')
  .then(() => {
    console.log('Connected to MongoDB'); 
  })
  .catch((err) => {
    console.error('Connection error:', err);
  }); 

app.get("/", (req, res) => {
  res.send("Working root");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
 
 
//? Main Code

//* Listing
const listings = require("./routes/listing.js");
app.use((req, res, next) => {
  res.locals.success = req.flash("success");
  next();
});
app.use("/listings", listings); 



//* Reviews
const reviews = require("./routes/review.js");
app.use("/listings/:id/reviews", reviews);

//Error Handling
app.use((err, req, res, next) => {
  let {statusCode = 500, message = "Something went wrong!"} = err;
  res.status(statusCode).render("error", {message});
});
