const express = require("express");
const cors = require("cors");
require("dotenv").config();
const app = express();
const connectDB = require("./config/db-config");
const bookingRouter = require("./routes/bookingrouter");

connectDB();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api/bookings", bookingRouter);

// app.get("/", (req, res) => {
//   res.send("Hello World from Express!");
// });

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});
