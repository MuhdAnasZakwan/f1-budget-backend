require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

// setup express
const app = express();

// JSON handling
app.use(express.json());

// CORS
app.use(cors());

// connect to mongodb with mongoose
async function connectToMongoDB() {
  try {
    // wait for MongoDB to connect
    await mongoose.connect(process.env.MONGODB_URL + "/f1");
    console.log("MongoDB is connected");
  } catch (error) {
    console.log(error);
  }
}
// trigger connection
connectToMongoDB();

// setup route
app.get("/api", (req, res) => {
  res.send("Happy coding");
});

app.use("/api/teams", require("./routes/team"));
app.use("/api/drivers", require("./routes/driver"));
app.use("/api/users", require("./routes/user"));
app.use("/api/sponsors", require("./routes/sponsor"));
app.use("/api/expenses", require("./routes/expense"));

app.use("/api/teamLogo", require("./routes/teamLogo"));
app.use("/api/teamCar", require("./routes/teamCar"));
app.use("/api/driverImage", require("./routes/driverImage"));

app.use("/api/team_logo_images", express.static("team_logo_images"));
app.use("/api/team_car_images", express.static("team_car_images"));
app.use("/api/driver_images", express.static("driver_images"));

// start express
app.listen(5123, () => {
  console.log("Server is running at http://localhost:5123");
});
