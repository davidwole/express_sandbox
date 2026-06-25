import express from "express";

const PORT = 3000;
const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Working",
  });
});

app.listen(PORT, () => {
  console.log(`App is listening on http://localhost:${PORT}/`);
});
