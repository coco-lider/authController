const readUsers = require("../utils/readFile");
const writeUsers = require("../utils/writeFile");

module.exports = {
    async REGISTER_USER(req, res) {
        let users = await readUsers('users.json');
        let user = req.body;
        if (!user.full_name || !user.username || !user.password || !user.email) {
            return res.status(400).json({
                success: false,
                message: "Required fields missing (username, password, email, full name)",
            });
        };
        let chekc = users.find(u => u.username == user.username || u.email == user.email);
        if (chekc) {
            return res.status(409).json({
                success: false,
                message: "User already exists",
            });
        }
        user = {
            id: users.length ? users.at(-1).id + 1 : 1,
            ...user
        };
        users.push(user);
        await writeUsers('users.json', users);
        res.status(201).json({ message: "User register successfull" });
    },

    async LOGIN_USER(req, res) {
        try {
            let users = await readUsers('users.json');
            let userInfo = req.body;
            if ((!userInfo.username) || !userInfo.password) {
                if (!userInfo.email || !userInfo.password) {
                    return res.status(400).json({
                        success: false,
                        message: "Required fields missing (username, password, email)",
                    });
                }
            };
            let user = users.find(u => (u.username == userInfo.username || u.email == userInfo.email) && u.password == userInfo.password);

            if (!user) {
                return res.status(404).json({
                    success: false,
                    message:'User not found or data is incorrect'
                });
            }
            
            res.json({
                success: true,
                message: 'User successfull logening',
                userInfo: user
            })
        } catch (error) {
            res.status(500).json({ message: 'Internal server error', error: error.message })
        }
    }
}