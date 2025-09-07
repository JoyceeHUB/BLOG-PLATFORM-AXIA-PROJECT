const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const dotenv = require("dotenv");

const userRoute = require("./routes/user.route")
const postRoute = require("./routes/post.route");
const commentRoute = require("./routes/comment.route")
const errorHandler = require("./middleware/errorhandler.middleware");

dotenv.config();
const app = express()


//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  express.text({ type: ["application/xml", "text/plain", "text/javascript"] })
);
app.use(cookieParser());


const PORT = process.env.PORT || 3000;

//routes
app.use("/users", userRoute);
app.use("/posts",postRoute);
app.use("/comments", commentRoute);

app.get("/", (req, res) => {
  res.json({ message: " Welcome to the Blog Platform" });
});

app.use(errorHandler);



//connect mongoose
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Connected succefully");
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error(" MongoDB Connection Failed:", err.message);
    process.exit(1);
  });









