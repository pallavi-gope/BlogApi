const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const path = require("path");
dotenv.config();
const mongodbConnection = require('./init/mongodb');
const { authRoute, categoryRoute, fielRoute, postRoute } = require('./routes');
const { errorHandler } = require('./middlewares');
const notFound = require('./controllers/NotFoundController');

//init app
const app = express();

//connect database
mongodbConnection();

// app.use(cors({origin: ['http://localhost:5173/']}));
app.use(cors({origin: "*"}));
app.use(express.json({limit:"500mb"}));
app.use(bodyParser.urlencoded({limit: "500mb", extended: true}));
app.use(morgan("dev"));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/v1/auth", authRoute);
app.use("/api/v1/category", categoryRoute);
app.use("/api/v1/file", fielRoute);
app.use("/api/v1/post", postRoute);

//not found route: will execute if the route not found
app.use(notFound); 

//error handling middleware
app.use(errorHandler);

module.exports = app;