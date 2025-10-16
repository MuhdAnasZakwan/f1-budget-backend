const express = require("express");
const router = express.Router();
const { isValidUser, isAdmin } = require("../middleware/auth");
const { getExpenses, getExpense, addExpense, updateExpense, deleteExpense } = require("../controllers/expense");
const Team = require("../models/team");
const Expense = require("../models/expense");

router.get("/", isValidUser, async (req, res) => {
  try {
    const team = req.query.team;
    const expenses = await getExpenses(team);
    res.status(200).send(expenses)
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.get("/:id", isValidUser, async (req, res) => {
  try {
    const id = req.params.id;
    const expense = await getExpense(id);
    res.status(200).send(expense);
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.post("/", isAdmin, async (req, res) => {
  try {
    const team = req.body.team;
    const type = req.body.type;
    const description = req.body.description;
    const amount = req.body.amount;

    if (!team || !type || !amount) {
      return res.status(400).send({message: "All fields are required"})
    }

    const teamBudget = await Team.findById(team);
    if (teamBudget) {
      teamBudget.balance = (teamBudget.balance || 0) - Number(amount);
      await teamBudget.save();
    }

    res.status(200).send(await addExpense(team, type, description, amount));
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.put("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const team = req.body.team;
    const type = req.body.type;
    const description = req.body.description;
    const amount = req.body.amount;

    if (!team || !type || !amount) {
      return res.status(400).send({message: "All fields are required"})
    }

    const oldExpense = await Expense.findById(id);
    const oldTeamId = oldExpense.team.toString();
    const newTeamId = team;
    const oldAmount = Number(oldExpense.amount);
    const newAmount = Number(amount);

    if (oldTeamId !== newTeamId) {
      const oldTeam = await Team.findById(oldTeamId);
      if (oldTeam) {
        oldTeam.balance = (oldTeam.balance || 0) + oldAmount;
        await oldTeam.save();
      }

      const newTeam = await Team.findById(newTeamId);
      if (newTeam) {
        newTeam.balance = (newTeam.balance || 0) - newAmount;
        await newTeam.save();
      }
    } else if (oldAmount !== newAmount) {
      const teamBudget = await Team.findById(newTeamId);
      if (teamBudget) {
        const diff = newAmount - oldAmount;
        teamBudget.balance = (teamBudget.balance || 0) - diff;
        await teamBudget.save();
      }
    }

    res.status(200).send(await updateExpense(id, team, type, description, amount));
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const expense = await Expense.findById(id)

    const teamBudget = await Team.findById(expense.team);
    if (teamBudget) {
      teamBudget.balance = (teamBudget.balance || 0) + Number(expense.amount);
      await teamBudget.save();
    }

    await deleteExpense(id);
    res.status(200).send({message: `Expense with the id of ${id} has been deleted`});
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

module.exports = router;