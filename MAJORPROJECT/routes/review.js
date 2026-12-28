const express = require("express");
const router = express.Router({ mergeParams: true }); //for merging /listings/:id/reviews with review routes and access ids
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const { reviewSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");

const validateReview = (req, res, next) => {
  let { error } = reviewSchema.validate(req.body); //validation of the joi schema
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(","); //join error details separated by comma.

    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//reviews
//POST review route
router.post(
  "/",
  validateReview,
  wrapAsync(async (req, res) => {
    // console.log(req.params.id);//to verify if the params.id can be extracted from the parent route /listings/:id/reviews
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    console.log("new review saved");
    // res.send("New Review Saved!");
    res.redirect(`/listings/${listing._id}`);
  }),
);

//DELETE review route
router.delete(
  "/:reviewId",
  wrapAsync(async (req, res) => {
    let { id, reviewId } = req.params;

    await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } }); //pull(remove) out the review from the reviews array of listings object and update the listings object
    await Review.findByIdAndDelete(reviewId);

    res.redirect(`/listings/${id}`);
  }),
);

module.exports = router;
