require('dotenv').config();
const mongoose = require('mongoose');
const Article = require('./server/models/article');

const checkDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        const count = await Article.countDocuments({ status: 'published' });
        console.log('Total published articles:', count);

        const articles = await Article.find({ status: 'published' }).limit(5).select('title status');
        console.log('Sample articles:', JSON.stringify(articles, null, 2));

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

checkDB();
