let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

// 👉 Page load hote hi data show karo
window.onload = function () {
    let savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task);
    });
};

// 👉 Add Task
function addTask() {
    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(task);
    saveTask(task);

    taskInput.value = "";
}

// 👉 Create task on screen
function createTask(task) {
    let li = document.createElement("li");

    li.innerHTML = `
        <span class="text">${task}</span>
        <div class="btns">
            <button class="edit" onclick="editTask(this)">✏️</button>
            <button class="delete" onclick="deleteTask(this)">🗑️</button>
        </div>
    `;

    taskList.appendChild(li);
}

// 👉 Save task in localStorage
function saveTask(task) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 👉 Delete task
function deleteTask(button) {
    let li = button.closest("li");
    let taskText = li.querySelector(".text").innerText;

    li.remove();

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(t => t !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// 👉 Edit task
function editTask(button) {
    let li = button.closest("li");
    let text = li.querySelector(".text");

    let oldValue = text.innerText;
    let newTask = prompt("Edit task:", oldValue);

    if (newTask !== null && newTask.trim() !== "") {
        text.innerText = newTask;

        let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

        let index = tasks.indexOf(oldValue);
        if (index > -1) {
            tasks[index] = newTask;
        }

        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}

// 👉 Enter key support
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});