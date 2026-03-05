import speakeasy from "speakeasy";
import QRCode from "qrcode";
import User from '../models/user.model.js'
import JWT from 'jsonwebtoken';

//Generate JWT
const generateToken = (id) => {
    return JWT.sign(
        { id },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE }
    )
}

//Generate secret and QR code
export const enableMFA = async (req, res) => {
  try {
    const secret = speakeasy.generateSecret({
      length: 20,
      name: "Authentication"
    });

    const qrCode = await QRCode.toDataURL(secret.otpauth_url);

    res.json({
      secret: secret.base32,
      qrCode
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error generating MFA" });
  }
};


export const verifyAndEnableMFA = async (req, res) => {
  try {
    const { token, secret } = req.body;

    const verified = speakeasy.totp.verify({
      secret,
      encoding: "base32",
      token,
      window: 1,
    });

    console.log("Secret:", secret);
    console.log("Token:", token);
    console.log("Verified:", verified);

    if (!verified) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const user = await User.findById(req.user.id);

    user.mfaEnabled = true;
    user.mfaSecret = secret;

    await user.save();

    res.json({ message: "MFA enabled successfully" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "MFA activation failed" });
  }
};

const signup = async(req, res) => {
    try {
        const {fullname, email, password, confirmPassword} = req.body
    
        if(!fullname.trim()) {
            return res.status(400).json({message: "fullname is required"});
        }
        if(!email.trim()) {
            return res.status(400).json({message: "email is required"});
        }
        if(!password.trim()) {
            return res.status(400).json({message: "password is required"});
        }
        if(!confirmPassword.trim()) {
            return res.status(400).json({message: "confirmPassword is required"});
        }
        if(password != confirmPassword) {
            return res.status(400).json({message: "passwords does not match"});
        }
    
        const existingUser = await User.findOne({ email })
        if(existingUser) {
            return res.status(400).json({message: "User already exists"});
        }
    
        const user = await User.create({
            fullname,
            email,
            password
        })

        res.status(201).json({
            success: true,
            message: "user Registered successfully"
        });

    } catch (error) {
        console.log("🔥 Signup Error:", error);
        res.status(500).json({message: "Server Error"});
    }
}

const login = async(req, res) => {
    const {email, password} = req.body

    if(!email.trim()) {
        return res.status(400).json({message: "email is required"});
    }
    if(!password.trim()) {
        return res.status(400).json({message: "password is required"});
    }

    const user = await User.findOne({email})
    if(!user) {
        return res.status(400).json({message: "Invalid credentails"});
    }

    const isMatch = await user.comparePassword(password)
    if(!isMatch) {
        return res.status(400).json({message: "Invalid credentails"});
    }

    if (user.mfaEnabled) {
        return res.json({
            mfaRequired: true,
            userId: user._id
        });
    }

    const token = generateToken(user._id);

    res.status(200).json({
        success: true,
        token,
        user,
    });
}

const verifyLoginMFA = async (req, res) => {
  try {
    const { userId, token } = req.body;

    const user = await User.findById(userId);

    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: "base32",
      token,
      window: 1,
    });

    if (!verified) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    const jwtToken = generateToken(user._id);

    res.json({
      token: jwtToken,
      fullname: user.fullname
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "OTP verification failed" });
  }
};

export {
    signup,
    login,
    verifyLoginMFA
}