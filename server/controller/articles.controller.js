const { articleService } = require('../services');
const httpStatus = require('http-status').status;

const articleController = {
    async createArticle(req, res, next) {
        try {
            const article = await articleService.addArticle(req.body);
            res.status(httpStatus.CREATED)
                .json({ message: 'Article created successfully', article });
        } catch (err) {
            next(err);
        }
    },
    async createCategory(req, res, next) {
        try {
            const category = await articleService.addCategory(req.body);
            res.status(httpStatus.CREATED)
                .json({ message: 'Category created successfully', category });
        } catch (err) {
            next(err);
        }
    },
    async getAllCategories(req, res, next) {
        try {
            const categories = await articleService.findAllCategories();
            res.status(httpStatus.OK)
                .json({ message: 'Categories fetched successfully', categories });
        } catch (err) {
            next(err);
        }
    },
    async getArticleById(req, res, next) {
        try {
            const { id } = req.params;
            const article = await articleService.findArticleById(id, req.user);
            res.status(httpStatus.OK)
                .json({ message: 'Article fetched successfully', article });
        } catch (err) {
            next(err);
        }
    },
    async updateArticleById(req, res, next) {
        try {
            const { id } = req.params;
            const article = await articleService.updateArticleById(id, req.body);
            res.status(httpStatus.OK)
                .json({ message: 'Article updated successfully', article });
        } catch (err) {
            next(err);
        }
    },
    async deleteArticleById(req, res, next) {
        try {
            const { id } = req.params;
            const article = await articleService.deleteArticleById(id);
            res.status(httpStatus.OK)
                .json({ message: 'Article deleted successfully', article });
        } catch (err) {
            next(err);
        }
    },
    async getUserArticleById(req, res, next) {
        try {
            const { id } = req.params;
            const article = await articleService.findUserArticleById(id);
            res.status(httpStatus.OK)
                .json({ message: 'Article fetched successfully', article });
        } catch (err) {
            next(err);
        }
    },
    async getAllArticles(req, res, next) {
        try {
            const articles = await articleService.findAllArticles(req.query);
            res.status(httpStatus.OK)
                .json({ message: 'Articles fetched successfully', articles });
        } catch (err) {
            next(err);
        }
    },
    async getArticlesWithPagination(req, res, next) {
        try {
            const articles = await articleService.findArticlesWithPagination({ ...req.query, ...req.body });
            res.status(httpStatus.OK)
                .json({ message: 'Articles fetched successfully', articles });
        } catch (err) {
            next(err);
        }
    }
}

module.exports = articleController;