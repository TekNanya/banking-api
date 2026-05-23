const transferMoney = require(
   "../services/transferService"
);

const Account = require(
   "../models/Account"
);

const Transaction = require(
   "../models/Transaction"
);

const transfer = async (req, res) => {

   try {

      const {

         fromAccountNumber,

         toAccountNumber,

         amount

      } = req.body;

      const transaction =
         await transferMoney(

            req.user.id,

            fromAccountNumber,

            toAccountNumber,

            Number(amount)

         );

      res.status(200).json({

         message:
            "Transfer successful",

         transaction

      });

   } catch (error) {

      res.status(400).json({
         message: error.message
      });

   }

};

const getMyTransactions =
async (req, res) => {

   try {

      const accounts =
         await Account.find({

            userId: req.user.id

         });

      const accountIds =
         accounts.map(acc => acc._id);

      const transactions =
         await Transaction.find({

            $or: [

               {
                  fromAccount:
                     { $in: accountIds }
               },

               {
                  toAccount:
                     { $in: accountIds }
               }

            ]

         })

         .populate(
            "fromAccount",
            "accountNumber"
         )

         .populate(
            "toAccount",
            "accountNumber"
         )

         .sort({ createdAt: -1 });

      res.status(200).json(
         transactions
      );

   } catch (error) {

      res.status(500).json({
         message: error.message
      });

   }

};

module.exports = {

   transfer,

   getMyTransactions

};