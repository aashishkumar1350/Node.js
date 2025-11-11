const { MongoClient } = require('mongodb');

// Correct connection string format
const MONGO_URL = 'mongodb+srv://Aashish:<your-encoded-password>@cluster0.dahuvjv.mongodb.net/airbnb?retryWrites=true&w=majority';



let _db;

const mongoConnect = (callback) => {
  MongoClient.connect(MONGO_URL)
    .then(client => {
      console.log('✅ Connected to MongoDB successfully');
      _db = client.db();
      callback(client);
    })
    .catch(err => {
      console.log('❌ Error while connecting to MongoDB:', err.message);
    });
};

const getDB = () => {
  if (!_db) {
    throw new Error('MongoDB not connected');
  }
  return _db;
};



module.exports = { mongoConnect, getDB };
