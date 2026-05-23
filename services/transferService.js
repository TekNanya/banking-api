const mongoose = require("mongoose");

const { v4: uuidv4 } = require("uuid");

const Account = require("../models/Account");

const Transaction = require(
   "../models/Transaction"
);

const transferMoney = async (

   userId,

   fromAccountNumber,

   toAccountNumber,

   amount

) => {

   const session =
      await mongoose.startSession();

   session.startTransaction();

   try {

      const sender =
         await Account.findOne({

            accountNumber:
               fromAccountNumber,

            userId

         }).session(session);

      if (!sender) {

         throw new Error(
            "Unauthorized sender account"
         );

      }

      const receiver =
         await Account.findOne({

            accountNumber:
               toAccountNumber

         }).session(session);

      if (!receiver) {

         throw new Error(
            "Receiver not found"
         );

      }

      if (sender.balance < amount) {

         throw new Error(
            "Insufficient balance"
         );

      }

      sender.balance -= amount;

      receiver.balance += amount;

      await sender.save({ session });

      await receiver.save({ session });

      const transaction =
         await Transaction.create([{

            fromAccount: sender._id,

            toAccount: receiver._id,

            amount,

            reference: uuidv4(),

            status: "success"

         }], { session });

      await session.commitTransaction();

      session.endSession();

      return transaction;

   } catch (error) {

      await session.abortTransaction();

      session.endSession();

      throw error;

   }

};

module.exports = transferMoney;