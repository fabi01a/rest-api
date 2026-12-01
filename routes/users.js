'use strict';

const express = require('express');

//construct a router instance
const router = express.Router();
const User = require('../models').User;
const asyncHandler = require('../utils/asyncHandler');
const bcrypt = require('bcryptjs');
const { authenticateUser } = require("../middleware/authenticateUser")

// send a GET request to return all props/values for Auth user
router.get(
    '/users',
    authenticateUser,
    asyncHandler(async (req, res) => {
    let users = await User.findAll();
    res.status(200).json(users);
}));

// send a POST request to create a new user and return 201 status code
router.post('/users', asyncHandler(async (req, res) => {
    try {
        const { password } = req.body;
        
        if (typeof password === "string" && password.trim()) {
            req.body.password = await bcrypt.hash(password, 10);
        }
        
        await User.create(req.body);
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