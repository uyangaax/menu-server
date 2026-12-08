import express from "express";
import { MENU } from "./menu.js";
const app = express();

app.get("/", (req, res) => {
  res.send("🍜 Хоолны цэсний server ажиллаж байна!");
});

app.get("/menu", (req, res) => {
  res.json(MENU);
});
app.get("/count", (req, res) => {
  res.json({ count: MENU.length });
});
app.get("/random", (req, res) => {
  const index = Math.floor(Math.random() * MENU.length);
  const randomFood = MENU[index];

  res.json(randomFood);
});
app.get("/names", (req, res) => {
  const names = MENU.map((menu) => menu.name);

  res.json(names);
});
app.get("/drinks", (req, res) => {
  const drinks = MENU.filter((menu) => menu.type === "drink").map(
    (menu) => menu.name,
  );

  res.json(drinks);
});
app.get("/cheap", (req, res) => {
  const price = MENU.filter((menu) => menu.price <= 5000).map(
    (menu) => menu.name,
  );
  res.json(price);
});
app.get("/popular", (req, res) => {
  const popular = MENU.filter((menu) => menu.popular === true).map(
    (menu) => menu.name,
  );
  res.json(popular);
});

app.listen(4000, (error) => {
  if (error) throw error;
  console.log("Server: http://localhost:4000");
});
