const express = require("express");
const morgan = require("morgan");

const app = express();

// Middleware stepup
if (process.env.NODE_ENV === "development") {
    app.use(morgan('dev'))
}

app.use(express.json({ limit: '100kb' }));
app.use(express.static(`${__dirname}/public`));

app.use((req, res, next) => {
    console.log(`Hello from the middleware`)
    req.requestTime = new Date().toISOString();
    next();
})

module.exports = app;
