const express = require("express");
const router = express.Router();
const { isAdmin } = require("../middleware/auth");
const { getTeams, getTeam, addTeam, updateTeam, deleteTeam } = require("../controllers/team");
const Driver = require("../models/driver");
const Sponsor = require("../models/sponsor");
const Expense = require("../models/expense");

router.get("/", async (req, res) => {
  try {
    const teams = await getTeams();

    const drivers = await Driver.find().populate("team");
    const teamWithPoints = teams.map((team) => {
      const teamDrivers = drivers.filter((driver) => driver.team && driver.team._id.toString() === team._id.toString());
      const totalPoints = teamDrivers.reduce((sum, driver) => sum + (driver.totalPoints || 0), 0);
      return {...team.toObject(), totalPoints};
    })

    res.status(200).send(teamWithPoints);
  } catch (error) {
    console.log(error)
    res.status(400).send({ message: "Unknown error" })
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const team = await getTeam(id);

    const drivers = await Driver.find({ team: id });
    const totalPoints = drivers.reduce((sum, driver) => sum + (driver.totalPoints || 0), 0);


    res.status(200).send({...team.toObject(), totalPoints});
  } catch (error) {
    console.log(error)
    res.status(400).send({ message: "Unknown error" })
  }
});

router.post("/", isAdmin, async (req, res) => {
  try {
    const name = req.body.name;
    const principal = req.body.principal;
    const country = req.body.country;
    const teamLogo = req.body.teamLogo;
    const teamCar = req.body.teamCar;

    if (!name || !principal || !country || !teamLogo || !teamCar) {
      return res.status(400).send({ message: "All fields are required" })
    }

    res.status(200).send(await addTeam(name, principal, country, teamLogo, teamCar))
  } catch (error) {
    console.log(error)
    res.status(400).send({ message: "Unknown error" })
  }
});

router.put("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const principal = req.body.principal;
    const country = req.body.country;
    const budgetCap = req.body.budgetCap;
    const balance = req.body.balance;
    const championships = req.body.championships;
    const teamLogo = req.body.teamLogo;
    const teamCar = req.body.teamCar;

    if (!name || !principal || !country || !balance || !championships || !teamLogo || !teamCar) {
      return res.status(400).send({ message: "All fields are required" })
    }

    res.status(200).send(await updateTeam(id, name, principal, country, budgetCap, balance, championships, teamLogo, teamCar))
  } catch (error) {
    console.log(error)
    res.status(400).send({ message: "Unknown error" })
  }
});

router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    await deleteTeam(id);
    await Driver.deleteMany({ team: id });
    await Sponsor.deleteMany({ team: id });
    await Expense.deleteMany({ team: id });

    res.status(200).send({ message: `Team with the id of ${id} has been deleted` })
  } catch (error) {
    console.log(error)
    res.status(400).send({ message: "Unknown error" })
  }
});

module.exports = router;