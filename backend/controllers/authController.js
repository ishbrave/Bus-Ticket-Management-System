const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'transitpro_secret_key_2025', { expiresIn: '7d' });
};

const register = async (req, res, next) => {
  try {
    const { username, fullName, phone, password, securityQuestion, securityAnswer } = req.body;

    const exists = await User.findOne({ username: username.toLowerCase().trim() });
    if (exists) {
      return res.status(400).json({ success: false, data: null, message: 'Username already exists' });
    }

    const user = await User.create({ username, fullName, phone, password, securityQuestion, securityAnswer });

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
        token,
      },
      message: 'Registration successful',
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ success: false, data: null, message: 'Invalid credentials' });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, data: null, message: 'Invalid credentials' });
    }

    const token = generateToken(user._id);

    res.cookie('token', token, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({
      success: true,
      data: {
        _id: user._id,
        username: user.username,
        fullName: user.fullName,
        phone: user.phone,
        role: user.role,
        token,
      },
      message: 'Login successful',
    });
  } catch (error) {
    next(error);
  }
};

const findSecurityQuestion = async (req, res, next) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ success: false, data: null, message: 'User not found' });
    }
    res.json({
      success: true,
      data: { securityQuestion: user.securityQuestion },
      message: 'Security question found',
    });
  } catch (error) {
    next(error);
  }
};

const resetPassword = async (req, res, next) => {
  try {
    const { username, securityAnswer, newPassword } = req.body;
    const user = await User.findOne({ username: username.toLowerCase().trim() });
    if (!user) {
      return res.status(404).json({ success: false, data: null, message: 'User not found' });
    }

    const isMatch = await user.matchSecurityAnswer(securityAnswer);
    if (!isMatch) {
      return res.status(400).json({ success: false, data: null, message: 'Incorrect security answer' });
    }

    user.password = newPassword;
    await user.save();

    res.json({ success: true, data: null, message: 'Password reset successful' });
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-password -securityAnswer');
    res.json({ success: true, data: user, message: 'User fetched' });
  } catch (error) {
    next(error);
  }
};

const logout = (req, res) => {
  res.cookie('token', '', { httpOnly: true, expires: new Date(0) });
  res.json({ success: true, data: null, message: 'Logged out' });
};

module.exports = { register, login, findSecurityQuestion, resetPassword, getMe, logout };
