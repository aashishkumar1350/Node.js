const db = require("../utils/database")

module.exports = class Home {
  constructor(houseName, price, location, rating, photoUrl) {
    this.houseName = houseName;
    this.price = price;
    this.location = location;
    this.rating = rating;
    this.photoUrl = photoUrl;
  }

  save() {
    return db.execute('INSERT INTO new_table (houseName, price, location, rating, photoUrl) VALUES (?, ?, ?, ?, ?)', [this.houseName, this.price, this.location, this.rating, this.photoUrl]);
  }

  static fetchAll(callback) {
    // this is the code of database

  return db.execute('SELECT * FROM new_table');
  }

  static findById(homeId, callback) {
    return db.execute("SELECT * FROM new_table WHERE id=?", [homeId])
  }

  static deleteById(homeId, callback) {
    return db.execute("DELETE")
  } 
};
