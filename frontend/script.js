const form = document.getElementById("studentForm");

let editId = null;


// LOAD STUDENTS

async function loadStudents() {

  const response =
    await fetch("http://localhost:5000/students");

  const students =
    await response.json();

  const container =
    document.getElementById("students");

  container.innerHTML = "";

  students.forEach(student => {

    container.innerHTML += `

      <div class="student-card">

        <h3>${student.name}</h3>

        <p>Email: ${student.email}</p>

        <p>Course: ${student.course}</p>

        <div class="actions">

          <button
          class="edit-btn"
          onclick="editStudent(
            ${student.id},
            '${student.name}',
            '${student.email}',
            '${student.course}'
          )">
          Edit
          </button>

          <button
          class="delete-btn"
          onclick="deleteStudent(${student.id})">
          Delete
          </button>

        </div>

      </div>

    `;
  });

}


// ADD OR UPDATE

form.addEventListener(
"submit",
async (e) => {

e.preventDefault();

const student = {

name:
document.getElementById("name").value,

email:
document.getElementById("email").value,

course:
document.getElementById("course").value

};

if(editId){

await fetch(
`http://localhost:5000/students/${editId}`,
{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(student)
}
);

editId = null;

}else{

await fetch(
"http://localhost:5000/students",
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(student)
}
);

}

form.reset();

loadStudents();

});


// DELETE

async function deleteStudent(id){

if(!confirm("Delete Student?")) return;

await fetch(
`http://localhost:5000/students/${id}`,
{
method:"DELETE"
}
);

loadStudents();

}


// EDIT

function editStudent(
id,
name,
email,
course
){

editId = id;

document.getElementById("name").value =
name;

document.getElementById("email").value =
email;

document.getElementById("course").value =
course;

window.scrollTo({
top:0,
behavior:"smooth"
});

}

loadStudents();