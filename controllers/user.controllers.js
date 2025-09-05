import User from "../models/user.models.js";
import { hashPassword, checkPassword } from "../utils/bcrypt.js";
import crypto from "crypto";
import {
  genAccessToken,
  genRefreshToken,
  valRefreshToken,
} from "../utils/jwt.js";

async function registerWithRole(req, res, role) {
  // common validation
  try {
    const { fullName, email, phone, password, address } = req.body;
    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // normalize email
    const normalizedEmail = String(email).trim().toLowerCase();

    // check for duplicates
    const existing = await User.findOne({ email: normalizedEmail });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    // hash password
    const hashedPassword = await hashPassword(password);

    // create user with the role passed in
    const newUser = await User.create({
      fullName: String(fullName).trim(),
      email: normalizedEmail,
      phone: String(phone).trim(),
      password: hashedPassword,
      role, // <--- role comes from the parameter
      address,
    });

    return res
      .status(201)
      .json({ message: `${role} created`, userID: newUser._id });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log({ email });

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password required" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const user = await User.findOne({ email: normalizedEmail });

    if (!user) {
      return res
        .status(401)
        .json({ error: "Please check your email or Password" });
    }
    const ok = await checkPassword(password, user.password);
    if (!ok) {
      return res
        .status(401)
        .json({ error: "Please check your email or Password" });
    }
    const accessTokenPayload = {
      userID: user._id.toString(),
      userRole: user.role,
    };
    const sessionId = crypto.randomUUID();
    const refreshTokenPayload = { sessionId };

    const refreshToken = genRefreshToken(refreshTokenPayload);
    const accessToken = genAccessToken(accessTokenPayload);

    user.sessions.push({
      sessionId: sessionId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
    });

    // save changes
    await user.save();

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({ accessToken: accessToken });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const refreshToken = async (req, res) => {
  try {
    let incomingToken;

    if (req.cookies?.refreshToken) {
      incomingToken = req.cookies.refreshToken;
    } else if (req.headers.authorization?.startsWith("Bearer ")) {
      incomingToken = req.headers.authorization.split(" ")[1];
    }

    if (!incomingToken) {
      return res.status(401).json({ message: "No Refresh Token" });
    }

    let decodedToken;
    try {
      decodedToken = valRefreshToken(incomingToken);

      if (!decodedToken) {
        return res.status(401).json({ message: "Invalid Refresh Token" });
      }
    } catch (error) {
      console.error(error);
      return res.status(401).json({ message: "Invalid Refresh Token" });
    }

    //Check it from Database
    const checkUser = await User.findOne(
      {
        "sessions.sessionId": decodedToken.sessionId,
      },
      { "sessions.$": 1, role: 1 }
    );

    if (!checkUser || checkUser.sessions.length === 0) {
      return res
        .status(401)
        .json({ message: "No session found. Please log-In Again" });
    }

    const dbSessionTokenExpiry = checkUser.sessions[0].expiresAt;

    if (dbSessionTokenExpiry < new Date()) {
      return res
        .status(401)
        .json({ message: "Session Expired. Please log-In Again" });
    }

    //Sending new access Token
    const payload = {
      userID: checkUser._id.toString(),
      userRole: checkUser.role,
    };

    const newAccessToken = genAccessToken(payload);

    res.cookie("accessToken", newAccessToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({ accessToken: newAccessToken });
  } catch (error) {
    res.status(500).json({ message: "Server Error" });
  }
};



export const registerUser = (req, res) => registerWithRole(req, res, "user");
export const registerAgent = (req, res) => registerWithRole(req, res, "agent");
