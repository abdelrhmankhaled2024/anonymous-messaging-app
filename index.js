import express from "express";
import dbConnection from "./database/dbConnection.js";
import homeRouter from "./src/modules/home/home.routes.js";
import loginRouter from "./src/modules/login/login.routes.js";
import registerRouter from "./src/modules/register/register.routes.js";
import messagesRouter from "./src/modules/message/messages.routes.js";
import userRouter from "./src/modules/user/user.routes.js";
import session from "express-session";
import MongoStore from "connect-mongo";
const app = express();
const port = 3000;
// DB
dbConnection;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/public", express.static("public"));


app.use(session({
  secret: "secretKey",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017/mvc-sara7a"
  })
}));

// View Engine 
app.set("view engine", "ejs");
app.set("views", "./view");


// Home
app.use((req, res, next) => {
  res.locals.session = req.session;
  next();
});
app.use(homeRouter)
app.use( loginRouter); 
app.use(registerRouter)
app.use( messagesRouter);
app.use( userRouter);

app.listen(port, () =>
  console.log(`Server running on http://localhost:${port}`)
);
