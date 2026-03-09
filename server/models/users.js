const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const SALT_WORK_FACTOR = 10;
const jwt = require('jsonwebtoken');
const validator = require('validator');
require('dotenv').config();
const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error('Invalid email address');
            }
        }
    },
    password: {
        type: String,
        required: true,
        trim: true,
        minlength: 6
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    firstname: {
        type: String,
        trim: true
    },
    lastname: {
        type: String,
        trim: true
    },
    age: {
        type: Number,
        min: 0
    },
    date: {
        type: Date,
        default: Date.now
    },
    verified: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

userSchema.pre('save', async function () {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, SALT_WORK_FACTOR);
    }
});

userSchema.statics.isEmailTaken = async function (email) {
    const user = await this.findOne({ email });
    return !!user;
}

userSchema.methods.generateToken = async function () {
    let user = this;
    const userObj = { sub: user._id.toHexString(), email: user.email }
    const token = jwt.sign(userObj, process.env.JWT_SECRET, { expiresIn: '1d' });
    return token;
}

userSchema.methods.generateVerificationToken = async function () {
    let user = this;
    const userObj = { sub: user._id.toHexString(), email: user.email }
    const token = jwt.sign(userObj, process.env.JWT_SECRET, { expiresIn: '1d' });
    return token;
}


userSchema.methods.comparePassword = async function (password) {
    const user = this;
    return await bcrypt.compare(password, user.password);
}
const user = mongoose.model('User', userSchema);

module.exports = user;
