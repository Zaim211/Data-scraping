const User = require('../SchemaModels/UserModel');
const jwt = require('jsonwebtoken');
require('dotenv').config();
const bcrypt = require('bcrypt');


// Function to log details for debugging bcrypt
const debugBcrypt = async (plainTextPassword, hashedPassword) => {
  const match = await bcrypt.compare(plainTextPassword, hashedPassword);
  console.log(
    `Comparing passwords: entered: ${plainTextPassword}, stored (hashed): ${hashedPassword}, match: ${match}`
  );

  const manuallyHashedPassword = await bcrypt.hash(plainTextPassword, 10);
  console.log(`Manually hashed entered password: ${manuallyHashedPassword}`);

  const manualMatch = manuallyHashedPassword === hashedPassword;
  console.log(`Manual match: ${manualMatch}`);

  return match;
};


class UserController {

    static async createUser(req, res) {
        try {
            const { name, email, password, confirmPassword } = req.body;
        
            // Check if passwords match
            if (password !== confirmPassword) {
                return res.status(400).json({
                    status: 'fail',
                    message: 'Passwords do not match'
                });
            }
        
            // Check if user already exists
            const existingUser = await User.findOne({ email });
            if (existingUser) {
                return res.status(400).json({
                    status: 'fail',
                    message: 'Email already in use'
                });
            }
        
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 12);
        
            // Create new user (without confirmPassword)
            const newUser = await User.create({
                name,
                email,
                password: hashedPassword
            });
        
            // Remove password from output
            newUser.password = undefined;
        
            res.status(201).json({
                status: 'success',
                data: {
                    user: newUser
                }
            });
        
        } catch (err) {
            res.status(400).json({
                status: 'fail',
                message: err.message
            });
        }
    }


 static async login (req, res) {
    try {
        console.log("Request body:", req.body);
  
        const user = await User.findOne({ email: req.body.email });
        if (user) {
          const match = await debugBcrypt(req.body.password, user.password);
    
          if (!match) {
            return res
              .status(401)
              .json({ message: "Incorrect user password" });
          }
    
          const token = jwt.sign(
            {
              userId: user._id,
              role: "User",
              name: user.name,
            },
            process.env.JWT_SECRET || "default_secret_key",
            { expiresIn: "72h" }
          );
  
          return res.json({ token });
        
        }
        return res.status(404).json({ message: "User not found" });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};
}

module.exports = UserController;