const Driver = require("../models/driver");

const getDrivers = async (team) => {
  let filter = {};
  if (team) {
    filter.team = team;
  }

  const drivers = await Driver.find(filter).populate("team").sort({totalPoints: -1});
  return drivers;
};

const getDriver = async (id) => {
  const driver = await Driver.findById(id).populate("team");
  return driver;
}

const addDriver = async (name, nationality, age, team, salary, driverImage) => {
  const newDriver = new Driver({
    name, nationality, age, team, salary, totalPoints: 0, driverImage
  });
  await newDriver.save();
  return newDriver;
}

const updateDriver = async (id, name, nationality, age, team, salary, totalPoints, driverImage) => {
  const updatedDriver = await Driver.findByIdAndUpdate(
    id,
    {
      name, nationality, age, team, salary, totalPoints, driverImage
    },
    {
      new: true
    }
  );
  return updatedDriver;
}

const deleteDriver = async (id) => {
  return await Driver.findByIdAndDelete(id);
}

module.exports = {
  getDrivers, getDriver, addDriver, updateDriver, deleteDriver
}