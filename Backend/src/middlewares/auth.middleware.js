const jwt = require("jsonwebtoken")  // token verify karne k liye
const tokenBlacklistModel = require("../models/blacklist.model")



async function authUser(req, res, next) {

    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "Token not provided."
        })
    }

    const isTokenBlacklisted = await tokenBlacklistModel.findOne({
        token
    })

    if (isTokenBlacklisted) {
        return res.status(401).json({
            message: "token is invaliddddd"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = decoded  // set kar diya re mai user bna ke,phle ye property exist ni karti thi hamne creat eki h

        next()
 
    } catch (err) {     // when token is wrong or got expired
        console.log(err)

        return res.status(401).json({
            message: "Invalid token."
        })
    }

}


module.exports = { authUser }