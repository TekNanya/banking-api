const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({

   fromAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true
   },

   toAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
      required: true
   },

   amount: {
      type: Number,
      required: true
   },

   reference: {
      type: String,
      unique: true
   },

   type: {
      type: String,
      default: "transfer"
   },

   status: {
      type: String,
      default: "success"
   }

}, { timestamps: true });

module.exports = mongoose.model(
   "Transaction",
   transactionSchema
);