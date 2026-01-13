import asyncHandler from 'express-async-handler';
import User from '../models/User.js';
import jwt from 'jsonwebtoken';

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'your-secret-key-change-in-production', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user
// @route   POST /api/users/register
// @access  Public
export const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, phone } = req.body;

  // Validation
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Please provide name, email, and password');
  }

  // Check if user exists
  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error('User already exists');
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    phone: phone || '',
  });

  if (user) {
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      token: generateToken(user._id),
    });
  } else {
    res.status(400);
    throw new Error('Invalid user data');
  }
});

// @desc    Authenticate a user
// @route   POST /api/users/login
// @access  Public
export const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  // Validation
  if (!email || !password) {
    res.status(400);
    throw new Error('Please provide email and password');
  }

  // Check for user
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      addresses: user.addresses,
      token: generateToken(user._id),
    });
  } else {
    res.status(401);
    throw new Error('Invalid email or password');
  }
});

// @desc    Get user profile
// @route   GET /api/users/profile
// @access  Private
export const getUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
      addresses: user.addresses,
      preferences: user.preferences || {
        notifications: {
          email: true,
          sms: false,
          orderUpdates: true,
          promotions: true,
          newsletters: true,
        },
        privacy: {
          profileVisibility: 'private',
          showEmail: false,
          showPhone: false,
          dataSharing: false,
        },
      },
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Update user profile
// @route   PUT /api/users/profile
// @access  Private
export const updateUserProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.phone = req.body.phone || user.phone;

    // Handle password change - requires currentPassword for verification
    if (req.body.password) {
      // If currentPassword is provided, verify it first
      if (req.body.currentPassword) {
        const isMatch = await user.matchPassword(req.body.currentPassword);
        if (!isMatch) {
          res.status(401);
          throw new Error('Current password is incorrect');
        }
      }
      user.password = req.body.password;
    }

    // Handle preferences update
    if (req.body.preferences) {
      if (req.body.preferences.notifications) {
        user.preferences = user.preferences || {};
        user.preferences.notifications = {
          ...user.preferences.notifications,
          ...req.body.preferences.notifications,
        };
      }
      if (req.body.preferences.privacy) {
        user.preferences = user.preferences || {};
        user.preferences.privacy = {
          ...user.preferences.privacy,
          ...req.body.preferences.privacy,
        };
      }
    }

    const updatedUser = await user.save();

    res.json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      phone: updatedUser.phone,
      role: updatedUser.role,
      preferences: updatedUser.preferences,
      token: generateToken(updatedUser._id),
    });
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Add address
// @route   POST /api/users/addresses
// @access  Private
export const addAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const { name, phone, address, city, state, pincode, isDefault } = req.body;

  // Validation
  if (!name || !phone || !address || !city || !state || !pincode) {
    res.status(400);
    throw new Error('Please provide all required address fields');
  }

  // If this is set as default, unset other defaults
  if (isDefault) {
    user.addresses.forEach((addr) => {
      addr.isDefault = false;
    });
  }

  const newAddress = {
    name,
    phone,
    address,
    city,
    state,
    pincode,
    isDefault: isDefault || false,
  };

  user.addresses.push(newAddress);
  await user.save();

  res.status(201).json(user.addresses);
});

// @desc    Update address
// @route   PUT /api/users/addresses/:addressId
// @access  Private
export const updateAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    const address = user.addresses.id(req.params.addressId);
    if (address) {
      const { name, phone, address: addr, city, state, pincode, isDefault } = req.body;

      if (name) address.name = name;
      if (phone) address.phone = phone;
      if (addr) address.address = addr;
      if (city) address.city = city;
      if (state) address.state = state;
      if (pincode) address.pincode = pincode;

      // If this is set as default, unset other defaults
      if (isDefault) {
        user.addresses.forEach((a) => {
          a.isDefault = false;
        });
        address.isDefault = true;
      }

      await user.save();
      res.json(user.addresses);
    } else {
      res.status(404);
      throw new Error('Address not found');
    }
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

// @desc    Delete address
// @route   DELETE /api/users/addresses/:addressId
// @access  Private
export const deleteAddress = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.addresses.id(req.params.addressId).deleteOne();
    await user.save();
    res.json(user.addresses);
  } else {
    res.status(404);
    throw new Error('User not found');
  }
});

