const Sponsor = require("../models/sponsor");

const getSponsors = async (team) => {
  let filter = {};
  if (team) {
    filter.team = team;
  }

  const sponsors = await Sponsor.find(filter).populate("team");
  return sponsors;
}

const getSponsor = async (id) => {
  const sponsor = await Sponsor.findById(id);
  return sponsor;
}

const addSponsor = async (sponsorName, amount, duration, team) => {
  const newSponsor = new Sponsor({
    sponsorName, amount, duration, team
  });
  await newSponsor.save();
  return newSponsor;
}

const updateSponsor = async (id, sponsorName, amount, duration, team) => {
  const updatedSponsor = await Sponsor.findByIdAndUpdate(
    id,
    {
      sponsorName, amount, duration, team
    },
    {
      new: true
    }
  );
  return updatedSponsor;
}

const deleteSponsor = async (id) => {
  return await Sponsor.findByIdAndDelete(id);
}

module.exports = {getSponsors, getSponsor, addSponsor, updateSponsor, deleteSponsor};