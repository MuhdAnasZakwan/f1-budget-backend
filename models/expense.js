const { Schema, model } = require("mongoose");

const expenseSchema = new Schema({
  team: {type: Schema.Types.ObjectId, ref: "Team", required: true},
  type: {type: String, required: true},
  description: {type: String},
  amount: {type: Number, required: true}
})

const Expense = model("Expense", expenseSchema);
module.exports = Expense;