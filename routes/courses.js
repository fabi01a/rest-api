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

// GET return corresponding course including User obj associated with course and 200 status code
router.get('/courses/:id', asyncHandler(async (req,res) => {
    const course = await Course.findByPk(req.params.id, {
        include: {
            model: User,
            attributes: { exclude: ['password'] }
        }
    });
    // handle a request for a course that doesn't exist
    if (course) {
        res.status(200).json(course);
    } else {
        res.status(404).json({
            message: 'Course not found'
        });
    }
}));

module.exports = router;