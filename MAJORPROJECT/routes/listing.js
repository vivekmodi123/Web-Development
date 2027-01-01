const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const { listingSchema } = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js");

const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body); //validation of the joi schema
  if (error) {
    let errMsg = error.details.map((el) => el.message).join(","); //join error details separated by comma.

    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

//index route
router.get(
  "/",
  wrapAsync(async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings });
  }),
);

//new route
router.get("/new", (req, res) => {
  res.render("listings/new.ejs");
});

//show route
router.get(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    // console.log(listing);
    res.render("listings/show.ejs", { listing });
  }),
);

//create route
router.post(
  "/",
  validateListing,
  wrapAsync(async (req, res, next) => {
    //let {title, description, image, price, location, country} = req.body;
    // if (!req.body.listing) {
    //   throw new ExpressError(400, "Send valid data for listing");
    // }// replaced by joi validation
    // let result = listingSchema.validate(req.body); //validation of the joi schema
    // console.log(result);
    // if (result.error) {
    //   throw new ExpressError(400, result.error);
    // }
    const newListing = new Listing(req.body.listing);

    // //the following conditions are replaced by joi validation
    // if (!newListing.description) {
    //   throw new ExpressError(400, "Description is missing!");
    // }
    // if (!newListing.title) {
    //   throw new ExpressError(400, "Title is missing!");
    // }
    // if (!newListing.location) {
    //   throw new ExpressError(400, "Location is missing!");
    // }

    await newListing.save();
    req.flash("success", "New Listing Crrated!");
    res.redirect("/listings");
    // let listing = req.body.listing; //for we have title,description,etc. as keys of the object listing
    // new Listing(listing);
  }),
);

//edit route
router.get(
  "/:id/edit",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
  }),
);

//update route
router.put(
  "/:id",
  validateListing,
  wrapAsync(async (req, res) => {
    // if (!req.body.listing) {
    //   throw new ExpressError(400, "Send valid data for listing");
    // }
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    res.redirect(`/listings/${id}`);
  }),
);

//delete route
router.delete(
  "/:id",
  wrapAsync(async (req, res) => {
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id); //it triggers the post middleware in listing.js
    console.log(deletedListing);
    res.redirect("/listings");
  }),
);

module.exports = router;
