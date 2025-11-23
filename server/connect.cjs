const { MongoClient } = require("mongodb");
require("dotenv").config({ path: "./config.env" }); 

async function main() {
  const uri = process.env.ATLAS_URI; 
  const client = new MongoClient(uri);

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB!");

    const db = client.db("weatherdata");

    // List collections
    const collections = await db.listCollections().toArray();
    console.log("📦 Collections:");
    collections.forEach(col => {
      console.log(`- ${col.name}`);
    });

  } catch (e) {
    console.error("❌ Error connecting to MongoDB:", e);
  } finally {
    await client.close();
    console.log("🔌 Connection closed");
  }
}

main(); 
