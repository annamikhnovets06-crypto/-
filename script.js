const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask() {
    // проверка на пустую строку или строку из одних пробелов
    if (inputBox.value.trim() === "") {
        alert("Пожалуйста, введите задачу!");
        return;
    }

    //прочитать содержимое input
    let inputBoxValue = inputBox.value;

    //добавить элемент списка li в ul
    let li = document.createElement("li");
    li.innerHTML = inputBoxValue;

    let span = document.createElement("span");
    span.innerHTML = "&#x2717";

    li.appendChild(span);
    listContainer.appendChild(li);

    inputBox.value = "";
    storeToDoList();
}
// массив случайных фраз для поздравлений
const congratulations = [
    "Отлично! Так держать!",
    "Ещё одна задача готова!",
    "Вы продуктивны!",
    "Так держать!",
    "Отличная работа!",
    "Прогресс есть!",
    "Молодец!",
    "Вы на высоте!"
];

// показ уведомления
function showToast(message) {
    const oldToast = document.querySelector(".toast-notification");
    if (oldToast) oldToast.remove();

    const toast = document.createElement("div");
    toast.className = "toast-notification";
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add("show"), 10);
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => toast.remove(), 300);
    }, 1500);
}
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        const wasChecked = e.target.classList.contains("checked");
        e.target.classList.toggle("checked");
        if (!wasChecked && e.target.classList.contains("checked")) {
            const randomIndex = Math.floor(Math.random() * congratulations.length);
            showToast(congratulations[randomIndex]);
        }  
        storeToDoList();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        storeToDoList();
    }
}, false);

function storeToDoList() {
    localStorage.setItem("to-do-list", listContainer.innerHTML);
}

function restoreToDoList() {
    listContainer.innerHTML = localStorage.getItem("to-do-list");
}

restoreToDoList();