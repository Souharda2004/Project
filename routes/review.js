const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js")
const Review = require("../models/review.js");

// Post Route for reviews
router.post("/", async(req, res) => {
  const { id } = req.params;
  const listing = await Listing.findById(id);
  
  const newReview = new Review(req.body.review);// Create a new review from form data
  listing.reviews.push(newReview);// Push review into listing's reviews array

  // Save both documents
  await newReview.save();
  await listing.save();
 
  req.flash("success", "New Review Added!");
  res.redirect(`/listings/${id}`);
});

//Destroy Route for reviews
router.delete("/:reviewId", async(req,res) => {
  let {id, reviewId} = req.params;
  
  await Review.findByIdAndDelete(reviewId);// Removes the actual Review document from the reviews collection.
  await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});

  req.flash("success", "Review Deleted!");
  res.redirect(`/listings/${id}`);
});

module.exports = router;