import Message from "../../../database/models/message.model.js";

const messages = async (req, res) => {

    if (!req.session.isLoggedIn) {
        return res.redirect("/login");
    }

    const url = `${req.protocol}://${req.get("host")}/user`;

    const messages = await Message.find();

    res.render("messages", {

        url,
        messages
    });
};

export { messages };
