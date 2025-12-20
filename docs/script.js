let selectedDay = null;

// TAREFAS
function addTask() {
    const input = document.getElementById('taskInput');
    if (!input.value) return;
    const taskList = document.getElementById('taskList');
    const li = document.createElement('li');
    li.className = 'task-item';
    li.innerHTML = `<input type="checkbox" onchange="toggleTask(this)"> <span>${input.value}</span>`;
    taskList.appendChild(li);
    input.value = '';
}

function toggleTask(checkbox) {
    checkbox.parentElement.classList.toggle('done');
}

// ÁGUA
let water = 0;
function changeWater(val) {
    water = Math.max(0, water + val);
    document.getElementById('water-count').innerText = water;
}

// CALENDÁRIOS POR CATEGORIA
function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).style.display = 'block';
    event.currentTarget.classList.add('active');
    if(tabId === 'calendario') generateCalendar();
}

function generateCalendar() {
    const category = document.getElementById('categorySelect').value;
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    for (let i = 1; i <= 31; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        const savedData = JSON.parse(localStorage.getItem(`${category}-${i}`));
        if (savedData && savedData.done) day.classList.add('completed');
        day.innerText = i;
        day.onclick = () => openDay(i, category);
        grid.appendChild(day);
    }
}

function openDay(dia, cat) {
    selectedDay = dia;
    document.getElementById('registro-dia').style.display = 'block';
    document.getElementById('data-selecionada').innerText = `${cat.toUpperCase()} - Dia ${dia}`;
    const data = JSON.parse(localStorage.getItem(`${cat}-${dia}`)) || { done: false, note: '' };
    document.getElementById('dayDone').checked = data.done;
    document.getElementById('input-detalhes').value = data.note;
}

function saveDayData() {
    const category = document.getElementById('categorySelect').value;
    const data = {
        done: document.getElementById('dayDone').checked,
        note: document.getElementById('input-detalhes').value
    };
    localStorage.setItem(`${category}-${selectedDay}`, JSON.stringify(data));
    alert("Salvo!");
    generateCalendar();
}