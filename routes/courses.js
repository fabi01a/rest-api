'use strict';

const express = require('express');
const router = express.Router();
const Course = require('../models').Course;
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models').User;

// GET return all courses including the User obj with a 200 status code
router.get('/courses', asyncHandler(async (req, res) => {
    let courses = await Course.findAll({
        include: {
            model: User,
            attributes: { exclude: ['password'] }
        }
    });
    res.status(200).json(courses);
}));
module.exports = router;