const path = require("path");
require("dotenv").config({
   path: path.resolve(__dirname, "./.env"),
});
const { MongoClient, ServerApiVersion } = require("mongodb");
const express = require("express");
const app = express();
const bodyParser = require("body-parser");
const fetch = require("node-fetch");
let collection;
const uri = process.env.MONGO_CONNECTION_STRING;
const client = new MongoClient(uri, { serverApi: ServerApiVersion.v1 });

(async () => {
    try {
        await client.connect();
        const databaseName = client.db("animalDB");
        collectionName = databaseName.collection("animals");
        console.log("MongoDB connnected");
    } catch (e) {
        console.error(e);
        process.exit(1);
    }
}) ();

app.use(bodyParser.urlencoded({ extended: false }));
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "templates"));

app.get("/", (request, response) => {
	response.render("index");
})

app.post("/randomAdd", async (request, response) => {
    const nickname = request.body.nickname;
    const anapi = await fetch("https://random-animal-api.vercel.app/api/random-animal");
    const data = await anapi.json();
    await collection.insertOne({animal: data.animal, nickname: nickname})
    response.redirect("/all")
})

app.get("/all", async (request, response) => {
    const animals = await collection.find({}).toArray();
    response.render("all", { animals});
})

app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});