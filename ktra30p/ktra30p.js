let students = [
  { id: 1, name: "Nguyễn Văn A", score: 8.5, gender: "Nam" },
  { id: 2, name: "Trần Thị B", score: 4.2, gender: "Nữ" },
  { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
  { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
  { id: 5, name: "Hoàng Văn E", score: 3.8, gender: "Nam" }
];

function scoreHighStudent(studentList) {
  return studentList.filter(function(student) {
    return student.score >= 8.0;
  });
}
console.log("Danh sách sinh viên xuất sắc");
console.log(scoreHighStudent(students));

function checkStudentScoreLow(studentList) {
  let scoreLow = studentList.some(function(student) {
    return student.score < 4.0;
  });

  if (scoreLow) {
    return "Có sinh viên yếu";
  } else {
    return "Không có sinh viên yếu";
  }
}
console.log(checkStudentScoreLow(students));

function generateStudentLabels(studentList) {
  return studentList.map(function(student) {
    return "Tên: " + student.name + " - Điểm: " + student.score;
  });
}

let excellentStudents = scoreHighStudent(students);

let studentLabels = generateStudentLabels(students);
console.log("Danh sách hiển thị" + studentLabels);
