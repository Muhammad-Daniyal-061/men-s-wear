import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

async function jwtAuth(req, res, next) {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return res.status(401).json({ message: "Not authorized, no token" });
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET_KEY);
        req.user = await User.findById(decode.id);
        next();
    } catch (error) {
        res.status(401).json({ message: "Token Failed" });
    }
}

export default jwtAuth;
