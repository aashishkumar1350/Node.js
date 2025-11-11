const {getDB} = require('../utils/database');
const db = require("../utils/database");

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
    }

  save() {
    const db = getDB();
    return db.collection('homes').insertOne(this);
  }

  static fetchAll(callback) {
    
  }

  static findById(homeId, callback) {

  }

  static deleteById(homeId, callback) {

  } 
};
