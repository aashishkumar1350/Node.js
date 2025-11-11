const Home = require('../models/home');

const registeredHome = []; // Temporary in-memory storage

exports.getAddHome = (req, res, next) => {
  res.render("addHome", { 
    title: "Add home to Airbnb", 
    currentPage: "addHome" 
  });
};

exports.postAddHome = (req, res, next) => {
  const { houseName, housePrice, houseLocation } = req.body;

  // Create and save new home
  const home = new Home(houseName, housePrice, houseLocation);
  registeredHome.push(home); 

  // Redirect to home list page after adding
  res.redirect('/');
};

exports.getHomes = (req, res, next) => {
  Home.fetchAll((registeredHome) =>
  res.render("home",{
    registeredHome : registeredHome,
    title : "airbnb home",
    currentPage : Home,
  }))

}; 