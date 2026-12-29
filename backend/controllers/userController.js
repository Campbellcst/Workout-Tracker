const db = require("../queries/userQueries.js");

async function addUser(req, res) {
    const {username, user_password} = req.body;
    
    try {
        const response = await db.addUserQuery(username, user_password);
        res.json(response);
    } catch (err) {
        console.log(err)
    }
}

module.exports = {
    addUser
}