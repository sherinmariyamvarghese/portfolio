const students = [
  { name: "Sherin", marks: 85 },
  { name: "Ann", marks: 92 },
  { name: "Riya", marks: 45 },
  { name: "Maria", marks: 70 },
  { name: "liya", marks: 55 }
];


function getGrade(marks) {

  // ✅ Used if-else condition
  if (marks >= 90) {
    return "A";
  } else if (marks >= 75) {
    return "B";
  } else if (marks >= 50) {
    return "C";
  } else {
    return "F";
  }
}


let totalStudents = students.length;

console.log("Total Students:", totalStudents);



for (const student of students) {

  const grade = getGrade(student.marks);


 console.log(`${student.name}: ${student.marks} -> Grade ${grade}`);
}