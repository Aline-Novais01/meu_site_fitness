let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let currentCategory = "treino";
let selectedDateKey = null;

window.onload = () => {
    loadCategories();
    loadTasks();
    loadRecipes();
    updateWaterDisplay();
    renderCalendar();
};

// --- CATEGORIAS COM X ---
function loadCategories() {
    const container = document.getElementById('categoryList');
    let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
    container.innerHTML = '';

    savedCats.forEach(cat => {
        const div = document.createElement('div');
        div.className = `cat-item ${cat.toLowerCase() === currentCategory ? 'active' : ''}`;
        div.innerHTML = `
            <span onclick="selectCategory('${cat.toLowerCase()}')">${cat}</span>
            <span class="delete-cat-x" onclick="deleteCategory('${cat}')">×</span>
        `;
        container.appendChild(div);
    });
}

function selectCategory(cat) {
    currentCategory = cat;
    loadCategories();
    renderCalendar();
}

function addNewCategory() {
    const newCat = prompt("Nome da nova categoria:");
    if (newCat && newCat.trim() !== "") {
        let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
        savedCats.push(newCat.trim());
        localStorage.setItem('customCategories', JSON.stringify(savedCats));
        currentCategory = newCat.trim().toLowerCase();
        loadCategories();
        renderCalendar();
    }
}

function deleteCategory(catName) {
    let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
    if (savedCats.length <= 1) return alert("Mantenha pelo menos uma categoria!");
    
    if (confirm(`Excluir "${catName}"?`)) {
        const updated = savedCats.filter(c => c !== catName);
        localStorage.setItem('customCategories', JSON.stringify(updated));
        if (currentCategory === catName.toLowerCase()) currentCategory = updated[0].toLowerCase();
        loadCategories();
        renderCalendar();
    }
}

// --- CALENDÁRIO ---
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const monthDisplay = document.getElementById('monthDisplay');
    grid.innerHTML = '';
    
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    
    monthDisplay.innerText = `${months[currentMonth]} ${currentYear}`;

    for (let i = 0; i < firstDay; i++) grid.appendChild(document.createElement('div'));

    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        const dateKey = `${currentYear}-${currentMonth}-${day}`;
        const data = JSON.parse(localStorage.getItem(`${currentCategory}-${dateKey}`));
        
        if (data?.status === 'done') dayEl.classList.add('completed');
        if (data?.status === 'fail') dayEl.classList.add('failed');

        dayEl.innerText = day;
        dayEl.onclick = () => openDay(dateKey, day);
        grid.appendChild(dayEl);
    }
}

function openDay(key, day) {
    selectedDateKey = key;
    document.getElementById('registro-dia').style.display = 'block';
    document.getElementById('data-selecionada').innerText = `Dia ${day} - ${currentCategory.toUpperCase()}`;
    const data = JSON.parse(localStorage.getItem(`${currentCategory}-${key}`)) || { status: 'none', note: '' };
    document.getElementById('dayStatus').value = data.status;
    document.getElementById('input-detalhes').value = data.note;
}

function saveDayData() {
    const data = { status: document.getElementById('dayStatus').value, note: document.getElementById('input-detalhes').value };
    localStorage.setItem(`${currentCategory}-${selectedDateKey}`, JSON.stringify(data));
    renderCalendar();
    alert("Salvo!");
}

function changeMonth(val) {
    currentMonth += val;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    else if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
}

// --- ÁGUA ---
let waterCount = parseInt(localStorage.getItem('waterCount')) || 0;
function changeWater(val) {
    waterCount = Math.max(0, waterCount + val);
    localStorage.setItem('waterCount', waterCount);
    updateWaterDisplay();
}
function updateWaterDisplay() {
    document.getElementById('water-count').innerText = waterCount;
    document.getElementById('water-ml').innerText = waterCount * 250;
}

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
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    const tasks = JSON.parse(localStorage.getItem('myTasks')) || [];
    tasks.forEach((t, i) => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.style = "display:flex; justify-content:space-between; background:#fff; margin-bottom:5px; padding:8px; border-radius:5px;";
        li.innerHTML = `<span>${t.text}</span> <button onclick="deleteTask(${i})" style="border:none; background:red; color:white; border-radius:3px; cursor:pointer;">🗑️</button>`;
        list.appendChild(li);
    });
}
function deleteTask(i) {
    const t = JSON.parse(localStorage.getItem('myTasks'));
    t.splice(i, 1);
    localStorage.setItem('myTasks', JSON.stringify(t));
    loadTasks();
}

// --- RECEITAS ---
function addRecipe() {
    const title = document.getElementById('recipeTitle').value;
    const ingredients = document.getElementById('recipeIngredients').value;
    if (!title || !ingredients) return alert("Preencha tudo!");
    const recipes = JSON.parse(localStorage.getItem('myRecipes')) || [];
    recipes.push({ title, ingredients });
    localStorage.setItem('myRecipes', JSON.stringify(recipes));
    document.getElementById('recipeTitle').value = '';
    document.getElementById('recipeIngredients').value = '';
    loadRecipes();
}
function loadRecipes() {
    const container = document.getElementById('postit-container');
    container.innerHTML = '';
    const recipes = JSON.parse(localStorage.getItem('myRecipes')) || [];
    recipes.forEach((r, i) => {
        const div = document.createElement('div');
        div.className = 'postit';
        div.innerHTML = `<span class="delete-postit" onclick="deleteRecipe(${i})">✖</span><strong>${r.title}</strong><p style="font-size:0.7rem;">${r.ingredients}</p>`;
        container.appendChild(div);
    });
}
function deleteRecipe(i) {
    const r = JSON.parse(localStorage.getItem('myRecipes'));
    r.splice(i, 1);
    localStorage.setItem('myRecipes', JSON.stringify(r));
    loadRecipes();
}

// --- ABAS ---
function showTab(id) {
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).style.display = 'block';
    event.currentTarget.classList.add('active');
}