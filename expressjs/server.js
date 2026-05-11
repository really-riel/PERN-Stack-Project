import express from "express";

const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello from the cars API");
});

app.get("/api/v1/cars", (req, res) => {
  res.send("ALL cars");
});

app.post("/api/v1/cars", (req, res) => {
  res.send("New Car");
});

app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`),
);
