// Form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let email = document.getElementById("email").value;
  let name = document.getElementById("name").value;
  let error = document.getElementById("error");

  if (name === "" || email === "") {
    error.textContent = "All fields are required!";
  } 
  else if (!email.includes("@")) {
    error.textContent = "Enter a valid email!";
  } 
  else {
    error.textContent = "Form submitted successfully!";
  }
});

// To-do list
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskList = document.getElementById("taskList");

  if (taskInput.value === "") return;

  let li = document.createElement("li");
  li.textContent = taskInput.value;

  li.onclick = function () {
    li.remove();
  };

  taskList.appendChild(li);
  taskInput.value = "";
}