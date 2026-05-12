import express from "express";

const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${req.method} ${req.url}`);

  next();
});

let cars = [
  {
    id: 1,
    brand: "Toyota",
    model: "Camry",
    year: 2022,
    price: 28000,
  },
  {
    id: 2,
    brand: "Tesla",
    model: "Model S",
    year: 2023,
    price: 38000,
  },
  {
    id: 3,
    brand: "Ford",
    model: "F-150",
    year: 2024,
    price: 48000,
  },
  {
    id: 4,
    brand: "Toyota",
    model: "Highlander",
    year: 2025,
    price: 48000,
  },
  {
    id: 5,
    brand: "Honda",
    model: "Accord",
    year: 2022,
    price: 24000,
  },
];

app.get("/", (req, res) => {
  res.send("all cars");
});
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const car = cars.find((car) => car.id === id);

  if (!car) return res.status(404).send("Car not found");
  res.json(car);
});

router.get("/", (req, res) => {
  res.json(cars);
});

router.post("/", (req, res) => {
  const { brand, model, year, price } = req.body;

  if (!brand || !model || !year || !price) {
    return res.status(400).json({ error: "Missing fields" });
  }
  const newCar = {
    id: cars.length + 1,
    brand,
    model,
    year: Number(year),
    price: Number(price),
  };

  cars = [...cars, newCar];

  res.status(200).json(newCar);
});

router.put("/:id", (req, res) => {
  //req.params.id = '5123'
  const { brand, model, year, price } = req.body;
  const id = Number(req.params.id);
  const index = cars.findIndex((car) => car.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Car not found" });
  }

  if (brand) cars[index].brand = brand;
  if (model) cars[index].model = model;
  if (year) cars[index].year = Number(year);
  if (price) cars[index].price = Number(price);

  res.json(cars[index]);
});

router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = cars.findIndex((car) => car.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Car not found" });
  }

  cars = cars.filter((car) => car.id != id);

  res.json({ message: "car delete", car: deleted });
});

app.use("/api/v1/cars", router);

app.listen(port, () =>
  console.log(`Server is running on http://localhost:${port}`),
);
