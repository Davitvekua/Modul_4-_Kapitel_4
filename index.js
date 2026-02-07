const initialList = ["Frederik", "Liam", "Xenia", "Quan", "Davit"];
const initialList1 = ["Müller", "Mustermann", "Mayer"];
const initialList2 = ["33", "31", "27", "23"];
let storageArray = [];

function saveInLS() {
  localStorage.setItem("Studenten Liste", JSON.stringify(storageArray));
}

document.addEventListener("DOMContentLoaded", initstudent);

function loadfromLS() {
  const arrayFromLS = JSON.parse(localStorage.getItem("Studenten Liste"));
  if (arrayFromLS !== null) {
    storageArray = arrayFromLS;
  }
}

function initstudent() {
  loadfromLS();
  storageArray.forEach(studentAfterReload);
}

function studentAfterReload(student) {
  const firstname = document.createElement("div");
  const firstname1 = document.createElement("span");
  const firstnameText1 = document.createTextNode("Vorname: ");
  firstname1.appendChild(firstnameText1);
  const firstname2 = document.createElement("span");
  const firstnameText2 = document.createTextNode(student.name);
  firstname2.appendChild(firstnameText2);
  firstname.appendChild(firstname1);
  firstname.appendChild(firstname2);

  const lastname = document.createElement("div");
  const lastname1 = document.createElement("span");
  const lastnameText1 = document.createTextNode("Nachname: ");
  lastname1.appendChild(lastnameText1);
  const lastname2 = document.createElement("span");
  const lastnameText2 = document.createTextNode(student.nachname);
  lastname2.appendChild(lastnameText2);
  lastname.appendChild(lastname1);
  lastname.appendChild(lastname2);

  const age = document.createElement("div");
  const age1 = document.createElement("span");
  const ageText1 = document.createTextNode("Alter: ");
  age1.appendChild(ageText1);
  const age2 = document.createElement("span");
  const ageText2 = document.createTextNode(student.age);
  age2.appendChild(ageText2);
  age.appendChild(age1);
  age.appendChild(age2);

  const deleteButton = document.createElement("button");
  const buttonText = document.createTextNode("Delete");
  deleteButton.appendChild(buttonText);
  deleteButton.style.width = "fit-content";

  deleteButton.setAttribute("onclick", `deleteStudent(${student.id})`);

  const newBlock = document.createElement("div");
  newBlock.appendChild(firstname);
  newBlock.appendChild(lastname);
  newBlock.appendChild(age);
  newBlock.appendChild(deleteButton);

  newBlock.classList.add("bodyEl");
  newBlock.id = student.id;

  document.getElementById("newblockEl").prepend(newBlock);
}

function deleteStudent(id) {
  document.getElementById(id).remove();
  storageArray = storageArray.filter((student) => {
    return student.id !== id;
  });
  localStorage.setItem("Studenten Liste", JSON.stringify(storageArray));
}

function adder() {
  let radomFirstName =
    initialList[Math.floor(Math.random() * initialList.length)];
  const firstname = document.createElement("div");
  const firstname1 = document.createElement("span");
  const firstnameText1 = document.createTextNode("Vorname: ");
  firstname1.appendChild(firstnameText1);
  const firstname2 = document.createElement("span");
  const firstnameText2 = document.createTextNode(radomFirstName);
  firstname2.appendChild(firstnameText2);
  firstname.appendChild(firstname1);
  firstname.appendChild(firstname2);

  let radomLastName =
    initialList1[Math.floor(Math.random() * initialList1.length)];
  const lastname = document.createElement("div");
  const lastname1 = document.createElement("span");
  const lastnameText1 = document.createTextNode("Nachname: ");
  lastname1.appendChild(lastnameText1);
  const lastname2 = document.createElement("span");
  const lastnameText2 = document.createTextNode(radomLastName);
  lastname2.appendChild(lastnameText2);
  lastname.appendChild(lastname1);
  lastname.appendChild(lastname2);

  let radomAge = initialList2[Math.floor(Math.random() * initialList2.length)];
  const age = document.createElement("div");
  const age1 = document.createElement("span");
  const ageText1 = document.createTextNode("Alter: ");
  age1.appendChild(ageText1);
  const age2 = document.createElement("span");
  const ageText2 = document.createTextNode(radomAge);
  age2.appendChild(ageText2);
  age.appendChild(age1);
  age.appendChild(age2);

  const deleteButton = document.createElement("button");
  const buttonText = document.createTextNode("Delete");
  deleteButton.appendChild(buttonText);
  deleteButton.style.width = "fit-content";

  let randomID = Math.random();

  deleteButton.setAttribute("onclick", `deleteStudent(${randomID})`);

  const newBlock = document.createElement("div");
  newBlock.appendChild(firstname);
  newBlock.appendChild(lastname);
  newBlock.appendChild(age);
  newBlock.appendChild(deleteButton);

  newBlock.classList.add("bodyEl");
  newBlock.id = randomID;

  document.getElementById("newblockEl").prepend(newBlock);

  storageArray.push({
    name: firstnameText2.nodeValue,
    nachname: lastnameText2.nodeValue,
    age: ageText2.nodeValue,
    id: randomID,
  });
  console.log(storageArray);

  saveInLS();
}

function deleteItems() {
  document.getElementById("newblockEl").remove();
}

function cleanItems() {
  document.getElementById("newblockEl").innerHTML = "";
}

function reload() {
  location.reload();
}
