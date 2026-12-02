'use strict';

const express = require('express');
const router = express.Router();
const Course = require('../models').Course;
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models').User;
const authenticateUser = require("../middleware/authenticateUser").authenticateUser;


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

// POST create a new course and return 201 status code
router.post(
    '/courses',
    authenticateUser, 
    asyncHandler(async (req, res) => {
    try {
        const course = await Course.create(req.body);
        res.status(201).location(`/api/courses/${course.id}`).end();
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

// PUT update corresponding course with a 204 status code and no content
router.put(
    '/courses/:id',
    authenticateUser, 
    asyncHandler(async (req,res) => {
    try {
        const course = await Course.findByPk(req.params.id);

        if (course) {
            await course.update(req.body);
            res.status(204).end();
        } else {
            res.status(404).json({
                message: 'Course not found'
            });
        }

    } catch (error) {
        if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
            const errors = error.errors.map(err => err.message);
            res.status(400).json({ errors });
        } else {
            throw error;
        }
    }
}));

// DELETE the corresponding route and return a 204 status code and no content
router.delete(
    '/courses/:id',
    authenticateUser, 
    asyncHandler(async (req, res) => {
    const course = await Course.findByPk(req.params.id);

    if (course) {
        await course.destroy();
        res.status(204).end();
    } else {
        res.status(404).json({
            message: 'Course not found'
        });
    }
}));

module.exports = router;