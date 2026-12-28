const figlet = require("figlet");//don't use ./ for figlet
figlet("VIVEK MODI!!", function (err, data) {//here, change "VIVEK MODI" to print something else
  if (err) {
    console.log("Something went wrong...");
    console.dir(err);
    return;
  }
  console.log(data);
});
