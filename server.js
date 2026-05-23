require("dotenv").config();

const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

const helmet = require("helmet");

const morgan = require("morgan");

const limiter = require(
   "./middleware/rateLimiter"
);

const errorHandler = require(
   "./middleware/errorHandler"
);

const authRoutes = require(
   "./routes/authRoutes"
);

const accountRoutes = require(
   "./routes/accountRoutes"
);

const transactionRoutes = require(
   "./routes/transactionRoutes"
);

const {
   swaggerUi,
   specs
} = require("./config/swagger");

const app = express();

app.use(cors());

app.use(express.json());

app.use(helmet());

app.use(morgan("dev"));

app.use(limiter);

app.use(
   "/api/docs",
   swaggerUi.serve,
   swaggerUi.setup(specs)
);

app.use(
   "/api/auth",
   authRoutes
);

app.use(
   "/api/accounts",
   accountRoutes
);

app.use(
   "/api/transactions",
   transactionRoutes
);

mongoose.connect(
   process.env.MONGO_URI
)

.then(() =>
   console.log("MongoDB Connected")
)

.catch((err) =>
   console.log(err)
);

app.get("/", (req, res) => {

   res.send("Banking API Running");

});

app.use(errorHandler);

const PORT =
   process.env.PORT || 5000;

app.listen(PORT, () => {

   console.log(
      `Server running on port ${PORT}`
   );

});