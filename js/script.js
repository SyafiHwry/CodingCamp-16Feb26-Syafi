let tasks = [];

function addTask() {
    const taskText = document.getElementById("taskInput").value;
    const taskDate = document.getElementById("dateInput").value;

    if (taskText === "" || taskDate === "") {
        alert("Task dan tanggal harus diisi!");
        return;
    }

    tasks.push({
        text: taskText,
        date: taskDate,
        completed: false
    });

    document.getElementById("taskInput").value = "";
    document.getElementById("dateInput").value = "";

    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    const filterValue = document.getElementById("filterSelect").value;

    let filteredTasks = tasks;

    if (filterValue === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    } else if (filterValue === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    for (let i = 0; i < filteredTasks.length; i++) {
        const li = document.createElement("li");

        const info = document.createElement("div");
        info.className = "task-info";
        info.innerHTML = `
        <span class="${filteredTasks[i].completed ? 'completed' : ''}">
            ${filteredTasks[i].text}
        </span>
        <small>${filteredTasks[i].date}</small>
        `;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const doneBtn = document.createElement("button");
        doneBtn.textContent = filteredTasks[i].completed ? "↺" : "✓";
        doneBtn.className = "done-btn";
        doneBtn.onclick = function() {
        filteredTasks[i].completed = !filteredTasks[i].completed;
        renderTasks();
        };

        const delBtn = document.createElement("button");
        delBtn.textContent = "delete";
        delBtn.className = "delete-btn";
        delBtn.onclick = function() {
        const index = tasks.indexOf(filteredTasks[i]);
        tasks.splice(index, 1);
        renderTasks();
        };

        actions.appendChild(doneBtn);
        actions.appendChild(delBtn);

        li.appendChild(info);
        li.appendChild(actions);
        list.appendChild(li);
    }
}

function filterTasks() {
  renderTasks();
}