
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("todo-form");
    const input = document.getElementById("task-input");
    const taskList = document.getElementById("task-list");
    const emptyState = document.getElementById("empty-state");
    const taskCount = document.getElementById("task-count");
    const totalCount = document.getElementById("total-count");
    const clearCompleted = document.getElementById("clear-completed");
    const filterButtons = document.querySelectorAll(".filter-btn");

    let tasks = JSON.parse(localStorage.getItem("taskflow-tasks")) || [];
    let currentFilter = "all";

    function saveTasks() {
        localStorage.setItem("taskflow-tasks", JSON.stringify(tasks));
    }

    function renderTasks() {
        taskList.innerHTML = "";

        const filteredTasks = tasks.filter(task => {
            if (currentFilter === "active") return !task.completed;
            if (currentFilter === "completed") return task.completed;
            return true;
        });

        filteredTasks.forEach(task => {
            const item = document.createElement("li");
            item.className = `task-item ${task.completed ? "completed" : ""}`;
            item.dataset.id = task.id;

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.className = "task-checkbox";
            checkbox.checked = task.completed;
            checkbox.setAttribute("aria-label", `Mark ${task.text} as completed`);

            const text = document.createElement("span");
            text.className = "task-text";
            text.textContent = task.text;

            const actions = document.createElement("div");
            actions.className = "task-actions";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "edit-btn";
            editButton.textContent = "✎";
            editButton.setAttribute("aria-label", "Edit task");

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-btn";
            deleteButton.textContent = "✕";
            deleteButton.setAttribute("aria-label", "Delete task");

            actions.append(editButton, deleteButton);
            item.append(checkbox, text, actions);
            taskList.appendChild(item);
        });

        const remaining = tasks.filter(task => !task.completed).length;

        taskCount.textContent = `${remaining} tasks remaining`;
        totalCount.textContent = `${tasks.length} total tasks`;

        emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";
        taskList.style.display = filteredTasks.length === 0 ? "none" : "block";
    }

    form.addEventListener("submit", event => {
        event.preventDefault();

        const text = input.value.trim();

        if (!text) return;

        tasks.push({
            id: Date.now().toString(),
            text: text,
            completed: false
        });

        saveTasks();
        renderTasks();
        input.value = "";
        input.focus();
    });

    taskList.addEventListener("click", event => {
        const item = event.target.closest(".task-item");

        if (!item) return;

        const taskId = item.dataset.id;
        const task = tasks.find(task => task.id === taskId);

        if (!task) return;

        if (event.target.closest(".delete-btn")) {
            tasks = tasks.filter(task => task.id !== taskId);
            saveTasks();
            renderTasks();
        }

        if (event.target.closest(".edit-btn")) {
            const updatedText = prompt("Edit your task:", task.text);

            if (updatedText !== null && updatedText.trim()) {
                task.text = updatedText.trim();
                saveTasks();
                renderTasks();
            }
        }
    });

    taskList.addEventListener("change", event => {
        if (!event.target.matches(".task-checkbox")) return;

        const item = event.target.closest(".task-item");
        const task = tasks.find(task => task.id === item.dataset.id);

        if (task) {
            task.completed = event.target.checked;
            saveTasks();
            renderTasks();
        }
    });

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            currentFilter = button.dataset.filter;

            filterButtons.forEach(btn => {
                btn.classList.toggle("active", btn === button);
            });

            renderTasks();
        });
    });

    clearCompleted.addEventListener("click", () => {
        tasks = tasks.filter(task => !task.completed);
        saveTasks();
        renderTasks();
    });

    renderTasks();
});
