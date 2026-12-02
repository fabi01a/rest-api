'use strict';

const express = require('express');
const router = express.Router();
const Course = require('../models').Course;
const asyncHandler = require('../utils/asyncHandler');
const User = require('../models').User;
const authenticateUser = require('../middleware/authenticateUser').authenticateUser;


// GET all courses with their associated users
router.get('/courses', asyncHandler(async (req, res) => {
    const courses = await Course.findAll({
        include: {
            model: User,
            attributes: { exclude: ['password'] }
        }
    });
    res.status(200).json(courses);
}));

// GET a specific course with its associated user
router.get('/courses/:id', asyncHandler(async (req, res) => {
    const course = await Course.findByPk(req.params.id, {
        include: {
            model: User,
            attributes: { exclude: ['password'] }
        }
    });

    // Handle a request for a course that doesn't exist
    if (course) {
        res.status(200).json(course);
    } else {
        res.status(404).json({
            message: 'Course not found'
        });
    }
}));

// POST a new course and return its location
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
    })
);

// PUT updates to an existing course
router.put(
    '/courses/:id',
    authenticateUser, 
    asyncHandler(async (req, res) => {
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
    })
);

// DELETE an existing course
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
    })
);


module.exports = router;