const mongoose = require("mongoose");
const Student = require("./student.js");

main()
  .then(() => console.log("connection successful"))
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/practice");
}

const teacherSchema = new mongoose.Schema({
  name: String,
  subject: String,
  students: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Student",
    },
  ],
});

const Teacher = mongoose.model("Teacher", teacherSchema);
const addStudent = async () => {
  const s1 = new Student({
    name: "Kia",
    class: 2,
    roll_no: 56,
  });
  let result = await s1.save();
  console.log(result);
};
// addStudent();

const addTeacher = async () => {
  let t1 = new Teacher({
    name: "Peter",
    subject: "Physics",
  });

  let s1 = await Student.findOne({ name: "John" });
  let s2 = await Student.findOne({ name: "Kia" });
  let s3 = await Student.findOne({ name: "Krish" });

  t1.students.push(s1, s2, s3);
  let res = await t1.save();
  console.log(res);
};

// addTeacher();

let findTeacher = async () => {
  let any = await Teacher.findOne({ name: "Peter" }).populate("students");
  console.log(any);
};

findTeacher();
