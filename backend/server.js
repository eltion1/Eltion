const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/order", (req, res) => {
  const { firstName, lastName, email, phone, cart } = req.body;

  const sql =
    "INSERT INTO orders (firstName, lastName, email, phone, cart) VALUES (?, ?, ?, ?, ?)";

  db.query(
    sql,
    [firstName, lastName, email, phone, JSON.stringify(cart)],
    (err) => {
      if (err) {
        console.log(err);
        res.json({ success: false });
      } else {
        res.json({ success: true });
      }
    }
  );
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
