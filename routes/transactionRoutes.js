const express = require("express");

const router = express.Router();

const authMiddleware = require(
   "../middleware/authMiddleware"
);

const {

   transfer,
   getMyTransactions

} = require(
   "../controllers/transactionController"
);

const {

   transferValidation,
   validate

} = require(
   "../middleware/validators"
);

router.post(

   "/transfer",

   authMiddleware,

   transferValidation,

   validate,

   transfer

);

router.get(

   "/me",

   authMiddleware,

   getMyTransactions

);

module.exports = router;