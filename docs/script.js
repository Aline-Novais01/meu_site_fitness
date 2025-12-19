let selectedDay = null;

function showTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).style.display = 'block';
    event.currentTarget.classList.add('active');
    if(tabId === 'fitness') generateCalendar();
}

function generateCalendar() {
    const grid = document.getElementById('calendar-grid');
    grid.innerHTML = '';
    for (let i = 1; i <= 31; i++) {
        const day = document.createElement('div');
        day.className = 'calendar-day';
        if (localStorage.getItem(`fit-${i}`)) day.classList.add('has-data');
        day.innerText = i;
        day.onclick = () => {
            selectedDay = i;
            document.getElementById('registro-dia').style.display = 'block';
            document.getElementById('data-selecionada').innerText = `Registros do Dia ${i}`;
            const data = JSON.parse(localStorage.getItem(`fit-${i}`)) || { treino: '', receita: '' };
            document.getElementById('input-treino').value = data.treino;
            document.getElementById('input-receita').value = data.receita;
        };
        grid.appendChild(day);
    }
}

function saveFitnessData() {
    const data = {
        treino: document.getElementById('input-treino').value,
        receita: document.getElementById('input-receita').value
    };
    localStorage.setItem(`fit-${selectedDay}`, JSON.stringify(data));
    alert("Dados salvos no seu diário!");
    generateCalendar();
}

function addTask() {
    const val = document.getElementById('taskInput').value;
    if (val) {
        const li = document.createElement('li');
        li.innerText = val;
        li.style.textAlign = 'left';
        li.style.padding = '5px';
        document.getElementById('taskList').appendChild(li);
        document.getElementById('taskInput').value = '';
    }
}