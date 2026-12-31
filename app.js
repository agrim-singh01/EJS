const express = require("express");
const path = require("path");
const app = express();


// Configure EJS and static files
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));

// Student Data (6 students)
const students = [
  { id: 1, name: "Rahul Sharma", course: "MERN Stack", age: 22, feesPaid: true, marks: 85 },
  { id: 2, name: "Priya Verma", course: "UI/UX Design", age: 21, feesPaid: false, marks: 45 },
  { id: 3, name: "Aman Gupta", course: "MERN Stack", age: 24, feesPaid: true, marks: 32 },
  { id: 4, name: "Hansin", course: "CEO-GOOOGLEE", age: 23, feesPaid: true, marks: 91 },
  { id: 5, name: "Amit", course: "HRT QUANT", age: 25, feesPaid: false, marks: 68 },
  { id: 6, name: "atib vai", course: "Footballer", age: 20, feesPaid: true, marks: 76 }
];


app.get("/students", (req, res) => {
  res.render("students", { students });
});

app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  let foundStudent = null;

  for (let i = 0; i < students.length; i++) {
    if (students[i].id === id) {
      foundStudent = students[i];
      break;
    }
  }

  res.render("student-details", { student: foundStudent });
});
app.get("/dashboard", (req, res) => {
    const totalStudents = students.length;
    const paidCount = students.filter(student => student.feesPaid).length;
    const unpaidCount = totalStudents - paidCount;

    res.render("dashboard", { totalStudents, paidCount, unpaidCount });
});app.get("/dashboard",(req,res)=>{
  res.render("dashboard", { totalStudents, paidCount, unpaidCount });
});

app.listen(3000, () => {
  console.log(`Server running at 3000`);
});
