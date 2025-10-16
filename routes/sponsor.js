const express = require("express");
const router = express.Router();
const { isValidUser, isAdmin } = require("../middleware/auth");
const { getSponsors, getSponsor, addSponsor, updateSponsor, deleteSponsor } = require("../controllers/sponsor");
const Team = require("../models/team");
const Sponsor = require("../models/sponsor");

router.get("/", isValidUser, async (req, res) => {
  try {
    const team = req.query.team;
    const sponsors = await getSponsors(team);
    res.status(200).send(sponsors)
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.get("/:id", isValidUser, async (req, res) => {
  try {
    const id = req.params.id;
    const sponsor = await getSponsor(id);
    res.status(200).send(sponsor);
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
})

router.post("/", isAdmin, async (req, res) => {
  try {
    const sponsorName = req.body.sponsorName;
    const amount = req.body.amount;
    const duration = req.body.duration;
    const team = req.body.team;

    if (!sponsorName || !amount || !duration || !team) {
      return res.status(400).send({message: "All fields are required"})
    }

    const teamBudget = await Team.findById(team);
    if (teamBudget) {
      teamBudget.balance = (teamBudget.balance || 0) + Number(amount);
      await teamBudget.save();
    }

    res.status(200).send(await addSponsor(sponsorName, amount, duration, team));
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
})

router.put("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const sponsorName = req.body.sponsorName;
    const amount = req.body.amount;
    const duration = req.body.duration;
    const team = req.body.team;

    if (!sponsorName || !amount || !duration || !team) {
      return res.status(400).send({message: "All fields are required"});
    }

    const oldSponsor = await Sponsor.findById(id);
    const oldTeamId = oldSponsor.team.toString();
    const newTeamId = team;
    const oldAmount = Number(oldSponsor.amount);
    const newAmount = Number(amount);

    if (oldTeamId !== newTeamId) {
      const oldTeam = await Team.findById(oldTeamId);
      if (oldTeam) {
        oldTeam.balance = (oldTeam.balance || 0) - oldAmount;
        await oldTeam.save();
      }

      const newTeam = await Team.findById(newTeamId);
      if (newTeam) {
        newTeam.balance = (newTeam.balance || 0) + newAmount;
        await newTeam.save();
      }
    } else if (oldAmount !== newAmount) {
      const teamBudget = await Team.findById(newTeamId);
      if (teamBudget) {
        const diff = newAmount - oldAmount;
        teamBudget.balance = (teamBudget.balance || 0) + diff;
        await teamBudget.save();
      }
    }

    res.status(200).send(await updateSponsor(id, sponsorName, amount, duration, team));
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
});

router.delete("/:id", isAdmin, async (req, res) => {
  try {
    const id = req.params.id;
    const sponsor = await Sponsor.findById(id)

    const teamBudget = await Team.findById(sponsor.team);
    if (teamBudget) {
      teamBudget.balance = (teamBudget.balance || 0) - Number(sponsor.amount);
      await teamBudget.save();
    }

    await deleteSponsor(id);
    res.status(200).send({message: `Sponsor with the id of ${id} has been deleted`});
  } catch (error) {
    console.log(error);
    res.status(400).send({message: "Unknown error"});
  }
})

module.exports = router;