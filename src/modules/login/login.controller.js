import session from "express-session";
import User from "../../../database/models/user.model.js";

const login = (req, res) => {
    res.render("login", { error: null });
}

const handleLogin = async (req, res) => {
    let user = await User.findOne({ email: req.body.email });
    if (!user || user.password !== req.body.password) {
        return res.render("login", { error: "Invalid email or password" });
    }
    req.session.isLoggedIn = true;
    req.session.userId = user._id;
    req.session.name= user.name;
    res.redirect("/messages");
};


export {login,handleLogin}