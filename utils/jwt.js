import jwt from "jsonwebtoken";
const accessTokenSecret = process.env.ACCESS_TOKEN_SECRET;
const refreshTokenSecret = process.env.REFRESH_TOKEN_SECRET;
const accessTokenExpiry = process.env.ACCESS_TOKEN_EXPIRY;
const refreshTokenExpiry = process.env.REFRESH_TOKEN_EXPIRY;

export const genAccessToken = (data) => {
  return jwt.sign(data, accessTokenSecret, { expiresIn: accessTokenExpiry });
};

export const genRefreshToken = (data) => {
  return jwt.sign(data, refreshTokenSecret, { expiresIn: refreshTokenExpiry });
};

export const valAccessToken = (data) => {
  return jwt.verify(data, accessTokenSecret);
};

export const valRefreshToken = (data) => {
  return jwt.verify(data, refreshTokenSecret);
};