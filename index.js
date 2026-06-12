const express = require('express');
const cors = require ('cors')
const app = express();
const port = process.env.PORT || 3000;

//midlleware
app.use(cors())
app.use(express.json())


app.get('/', (req, res) => {
  res.send('Hello World!');
});

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://HEXA-ACADEMY:uxGraxRXzTIQyp2i@cluster0.d0osb03.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
await client.connect();
const db = client.db('HexaAcademy')
const dbCollection = db.collection('usersHexa')
const bidsCollection = db.collection('Bids');

    // Send a ping to confirm a successful connection
     app.post('/usersHexa',async(req,res) =>{
      const user = req.body;
      const result  = await  dbCollection.insertOne(user);
      res.send(result);
    })
    app.delete('/usersHexa/:id',async(req,res) =>{
      const id = req.params.id;
      const  query = {_id: new ObjectId(id)}
      const result = await dbCollection.deleteOne(query);
      res.send(result);
    })
    app.patch('/usersHexa/:id',async(req,res) =>{
      const id = req.params.id;
      const updateUsers = req.body;// USER,S UPDATE  INPUT 
      const query = {_id: new ObjectId(id)}
      const update = {
        $set : {
          name : updateUsers.name ,
         price : updateUsers.price

        }
      }
      const result = await dbCollection.updateOne(query,update);
      res.send(result)

    })
app.get('/usersHexa',async(req,res) =>{
  // const projectFileds = {title : 1,price_min : 1 , price_max : 1}
  // const cursor = dbCollection.find().sort({
  //   price_min:-1
  // }).skip(2).limit(5).project(projectFileds);
  console.log(req.query);
  const  email  = req.query.email;
  const query = {};
  if(email){
    query.email = email
  }
  const cursor = dbCollection.find(query);
  const result = await cursor.toArray();
  res.send(result);
})
app.get('/usersHexa/:id',async(req,res)=>{
  const id = req.params.id;
  const query = {_id :new ObjectId(id)};
  const result = await dbCollection.findOne(query);
  res.send(result)
})
    //bids related a[pi]
 app.get('/Bids',async(req,res) =>{
  const email = req.query.email;
  const queryfield = {}; 
  if(email){
    queryfield.buyer_email= email
  }
  const cursor = bidsCollection.find(queryfield);
  const result = await cursor.toArray();
  res.send(result)
 })

    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
   
  } finally {
    // Ensures that the client will close when you finish/error
  
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});