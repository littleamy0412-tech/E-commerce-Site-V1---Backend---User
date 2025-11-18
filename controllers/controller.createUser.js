import User from "../models/User.model.js";

async function createUser(req, res) {
    const user = await User.create(req.body)
    res.status(201).json({
        message: "User Created.",
        user
    })
}

export default createUser