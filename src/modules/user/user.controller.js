import Message from "../../../database/models/message.model.js";

const user=(req,res)=>{
 let url=`${req.protocol}://${req.get("host")}/user`;
if (req.session.isLoggedIn) {
    return res.render("user", {url});
}
   else {
    res.redirect("/login");
   }
}

const sendMessage=async(req,res)=>{
    req.body.user=req.params.id;
    await Message.create(req.body);
    res.redirect("/user/"+req.params.id);
}

const logout = (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.redirect("/messages");
    }
    res.clearCookie("connect.sid");
    res.redirect("/login");
  });
};
export {user,sendMessage,logout }