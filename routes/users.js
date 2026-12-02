'use strict';

const express = require('express');

//construct a router instance
const router = express.Router();
const User = require('../models').User;
const asyncHandler = require('../utils/asyncHandler');
const bcrypt = require('bcryptjs');
const authenticateUser = require("../middleware/authenticateUser").authenticateUser;

// GET the authenticated user's account information
router.get(
    '/users',
    authenticateUser,
    asyncHandler(async (req, res) => {
        // extract properties from authenticated user
        const { id, firstName, lastName, emailAddress } = req.currentUser;
        
        res.status(200).json({
            id,
            firstName,
            lastName,
            emailAddress
        });
    })
);

// POST a new user with a securely hashed password
router.post('/users', asyncHandler(async (req, res) => {
    try {
        const user = User.build(req.body);
        
        // validate the user before hashing the password
        await user.validate();
        
        // hash the password before saving the user
        user.password = await bcrypt.hash(user.password, 10);

        await user.save();
        res.status(201).location('/').end();

    } catch (error) {
        console.log('ERROR: ', error.name);

        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
            const errors = error.errors.map(err => err.message);
            res.status(400).json({ errors });   
        } else {
            throw error;
        }
    }
}));


module.exports = router;