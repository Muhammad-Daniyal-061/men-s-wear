import bcrypt from "bcrypt";
import User from "../models/user.model.js";


// register new user
const registerUser = async (req, res) => {
  try {
   

    const { userName, email, password } = req.body;

    if (!userName || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    const existingUser = await User.findOne({ email });

    if (existingUser)
      return res.status(400).json({ message: "user already exists" });

    

    const newUser = new User({
      userName,
      email,
      password
    });

    await newUser.save();


      const token = newUser.getSignedToken()
      console.log(token);
      
    
    
    


    res.status(201).json({ message: "user registered", user: newUser, token });
  } catch (error) {
    res.status(500).json({ message: "server error ", error: error.message });
  }
};

// login user
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "all fields are required" });
    }

    const findUser = await User.findOne({ email });
    console.log(findUser);
    
    if (!findUser)
      return res.status(401).json({ error: "Invalid credentials" });

    const isMatched = await findUser.comparePassword(password);
    console.log(isMatched);
    

    if (!isMatched)
      return res.status(401).json({ message: "invalid credentials" });
    const token = findUser.getSignedToken()

    res.status(200).json({ message: "login successfully", user: findUser._id , token });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

export { registerUser, userLogin };
