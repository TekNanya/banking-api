const express = require("express");

const router = express.Router();

const authMiddleware = require(
   "../middleware/authMiddleware"
);

const {

   getMyAccounts

} = require(
   "../controllers/accountController"
);

router.get(

   "/me",

   authMiddleware,

   getMyAccounts

);

module.exports = router;