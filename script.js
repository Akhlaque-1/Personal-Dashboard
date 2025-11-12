// Welcome message
let userName = prompt("Enter your name:") || "User";
document.getElementById("welcomeMessage").textContent = `Welcome, ${userName}!`;
alert(`Hello, ${userName}! Ready to be productive today?`);

// Date & Time
function updateDateTime() {
    const now = new Date();
    document.getElementById("dateTime").textContent = now.toLocaleString();
}
setInterval(updateDateTime, 1000);

// ====== Tasks ======
let tasks = [];

function renderTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";
    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.classList.add("popIn"); // Animation for new task
        li.innerHTML = `${task.completed ? "✅" : "🕒"} ${task.name}`;

        // Click to toggle complete
        li.addEventListener("click", () => {
            task.completed = !task.completed;
            li.classList.add("completed");
            renderTasks();
        });

        // Delete button
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "🗑 Delete";
        removeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            li.classList.add("fadeOut");
            setTimeout(() => {
                tasks.splice(index, 1);
                renderTasks();
                updateProgress();
            }, 400);
        });

        li.appendChild(removeBtn);
        taskList.appendChild(li);
    });
    updateProgress();
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
    const taskName = document.getElementById("taskInput").value.trim();
    if (!taskName) return alert("Task cannot be empty!");
    tasks.push({ name: taskName, completed: false });
    document.getElementById("taskInput").value = "";
    renderTasks();
});

// ====== Progress Bar ======
function updateProgress() {
    const completedTasks = tasks.filter(t => t.completed).length;
    const progress = tasks.length ? (completedTasks / tasks.length) * 100 : 0;
    document.getElementById("progressBar").style.width = progress + "%";
}

// ====== Notes ======
let notes = [];
function renderNotes() {
    const noteList = document.getElementById("noteList");
    noteList.innerHTML = "";
    notes.forEach((note, index) => {
        const li = document.createElement("li");
        li.classList.add("popIn");
        li.innerHTML = `📝 ${note}`;
        const removeBtn = document.createElement("button");
        removeBtn.textContent = "🗑 Delete";
        removeBtn.addEventListener("click", () => {
            li.classList.add("fadeOut");
            setTimeout(() => {
                notes.splice(index, 1);
                renderNotes();
            }, 400);
        });
        li.appendChild(removeBtn);
        noteList.appendChild(li);
    });
}
document.getElementById("addNoteBtn").addEventListener("click", () => {
    const noteText = document.getElementById("noteInput").value.trim();
    if (!noteText) return alert("Note cannot be empty!");
    notes.push(noteText);
    document.getElementById("noteInput").value = "";
    renderNotes();
});

// ====== Motivation ======
const quotes = [
    "Believe in yourself!",
    "You can do it!",
    "Every day is a new opportunity.",
    "Stay positive and work hard.",
    "Small steps every day lead to big results."
];
function newQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").textContent = quotes[randomIndex];
}
document.getElementById("newQuoteBtn").addEventListener("click", newQuote);
newQuote();

// ====== Theme Toggle ======
document.getElementById("themeToggle").addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
});
