'use strict';

const express = require('express');

//construct a router instance
const router = express.Router();
const User = require('../models').User;


//handler function to wrap each route
function asyncHandler(cb) {
    return async (req, res, next) => {
        try {
            await cb(req, res, next);
        } catch (error) {
        // Forward error to the global error handler
            next(error);
        }
    };
}

// send a GET request to return all props/values for Auth user
router.get('/users', asyncHandler(async (req, res) => {
    let users = await User.findAll();
    res.status(200).json(users);
}));


module.exports = router;