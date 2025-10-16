const Team = require("../models/team");

const getTeams = async () => {
  const teams = await Team.find();
  return teams;
};

const getTeam = async (id) => {
  const team = await Team.findById(id);
  return team;
};

const addTeam = async (name, principal, country, teamLogo, teamCar) => {
  const newTeam = new Team({
    name, principal, country, budgetCap: 135000000, balance: 135000000, championships: 0, teamLogo, teamCar
  });
  await newTeam.save();
  return newTeam;
};

const updateTeam = async (id, name, principal, country, budgetCap, balance, championships, teamLogo, teamCar) => {
  const updatedTeam = await Team.findByIdAndUpdate(
    id,
    {
      name, principal, country, budgetCap, balance, championships, teamLogo, teamCar
    },
    {
      new: true
    }
  );
  return updatedTeam;
};

const deleteTeam = async (id) => {
  return await Team.findByIdAndDelete(id);
};

module.exports = {
  getTeams, getTeam, addTeam, updateTeam, deleteTeam
};