const express = require('express');
const articleController = require('../controller/articles.controller')
const router = express.Router();
const auth = require('../middleware/auth');

router.route('/categories')
    .post(auth('createAny', 'categories'), articleController.createCategory)
    .get(auth('readAny', 'categories'), articleController.getAllCategories)

router.route('/users/:id')
    .get(articleController.getUserArticleById)
router.route('/all')
    .get(articleController.getAllArticles)
router.route('/:id')
    .get(auth('readAny', 'articles'), articleController.getArticleById)
    .patch(auth('updateAny', 'articles'), articleController.updateArticleById)
    .delete(auth('deleteAny', 'articles'), articleController.deleteArticleById)

router.route('/admin/pagination')
    .get(auth('readAny', 'articles'), articleController.getArticlesWithPagination)

router.route('/')
    .post(auth('createAny', 'articles'), articleController.createArticle)

router.route('/admin/:id')
    .get(auth('readAny', 'articles'), articleController.getArticleById)
    .patch(auth('updateAny', 'articles'), articleController.updateArticleById)
    .delete(auth('deleteAny', 'articles'), articleController.deleteArticleById)

module.exports = router;