const express = require("express");
const router = express.Router();
const wrapAsync = require('../utils/wrapAsync');
const Listing = require("../models/listing.js");

//Index Route
router.get("/", wrapAsync(async(req,res) => {
  let lists = await Listing.find();
  res.render("./listings/index",{lists});
}));

//New Route
router.get("/new",(req,res) => {
  res.render("./listings/new"); 
});

//Show Route
router.get("/:id", wrapAsync(async(req,res) => {
  let {id} = req.params;
  let list = await Listing.findById(id).populate("reviews");
  res.render("./listings/show",{list});
}));

//Create Route
router.post("/", wrapAsync(async(req,res) => {
  const newList = new Listing(req.body.listing);
  await newList.save();
  req.flash("success", "New Listing Created!");
  res.redirect("/listings")
}));

//Edit & Update Route
router.get("/:id/edit", wrapAsync(async(req,res) => {
  let {id} = req.params;
  let list = await Listing.findById(id);  
  res.render("./listings/edit",{list});
}));
router.put("/:id", async(req,res) => {
  let {id} = req.params;
  await Listing.findByIdAndUpdate(id, req.body.listing);
  req.flash("success", "Listing Updated!");
  res.redirect(`/listings/${id}`)// Not res.redirect("/listings/:id");
}); 

//Destroy Route
router.delete("/:id", wrapAsync(async(req,res) => {
  let {id} = req.params;
  await Listing.findByIdAndDelete(id);
  req.flash("success", "Listing Deleted!");
  res.redirect("/listings");
}));

module.exports = router;