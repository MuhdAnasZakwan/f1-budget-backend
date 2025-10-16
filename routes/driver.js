const express = require("express");
const router = express.Router();
const { isAdmin } = require("../middleware/auth");
const {getDrivers, getDriver, addDriver, updateDriver, deleteDriver} = require("../controllers/driver");

router.get("/", async (req, res) => {
  try {
    const team = req.query.team;
    const drivers = await getDrivers(team);
    res.status(200).send(drivers);
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"})
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const driver = await getDriver(id);
    res.status(200).send(driver);
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"})
  }
});

router.post("/", isAdmin, async (req, res) => {
  try {
    const name = req.body.name;
    const nationality = req.body.nationality;
    const age = req.body.age;
    const team = req.body.team;
    const salary = req.body.salary;
    const driverImage = req.body.driverImage;

    if (!name || !nationality || !age || !team || !salary || !driverImage) {
      return res.status(400).send({ message: "All fields are required" })
    }

    res.status(200).send(await addDriver(name, nationality, age, team, salary, driverImage))
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"})
  }
});

router.put("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const name = req.body.name;
    const nationality = req.body.nationality;
    const age = req.body.age;
    const team = req.body.team;
    const salary = req.body.salary;
    const totalPoints = req.body.totalPoints;
    const driverImage = req.body.driverImage;

    if (!name || !nationality || !age || !team || !salary || !totalPoints || !driverImage) {
      return res.status(400).send({ message: "All fields are required" })
    }

    res.status(200).send(await updateDriver(id, name, nationality, age, team, salary, totalPoints, driverImage))
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"})
  }
});

router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    await deleteDriver(id);
    res.status(200).send({ message: `Driver with the id of ${id} has been deleted` })
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"})
  }
});

module.exports = router;