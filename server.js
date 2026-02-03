const express = require("express");
const connectDb = require("./config/connectDb");
const app = express();
const cors = require("cors");

app.use(express.json());
app.use(express.static("public"));

require("dotenv").config();
const PORT = 5000;
connectDb();
app.use(cors());

app.use("/api/user", require("./Routes/user"));
app.use("/api/products", require("./Routes/product"));
app.use("/api/orders", require("./Routes/order"));
app.use("/api/admin", require("./Routes/admin"));
app.use("/api/payment", require("./Routes/payment"));
app.use("/api/reclamations", require("./Routes/reclamation"));

app.listen(PORT, () => {
  console.log("Server is running on PORT 5000 at http://localhost:5000 ");
});

app.get("/", (req, res) => {
  res.send("Welcome to Backend server");
});
