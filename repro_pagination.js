require('dotenv').config();
const mongoose = require('mongoose');
const Article = require('./server/models/article');
const { findArticlesWithPagination } = require('./server/services/articles.service');

const testPagination = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log('--- Testing Page 1 ---');
        const res1 = await findArticlesWithPagination({ page: 1, limit: 1 });
        console.log('Page 1 totalDocs:', res1.totalDocs);
        console.log('Page 1 docs count:', res1.docs.length);
        if (res1.docs.length > 0) {
            console.log('Page 1 first doc ID:', res1.docs[0]._id);
        }

        console.log('\n--- Testing Page 2 ---');
        const res2 = await findArticlesWithPagination({ page: 2, limit: 1 });
        console.log('Page 2 docs count:', res2.docs.length);
        if (res2.docs.length > 0) {
            console.log('Page 2 first doc ID:', res2.docs[0]._id);
        }

        if (res1.docs.length > 0 && res2.docs.length > 0) {
            if (res1.docs[0]._id.toString() === res2.docs[0]._id.toString()) {
                console.log('\nFAILURE: Page 1 and Page 2 returned the same document!');
            } else {
                console.log('\nSUCCESS: Page 1 and Page 2 returned different documents.');
            }
        }

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

testPagination();
