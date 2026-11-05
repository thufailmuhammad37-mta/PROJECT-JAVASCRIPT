console.log('==========================');
console.log('HSI STUDENT MANAGEMENT');
console.log('==========================');


let students = []; 
let editingStudentId = null;


function saveStudents() { 
  localStorage.setItem("students", JSON.stringify(students)); 
}


const savedStudents = localStorage.getItem("students"); 
if (savedStudents) {
    students = JSON.parse(savedStudents); 
}


const studentList = document.getElementById("studentList");
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentScoreInput = document.getElementById("studentScore");
const alertMessage = document.getElementById("alertMessage");


function showAlert(message) {
  alertMessage.textContent = message;
}


studentForm.addEventListener("submit", function(event) {
  event.preventDefault();


  const name = studentNameInput.value;
  const score = Number(studentScoreInput.value);


  if (editingStudentId !== null) {
    const student = students.find(function(item) {
      return item.id === editingStudentId;
    });


    student.name = name;
    student.score = score;


    saveStudents();
    renderStudents();
    updateStats();
    studentForm.reset();


    editingStudentId = null;


    studentForm.querySelector("button").textContent = "➕ Tambah Siswa";


    showAlert("Data siswa berhasil di perbarui");
    return;
  }


  const newStudent = {
    id: Date.now(),
    name: name,
    score: score
  };


  students.push(newStudent);
  saveStudents();
  renderStudents();
  updateStats();
  studentForm.reset();


  showAlert("Siswa berhasil ditambahkan!");


  console.log(students);
});


function renderStudents() {
    studentList.innerHTML = "";


    if (students.length === 0) {
        const emptyMessage = document.createElement("div");
        emptyMessage.className = "empty";
        emptyMessage.textContent = "Belum ada data siswa";
        studentList.appendChild(emptyMessage);
    } else {
      students.forEach(function(student, index) {
        const studentItem = document.createElement("div");
        studentItem.className = "student-item";


        const studentNumber = document.createElement("span");
        studentNumber.className = "student-number";
        studentNumber.textContent = `${index + 1}.`;


        const studentName = document.createElement("div");
        studentName.className = "student-name";


        studentName.appendChild(studentNumber);
        studentName.appendChild(document.createTextNode(student.name));


        const actionButtons = document.createElement("div");
        actionButtons.className = "action-buttons";


        const editButton = document.createElement("button");
        editButton.className = "edit-btn";
        editButton.type = "button";
        editButton.textContent = "✏️ Ubah";


        editButton.addEventListener("click", function() {
          studentNameInput.value = student.name;
          studentScoreInput.value = student.score;
          
          editingStudentId = student.id;
          
          studentForm.querySelector("button").textContent = "✏️ Update Siswa";
        });


        actionButtons.appendChild(editButton);


        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";
        deleteButton.textContent = "🗑️ Hapus";


        deleteButton.addEventListener("click", function() {
          const yakin = confirm(`Yakin ingin menghapus ${student.name}?`);
          
          if (yakin) {
            students = students.filter(function(item) {
              return item.id !== student.id;
            });


            saveStudents();
            renderStudents();
            updateStats();
            showAlert("Siswa berhasil di hapus!");
          } else {
            console.log("User memilih Cancel");
          }
        });


        actionButtons.appendChild(deleteButton);


        studentItem.appendChild(actionButtons);


        const studentScore = document.createElement("div");
        studentScore.className = "student-score";
        studentScore.textContent = student.score;


        studentItem.appendChild(studentName);
        studentItem.appendChild(studentScore);


        studentList.appendChild(studentItem);
      });
    }
}


function updateStats() {
  const totalStudents = document.getElementById("totalStudents");
  const averageScore = document.getElementById("averageScore");
  
  totalStudents.textContent = students.length;
  if (students.length === 0) {
    averageScore.textContent = 0;
    return;
  }
  
  const totalScore = students.reduce(function(total, student) {
    return total + student.score;
  }, 0);
  
  const average = totalScore / students.length;
  averageScore.textContent = average.toFixed(2);
};




renderStudents();
updateStats();


console.log(students);