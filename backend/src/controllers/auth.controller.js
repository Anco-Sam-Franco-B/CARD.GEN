import jwt from "jsonwebtoken";
import pool from "../config/db.js";
import { generateAccessToken } from "../utils/jwt.js";

export const refreshToken = async (req, res) => {
  const token = req.cookies.refreshToken;

  if (!token) {
    return res.status(401).json({
      message: "Refresh token missing",
    });
  }

  const dbToken = await pool.query(
    "SELECT * FROM refresh_tokens WHERE token=$1",
    [token]
  );

  if (dbToken.rows.length === 0) {
    return res.status(403).json({
      message: "Invalid refresh token",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_REFRESH_SECRET
    );

    const accessToken = generateAccessToken({
      id: decoded.id,
    });

    res.json({
      accessToken,
    });
  } catch (error) {
    return res.status(403).json({
      message: "Expired refresh token",
    });
  }
};

export const logout = async (req, res) => {
  const token = req.cookies.refreshToken;

  await pool.query(
    "DELETE FROM refresh_tokens WHERE token=$1",
    [token]
  );

  res.clearCookie("refreshToken");

  res.json({
    message: "Logged out successfully",
  });
};