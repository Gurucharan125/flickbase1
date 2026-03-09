const mongoose = require('mongoose');
const schema = mongoose.Schema;
const aggregatePaginate = require('mongoose-aggregate-paginate-v2');
const articleSchema = new schema({
    title: {
        type: String,
        maxlength: 100,
        required: [true, 'title is required']
    },
    content: {
        type: String,
        maxlength: 5000,
        required: [true, 'content is required']
    },
    image: {
        type: String,
        required: [true, 'image is required']
    },
    excerpt: {
        type: String,
        maxlength: 2000,
        required: [true, 'excerpt is required']
    },
    score: {
        type: Number,
        min: 0,
        max: 100,
        required: [true, 'score is required']
    },
    director: {
        type: String,
        required: [true, 'director is required']
    },
    actors: {
        type: [String],
        required: true,
        validate: {
            validator: function (v) {
                return v.length >= 3;
            },
            message: 'At least three actors are required'
        }
    },
    status: {
        type: String,
        enum: ['draft', 'published'],
        default: 'draft'
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Category',
        required: [true, 'category is required']
    },
    date: {
        type: Date,
        default: Date.now
    }

});

articleSchema.plugin(aggregatePaginate);

module.exports = mongoose.model('Article', articleSchema);