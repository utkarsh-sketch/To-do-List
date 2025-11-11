// const input = document.getElementById("task-input");
// const addBtn = document.getElementById("add-btn");
// const taskList = document.getElementById("task-list")

// loadTasks();

// addBtn.addEventListener("click",addTask);

// function addTask(){
//     const text = input.value.trim();
//     if(text === "") return ;

//     const li = document.createElement("li");
//     li.innerHTML = `${text} <span class="delete">❌</span>`;
//     taskList.appendChild(li);

//     li.addEventListener("click", () => {
//         li.classList.toggle("completed");
//         saveTasks();
//     })
//     li.querySelector(".delete").addEventListener("click", ()=>{
//         li.remove();
//         saveTasks();
//     });
//     input.value = "";
//     saveTasks();
// }
// function saveTasks() {
//     localStorage.setItem("tasks", taskList.innerHTML);
//   }
  
//   function loadTasks() {
//     taskList.innerHTML = localStorage.getItem("tasks") || "";
//   }

const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

loadTasks();

addBtn.addEventListener("click", addTask);

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.innerHTML = `${text} <span class="delete">❌</span>`;
  taskList.appendChild(li);

  attachEventListeners(li);

  input.value = "";
  saveTasks();
}

function attachEventListeners(li) {
  // Toggle completed when clicking on the li
  li.addEventListener("click", (e) => {
    // prevent the ❌ click from also toggling completed
    if (e.target.classList.contains("delete")) return;
    li.classList.toggle("completed");
    saveTasks();
  });

  // Delete when clicking the ❌
  li.querySelector(".delete").addEventListener("click", () => {
    li.remove();
    saveTasks();
  });
}

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";

  // reattach listeners to all existing li elements
  const allTasks = taskList.querySelectorAll("li");
  allTasks.forEach((li) => attachEventListeners(li));
}