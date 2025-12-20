let selectedDay = null;

// CARREGAR DADOS AO INICIAR
window.onload = () => {
    loadTasks();
    updateWaterDisplay();
};

// --- TAREFAS ---
function addTask() {
    const input = document.getElementById('taskInput');
    if (!input.value) return;
    const tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
    tasks.push({ text: input.value, done: false });
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    input.value = '';
    loadTasks();
}

function loadTasks() {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    const tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.done ? 'done' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTask(${index})">
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})">X</button>
        `;
        taskList.appendChild(li);
    });
}

function toggleTask(index) {
    const tasks = JSON.parse(localStorage.getItem('myTasks'));
    tasks[index].done = !tasks[index].done;
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    loadTasks();
}

function deleteTask(index) {
    const tasks = JSON.parse(localStorage.getItem('myTasks'));
    tasks.splice(index, 1);
    localStorage.setItem('myTasks', JSON.stringify(tasks));
    loadTasks();
}

// --- ÁGUA (250ml) ---
let waterCount = parseInt(localStorage.getItem('waterCount')) || 0;
function changeWater(val) {
    waterCount = Math.max(0, waterCount + val);
    localStorage.setItem('waterCount', waterCount);
    updateWaterDisplay();
}

function updateWaterDisplay() {
    const mlElement = document.getElementById('water-ml'); // Verifica se o ID é este
    const countElement = document.getElementById('water-count');
    
    if (mlElement && countElement) {
        countElement.innerText = waterCount;
        mlElement.innerText = waterCount * 250; // Faz o cálculo de 250ml
    }
}

// --- CALENDÁRIO ---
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
        const data = JSON.parse(localStorage.getItem(`${category}-${i}`));
        if (data) {
            if (data.status === 'done') day.classList.add('completed');
            if (data.status === 'fail') day.classList.add('failed');
        }
        day.innerText = i;
        day.onclick = () => openDay(i, category);
        grid.appendChild(day);
    }
}

function openDay(dia, cat) {
    selectedDay = dia;
    document.getElementById('registro-dia').style.display = 'block';
    document.getElementById('data-selecionada').innerText = `${cat.toUpperCase()} - Dia ${dia}`;
    const data = JSON.parse(localStorage.getItem(`${cat}-${dia}`)) || { status: 'none', note: '' };
    document.getElementById('dayStatus').value = data.status;
    document.getElementById('input-detalhes').value = data.note;
}

function saveDayData() {
    const category = document.getElementById('categorySelect').value;
    const statusValue = document.getElementById('dayStatus').value;
    const noteValue = document.getElementById('input-detalhes').value;

    if (!selectedDay) {
        alert("Por favor, clique em um dia do calendário primeiro!");
        return;
    }

    const data = {
        status: statusValue,
        note: noteValue
    };

    // Salva no LocalStorage
    localStorage.setItem(`${category}-${selectedDay}`, JSON.stringify(data));
    
    alert("Salvo com sucesso!");
    generateCalendar(); // Atualiza as cores (verde/vermelho) imediatamente
}