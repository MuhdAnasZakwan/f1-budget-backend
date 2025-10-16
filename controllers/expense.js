const Expense = require("../models/expense");

const getExpenses = async (team) => {
  let filter = {};
  if (team) {
    filter.team = team;
  }

  const expenses = await Expense.find(filter).populate("team");
  return expenses;
}

const getExpense = async (id) => {
  const expense = await Expense.findById(id);
  return expense;
}

const addExpense = async (team, type, description, amount) => {
  const newExpense = new Expense({
    team, type, description, amount
  });
  await newExpense.save();
  return newExpense;
}

const updateExpense = async (id, team, type, description, amount) => {
  const updatedExpense = await Expense.findByIdAndUpdate(
    id,
    {
      team, type, description, amount
    },
    {
      new: true
    }
  );
  return updatedExpense;
}

const deleteExpense = async (id) => {
  return await Expense.findByIdAndDelete(id);
}

module.exports = {getExpenses, getExpense, addExpense, updateExpense, deleteExpense};