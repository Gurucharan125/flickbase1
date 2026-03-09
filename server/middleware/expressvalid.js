const { check, validationResult } = require('express-validator');
const httpStatus = require('http-status').status;
const Category = require('../models/category');

const expressValid = [
    check('title').trim().notEmpty().withMessage('Title is required')
        .isLength({ min: 1, max: 100 }).withMessage('Title must be between 1 and 100 characters'),
    check('content').trim().notEmpty().withMessage('Content is required')
        .isLength({ min: 1, max: 1000 }).withMessage('Content must be between 1 and 1000 characters'),
    check('image').trim().notEmpty().withMessage('Image is required')
        .isURL().withMessage('Image must be a URL'),
    check('excerpt').trim().notEmpty().withMessage('Excerpt is required')
        .isLength({ min: 1, max: 200 }).withMessage('Excerpt must be between 1 and 200 characters'),
    check('score').trim().notEmpty().withMessage('Score is required')
        .isNumeric().withMessage('Score must be a number')
        .isLength({ min: 0, max: 10 }).withMessage('Score must be between 0 and 10'),
    check('director').trim().notEmpty().withMessage('Director is required')
        .isLength({ min: 1, max: 100 }).withMessage('Director must be between 1 and 100 characters'),
    check('actors').trim().notEmpty().withMessage('Actors is required')
        .isArray().withMessage('Actors must be an array')
        .isLength({ min: 3 }).withMessage('Actors must be at least 3'),
    check('category').trim().notEmpty().withMessage('Category is required')
        .isLength({ min: 1, max: 100 }).withMessage('Category must be between 1 and 100 characters')
        .custom(async (value) => {
            const category = await Category.findOne({ name: value.toLowerCase() });
            if (!category) {
                throw new Error('Category does not exist');
            }
            return true;
        }),
    (req, res, next) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(httpStatus.BAD_REQUEST)
                .json({
                    errors: errors.array()
                });
        }
        next();
    }
]

module.exports = expressValid;