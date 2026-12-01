var jwt = require('jsonwebtoken');
const dotenv = require("dotenv");

const fetchUserId = function (req, res, next) {
    const id = req.body.id;
    if (!id) {
        return res.status(400).send({ error: "Please Authenticate Using A valid Token Login Again!!" })
    }
    try {
        var token = jwt.verify(id, process.env.SECRET);
        req.user = token.user;
        next();
    } catch (error) {
        res.status(500).send({ "Error": "Internal Server Error", "error message": error.message });
    }
}

module.exports = fetchUserId;