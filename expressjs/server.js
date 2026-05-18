import express from "express";
import { db } from "../postgresql/db.js";
import { cars } from "../postgresql/schema.js";

const app = express();
const port = 3000;

const router = express.Router();

app.use(express.json());

app.use((req, res, next) => {
  const timestamp = new Date().toISOString();

  console.log(`[${timestamp}] ${req.method} ${req.url}`);

  next();
});

app.get("/", (req, res) => {
  res.send("all cars");
});
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const car = cars.find((car) => car.id === id);

  if (!car) return res.status(404).send("Car not found");
  res.json(car);
});

router.get("/", async (req, res) => {
  const allCars = await db.select().from(cars);
  res.json(allCars);
});

/* POST */
router.post("/", async (req, res) => {
  const { brand, model, year, price } = req.body;

  if (!brand || !model || !year || !price) {
    return res.status(400).json({ error: "Missing fields" });
  }

  const [newCar] = await db
    .insert(cars)
    .values({ brand, model, year, price })
    .returning();

  res.status(201).json(newCar);
});

/* PUT */
router.put("/:id", async (req, res) => {
  //req.params.id = '5123'
  const { brand, model, year, price } = req.body;
  const id = Number(req.params.id);
  const allCars = await db.select().from(cars);

  const index = allCars.findIndex((car) => car.id === id);
  /* const index = cars.findIndex((car) => car.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Car not found" });
  }

  if (brand) cars[index].brand = brand;
  if (model) cars[index].model = model;
  if (year) cars[index].year = Number(year);
  if (price) cars[index].price = Number(price); */
  if (!brand || !model || !year || !price) return;
  const car = await db
    .update()
    .where(id === id)
    .set({ brand, model, year, price });

  res.json(car);
});

/* DELETE */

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
