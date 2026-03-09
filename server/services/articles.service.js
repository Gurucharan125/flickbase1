const mongoose = require('mongoose');
const Category = require('../models/category');
const Article = require('../models/article');
const httpStatus = require('http-status').status;
const { ApiError } = require('../middleware/apiError');



const addCategory = async (category) => {
    try {
        const newCategory = new Category(category);
        await newCategory.save();
        return newCategory;
    } catch (err) {
        throw err;
    }
}

const findAllCategories = async () => {
    try {
        const categories = await Category.find({});
        return categories;
    } catch (err) {
        throw err;
    }
}

const addArticle = async (body) => {
    try {
        let category;
        if (mongoose.Types.ObjectId.isValid(body.category)) {
            category = await Category.findById(body.category);
        } else {
            category = await Category.findOne({ name: body.category.toLowerCase() });
        }

        if (!category) {
            throw new ApiError(httpStatus.BAD_REQUEST, 'Category not found');
        }

        const article = new Article({
            ...body,
            image: body.image || 'https://via.placeholder.com/150',
            category: category._id,
            score: parseInt(body.score)
        });
        await article.save();
        return article.populate('category');
    } catch (err) {
        throw err;
    }
}
const findArticleById = async (_id, user) => {
    try {
        if (user.role === 'user') {
            throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to access this resource');
        }
        const article = await Article.findById(_id).populate('category');
        if (!article) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Article not found');
        }
        return article;
    } catch (err) {
        throw err;
    }
}

const updateArticleById = async (_id, body) => {
    try {
        if (body.category) {
            let category;
            if (mongoose.Types.ObjectId.isValid(body.category)) {
                category = await Category.findById(body.category);
            } else {
                category = await Category.findOne({ name: body.category.toLowerCase() });
            }

            if (!category) {
                throw new ApiError(httpStatus.BAD_REQUEST, 'Category not found');
            }
            body.category = category._id;
        }

        const article = await Article.findByIdAndUpdate(_id, body, { new: true }).populate('category');
        if (!article) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Article not found');
        }
        return article;
    } catch (err) {
        throw err;
    }
}

const deleteArticleById = async (_id) => {
    try {
        const article = await Article.findByIdAndDelete(_id);
        if (!article) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Article not found');
        }
        return article;
    } catch (err) {
        throw err;
    }
}

const findUserArticleById = async (_id) => {
    try {
        const article = await Article.findById(_id).populate('category');
        if (!article) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Article not found');
        }
        if (article.status === 'draft') {
            throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to access this resource');
        }
        return article;
    } catch (err) {
        throw err;
    }
}

const findAllArticles = async (query = {}) => {
    const sortby = query.sortby || '_id';
    const order = query.order || 'desc';
    const limit = query.limit || 3;
    const skip = query.skip || 3;
    try {
        const articles = await Article
            .find({ status: 'published' })
            .populate('category')
            .sort({ [sortby]: order })
            .limit(limit)
            .skip(skip);
        return articles;
    } catch (err) {
        throw err;
    }
}

const findArticlesWithPagination = async (query = {}) => {
    try {
        let aggQueryArray = [];

        if (query.keyword && query.keyword !== '') {
            const re = new RegExp(`${query.keyword}`, 'gi');
            aggQueryArray.push(
                { $match: { title: { $regex: re } } }
            )
        }

        aggQueryArray.push(
            {
                $lookup: {
                    from: "categories",
                    localField: "category",
                    foreignField: "_id",
                    as: "category"
                }
            },
            { $unwind: "$category" }
        )

        const limit = query.limit ? parseInt(query.limit) : 2;
        const options = {
            page: query.page ? parseInt(query.page) : 1,
            limit,
            sort: { _id: -1 }
        };

        const aggregate = Article.aggregate([
            { $match: { status: 'published' } },
            ...aggQueryArray
        ]);

        const articles = await Article.aggregatePaginate(aggregate, options);
        return articles;

    } catch (err) {
        throw err;
    }
};

const findAdminArticleById = async (_id, user) => {
    try {
        const article = await Article.findById(_id).populate('category');
        if (!article) {
            throw new ApiError(httpStatus.NOT_FOUND, 'Article not found');
        }
        if (article.status === 'draft') {
            throw new ApiError(httpStatus.FORBIDDEN, 'You are not authorized to access this resource');
        }
        return article;
    } catch (err) {
        throw err;
    }
}
module.exports = {
    addCategory,
    findAllCategories,
    addArticle,
    findArticleById,
    updateArticleById,
    deleteArticleById,
    findUserArticleById,
    findAllArticles,
    findArticlesWithPagination,
    findAdminArticleById
};