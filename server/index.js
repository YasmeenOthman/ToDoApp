require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connection = require("./database/connection");

const app = express();
const PORT = process.env.PORT || 8000;

// middleware
const allowedOrigins = ["http://localhost:5173", "https://palnner.netlify.app"];
app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// handle different routes
app.use("/user", require("./routes/user"));
app.use("/task", require("./routes/task"));

// app.use((err, req, res, next) => {
//   console.error(err); // full details go to the Render logs only
//   res.status(err.status || 500).json({
//     code: "SERVER_ERROR",
//     msg: err.status
//       ? err.message
//       : "Something went wrong on our side. Please try again.",
//   });
// });

app.listen(PORT, () => {
  console.log(`Server is start listening on port ${PORT}`);
});
