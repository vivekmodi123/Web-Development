const mongoose = require("mongoose");
const { Schema } = mongoose;
main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/relationDemo");
}

const orderSchema = new Schema({
  item: String,
  price: Number,
});
const customerSchema = new Schema({
  name: String,
  orders: [
    {
      type: Schema.Types.ObjectId,
      ref: "Order",
    },
  ],
});

// customerSchema.pre("findOneAndDelete", async () => {
// //to delete customer data. this is executed before deletion of customer takes place and the connection successful is printed.
// console.log("PRE MIDDLEWARE");
// });

customerSchema.post("findOneAndDelete", async (customer) => {
  //to delete customer data.
  // this is executed after the connection successful is printed and deletion of customer takes place. We are using it to first delete the customer(so console.log() function first prints the data and then delCust() does.) and then order.
  // console.log(customer);
  if (customer.orders.length) {
    let result = await Order.deleteMany({ _id: { $in: customer.orders } });
    console.log(result);
  }
});

const Order = mongoose.model("Order", orderSchema);
const Customer = mongoose.model("Customer", customerSchema);

// const addCustomer = async () => {
//   let cust1 = new Customer({
//     name: "Rahul Kumar",
//   });

//   let order1 = await Order.findOne({ item: "Chips" });
//   let order2 = await Order.findOne({ item: "Chocolate" });

//   cust1.orders.push(order1);
//   cust1.orders.push(order2);

//   let result = await cust1.save();
//   console.log(result);
//   // result shown by mongoose, after saving data as above, in terminal contains actual objects but the references only are stored in mongodb as verified by the command below

//   // let result = await Customer.find();
//   // console.log(result);
// };

// addCustomer();

// const addOrders = async () => {
//   let result = await Order.insertMany([
//     { item: "Samosa", price: 12 },
//     { item: "Chips", price: 10 },
//     { item: "Chocolate", price: 40 },
//   ]);
//   console.log(result);
// };

// addOrders();

// //Using populate part upto findCustomer()
// const findCustomer = async () => {
//   let result = await Customer.find({}).populate("orders");
//   console.log(result);
//   console.log(result[0]);
// };
// findCustomer();

//Lec-53

//Functions
const findCustomer = async () => {
  let result = await Customer.find({}).populate("orders");
  console.log(result[0]);
};

const addCustomer = async () => {
  let newCust = new Customer({
    name: "Karan Arjun",
  });

  let newOrder = new Order({
    item: "Burger",
    price: 250,
  });

  newCust.orders.push(newOrder);

  await newOrder.save();
  await newCust.save();

  console.log("added new customer");
};

// addCustomer();

const delCust = async () => {
  //this line below calls the post middleware
  let data = await Customer.findByIdAndDelete("6b2b87b642bf1ca83d0c6b0a");
  console.log(data);
};
delCust();
