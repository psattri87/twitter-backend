const { MongoClient, ServerApiVersion } = require('mongodb');
const express = require('express');
const cors = require('cors');
const uri = "mongodb+srv://psattri87:admin@twitter-clone.3swzxjy.mongodb.net/?retryWrites=true&w=majority&appName=twitter-clone";

const port = process.env.PORT || 5000;
const app = express();
app.use(cors());
app.use(express.json());


// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri)
// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

async function run() {
  try {
    await client.connect();
    console.log("server is running on port", port);

    const postCollection = client.db("database").collection("posts");
    const userCollection = client.db("database").collection("users");
    app.post('/register', async(req, res)=>{
        const user = req.body;
        const result = await userCollection.insertOne(user);
        res.send(result);
    });
    app.get("/loggedinuser",async(req,res)=>{
        const email = req.query.email;
        const user = await userCollection.find({email:email}).toArray();
        res.send(user);
    })
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}
run().catch(console.dir);

app.get('/', (req, res) => {
  res.send('Twitter Clone Server is running');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});