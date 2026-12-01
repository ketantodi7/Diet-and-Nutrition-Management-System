var jwt = require('jsonwebtoken');
const dotenv = require("dotenv");

const AuthAdmin = function (req, res, next) {
    const id = req.body.adminid;
    if (!id) {
        return res.status(400).send({"InvalidToken": true, "error": "Please Authenticate Using A valid Token Login Again!!" })
    }
    try {
        var token = jwt.verify(id, process.env.ADMIN_SECRET_KEY);
        req.admin = token.admin;
        next();
    } catch (error) {
        res.status(500).send({ "error": true, "message": error.message });
    }
}

module.exports = AuthAdmin;