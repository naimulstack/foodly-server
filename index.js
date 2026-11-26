import "dotenv/config";
import express from "express";
import cors from "cors";
import { MongoClient } from "mongodb";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const client = new MongoClient(process.env.MONGODB_URI);

const connectToMongoDB = async () => {
  await client.connect();
  console.log("MongoDB Connected");

  const db = client.db("foodly");

  const restaurantsCollection = db.collection("restaurants");
  const foodsCollection = db.collection("foods");
  const reviewsCollection = db.collection("reviews");

  return {
    restaurantsCollection,
    foodsCollection,
    reviewsCollection,
    db,
  };
};

const startServer = async () => {
  const { db, restaurantsCollection, foodsCollection, reviewsCollection } =
    await connectToMongoDB();

  app.get("/categories", async (req, res) => {
    const categories = await db.collection("categories").find().toArray();
    res.send(categories);
  });

  app.get("/restaurants", async (req, res) => {
    const restaurants = await restaurantsCollection.find().toArray();
    res.send(restaurants);
  });

  app.get("/foods", async (req, res) => {
    const foods = await foodsCollection.find().toArray();
    res.send(foods);
  });

  app.get("/reviews", async (req, res) => {
    const reviews = await reviewsCollection.find().sort({ createdAt: -1 }).toArray();
    res.send(reviews);
  });

  app.get("/", (req, res) => {
    res.send("Foodly Server is running");
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
