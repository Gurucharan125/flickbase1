require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const mongoSanitize = require('express-mongo-sanitize');
const { xss } = require('express-xss-sanitizer');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const router = require('./routes');
const passport = require('passport');
const { jwtStrategy } = require('./middleware/passport');
const { handleError, convertToApiError } = require('./middleware/apiError');
const app = express();

// -----------------------------
// 1️⃣ Parse incoming requests
// -----------------------------
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cookieParser());

// -----------------------------
// 2️⃣ Sanitize against NoSQL injection
// -----------------------------
app.use((req, res, next) => {
    req.query = { ...req.query };
    next();
});
app.use(
    mongoSanitize({
        replaceWith: '_',
    })
);

// -----------------------------
// 3️⃣ Sanitize against XSS attacks
// -----------------------------
app.use(xss());

// -----------------------------
// Passport
// -----------------------------
app.use(passport.initialize());
passport.use('jwt', jwtStrategy);

// -----------------------------
// 4️⃣ Routes
// -----------------------------
app.use('/api', router);

// -----------------------------
// 5️⃣ Error handling
// -----------------------------
app.use(convertToApiError);
app.use((err, req, res, next) => {
    handleError(err, res);
});

// -----------------------------
// 6️⃣ Database Connection & Start server
// -----------------------------
const PORT = 3000;
const mongoUri = process.env.MONGO_URI;

mongoose.connect(mongoUri)
    .then(() => {
        console.log('Connected to MongoDB');

        const server = app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

        server.on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.error(`Port ${PORT} is already in use. Kill the existing process and try again.`);
                process.exit(1);
            } else {
                console.error(err);
            }
        });
    })
    .catch(err => console.error('Could not connect to MongoDB:', err));
