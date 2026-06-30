// Select Elements
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const addBtn = document.getElementById("addBtn");

// Add Task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create List Item
    const li = document.createElement("li");

    // Task Text
    const span = document.createElement("span");
    span.textContent = taskText;

    // Button Container
    const actions = document.createElement("div");
    actions.classList.add("actions");

    // Complete Button
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "✓";
    doneBtn.classList.add("done");

    // Delete Button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✕";
    deleteBtn.classList.add("delete");

    // Complete Task
    doneBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Delete Task
    deleteBtn.addEventListener("click", () => {
        li.remove();
        saveTasks();
    });

    // Append Elements
    actions.appendChild(doneBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

    taskList.appendChild(li);

    // Clear Input
    taskInput.value = "";
    taskInput.focus();

    saveTasks();
}

// Save Tasks to Local Storage
function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach((li) => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load Tasks
function loadTasks() {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        const actions = document.createElement("div");
        actions.classList.add("actions");

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "✓";
        doneBtn.classList.add("done");

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "✕";
        deleteBtn.classList.add("delete");

        doneBtn.addEventListener("click", () => {
            li.classList.toggle("completed");
            saveTasks();
        });

        deleteBtn.addEventListener("click", () => {
            li.remove();
            saveTasks();
        });

        actions.appendChild(doneBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(span);
        li.appendChild(actions);

        taskList.appendChild(li);
    });
}

// Add Button Click
addBtn.addEventListener("click", addTask);

// Enter Key Support
taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

// Load Saved Tasks on Page Load
loadTasks();