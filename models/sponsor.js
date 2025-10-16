const { Schema, model } = require("mongoose");

const sponsorSchema = new Schema({
  sponsorName: {type: String, required: true},
  amount: {type: Number, required: true},
  duration: {type: String, required: true},
  team: {type: Schema.Types.ObjectId, ref: "Team", required: true},
})

const Sponsor = model("Sponsor", sponsorSchema);
module.exports = Sponsor;