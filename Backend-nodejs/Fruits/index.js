
//index.js is mandatory and preferred for requiring folders 
const apple = require("./apple.js");
const banana = require("./banana.js");
const orange = require("./orange.js");

let fruits = [apple,banana,orange];//array returned 
//or let fruits = {apple,banana,orange};//object returned
module.exports = fruits;
