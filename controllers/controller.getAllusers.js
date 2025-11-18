import User from "../models/User.model.js";

async function getUsers(req, res) {
    const users = await User.find()
    res.status(200).json({
        message: "Users Fetched.",
        user_count: users.length,
        users
    })
}

export default getUsers