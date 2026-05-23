const Account = require("../models/Account");

const getMyAccounts = async (
   req,
   res
) => {

   try {

      const accounts = await Account.find({
         userId: req.user.id
      });

      res.status(200).json(accounts);

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

module.exports = {
   getMyAccounts
};