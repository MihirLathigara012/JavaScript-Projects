const taskForm = document.querySelector("#taskForm");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");
const taskCount = document.querySelector("#taskCount");
const emptyMessage = document.querySelector("#emptyMessage");

let tasks = [];

function loadTasks() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem("tasks"));
        tasks = Array.isArray(savedTasks) ? savedTasks : [];
    } catch {
        tasks = [];
    }
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.replaceChildren();

    tasks.forEach((task, index) => {
        const item = document.createElement("li");
        item.className = "task-item";
        item.classList.toggle("completed", task.done);

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.setAttribute("aria-label", "Mark task as complete");
        checkbox.dataset.action = "toggle";
        checkbox.dataset.index = index;

        const text = document.createElement("span");
        text.textContent = task.text;

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";
        deleteButton.dataset.action = "delete";
        deleteButton.dataset.index = index;

        item.append(checkbox, text, deleteButton);
        taskList.append(item);
    });

    const remainingTasks = tasks.filter(task => !task.done).length;
    taskCount.textContent = `${remainingTasks} left · ${tasks.length} total`;
    emptyMessage.hidden = tasks.length > 0;
}

taskForm.addEventListener("submit", event => {
    event.preventDefault();

    const text = taskInput.value.trim();
    if (!text) return;

    tasks.push({ text, done: false });
    saveTasks();
    renderTasks();

    taskForm.reset();
    taskInput.focus();
});

taskList.addEventListener("change", event => {
    if (event.target.dataset.action !== "toggle") return;

    const index = Number(event.target.dataset.index);
    tasks[index].done = event.target.checked;
    saveTasks();
    renderTasks();
});

taskList.addEventListener("click", event => {
    if (event.target.dataset.action !== "delete") return;

    const index = Number(event.target.dataset.index);
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
});

loadTasks();
renderTasks();