const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const ul = document.querySelector("#taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function render() {
    ul.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox" ${task.done ? "checked" : ""}>
            <span style="${task.done ? "text-decoration: line-through;" : ""}">${task.text}</span>
            <button class="delete">Delete</button>
        `;

        ul.appendChild(li);
    });
}

addBtn.addEventListener("click", () => {
    const value = input.value.trim();

    if (value === "") return;

    tasks.push({
        text: value,
        done: false
    });

    saveTasks();
    render();
    input.value = "";
});

ul.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;

    const index = [...ul.children].indexOf(li);

    if (e.target.type === "checkbox") {
        tasks[index].done = e.target.checked;
    }

    if (e.target.classList.contains("delete")) {
        tasks.splice(index, 1);
    }

    saveTasks();
    render();
});

render();
