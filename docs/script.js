let currentMonth = new Date().getMonth();
let currentYear = new Date().getFullYear();
let selectedDateKey = null;

// Função que inicia tudo ao abrir a página
window.onload = () => {
    loadTasks();
    loadRecipes();
    loadCategories(); // Carrega suas categorias personalizadas
    updateWaterDisplay();
    renderCalendar();
};

// --- ÁGUA (250ml) ---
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

// --- CATEGORIAS PERSONALIZADAS ---
let lastSelectedCategory = "treino";

function loadCategories() {
    const select = document.getElementById('categorySelect');
    let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
    
    select.innerHTML = '';

    // Opção de exclusão (sempre no topo para facilitar)
    const delOpt = document.createElement('option');
    delOpt.value = "DELETE_CURRENT";
    delOpt.innerText = "🗑️ Excluir Categoria Selecionada";
    select.appendChild(delOpt);

    // Linha divisória
    const sep = document.createElement('option');
    sep.disabled = true;
    sep.innerText = "──────────";
    select.appendChild(sep);

    // Renderiza as categorias reais
    savedCats.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat.toLowerCase();
        opt.innerText = cat.charAt(0).toUpperCase() + cat.slice(1);
        // Mantém a categoria anterior selecionada
        if (opt.value === lastSelectedCategory) opt.selected = true;
        select.appendChild(opt);
    });

    // Opção para Adicionar nova
    const addOpt = document.createElement('option');
    addOpt.value = "ADD_NEW";
    addOpt.innerText = "➕ Adicionar Nova Categoria";
    select.appendChild(addOpt);
}

function handleCategoryChange() {
    const select = document.getElementById('categorySelect');
    let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
    const val = select.value;

    if (val === "ADD_NEW") {
        const newCat = prompt("Digite o nome da nova categoria:");
        if (newCat && newCat.trim() !== "") {
            const cleanName = newCat.trim();
            savedCats.push(cleanName);
            localStorage.setItem('customCategories', JSON.stringify(savedCats));
            lastSelectedCategory = cleanName.toLowerCase();
            loadCategories();
        } else {
            select.value = lastSelectedCategory;
        }
    } 
    else if (val === "DELETE_CURRENT") {
        if (savedCats.length <= 1) {
            alert("Você não pode excluir todas as categorias! 🌸");
            select.value = lastSelectedCategory;
            return;
        }

        const confirmDel = confirm(`Deseja mesmo excluir a categoria "${lastSelectedCategory.toUpperCase()}"?`);
        if (confirmDel) {
            // Filtra a lista removendo a que estava selecionada
            const updatedCats = savedCats.filter(c => c.toLowerCase() !== lastSelectedCategory);
            localStorage.setItem('customCategories', JSON.stringify(updatedCats));
            // Define a nova categoria ativa como a primeira da lista que sobrou
            lastSelectedCategory = updatedCats[0].toLowerCase();
            loadCategories();
            alert("Categoria removida! 👍");
        } else {
            select.value = lastSelectedCategory;
        }
    } 
    else {
        // Se for uma categoria normal, atualiza qual foi a última selecionada
        lastSelectedCategory = val;
    }
    
    renderCalendar();
}

function handleCategoryChange() {
    const select = document.getElementById('categorySelect');
    let savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
    
    // Valor que estava selecionado antes de clicar nas opções de editar
    const currentVal = select.value;

    if (currentVal === "ADD_NEW") {
        const newCat = prompt("Qual o nome da nova categoria? ✨");
        if (newCat && newCat.trim() !== "") {
            savedCats.push(newCat.trim());
            localStorage.setItem('customCategories', JSON.stringify(savedCats));
            loadCategories();
            select.value = newCat.trim().toLowerCase();
        } else {
            loadCategories(); // Volta ao normal se cancelar
        }
    } 
    else if (currentVal === "DELETE_CURRENT") {
        // Pega o nome da primeira categoria da lista (a que costuma estar visível)
        const catName = savedCats[0]; 
        
        if (savedCats.length <= 1) {
            alert("Você precisa ter pelo menos uma categoria! 🌸");
            loadCategories();
            return;
        }

        if (confirm(`Tem certeza que deseja excluir a categoria "${catName}"?`)) {
            const updatedCats = savedCats.filter(c => c !== catName);
            localStorage.setItem('customCategories', JSON.stringify(updatedCats));
            loadCategories();
            alert("Removido com sucesso! 👍");
        } else {
            loadCategories();
        }
    }
    
    renderCalendar();
}

function handleCategoryChange() {
    const select = document.getElementById('categorySelect');
    const savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];

    if (select.value === "ADD_NEW") {
        const newCat = prompt("Nome da nova categoria:");
        if (newCat) {
            savedCats.push(newCat);
            localStorage.setItem('customCategories', JSON.stringify(savedCats));
            loadCategories();
            select.value = newCat.toLowerCase();
        }
    } else if (select.value === "DELETE_CURRENT") {
        const catToDelete = prompt("Digite o nome da categoria que deseja excluir para confirmar:");
        if (catToDelete) {
            const updatedCats = savedCats.filter(c => c.toLowerCase() !== catToDelete.toLowerCase());
            localStorage.setItem('customCategories', JSON.stringify(updatedCats));
            loadCategories();
            alert("Categoria removida! 👍");
        }
    }
    renderCalendar();
}
function handleCategoryChange() {
    const select = document.getElementById('categorySelect');
    if (select.value === "ADD_NEW") {
        const newCat = prompt("Qual o nome da nova categoria? (ex: Academia)");
        if (newCat) {
            const savedCats = JSON.parse(localStorage.getItem('customCategories')) || ["treino", "estudo", "leitura"];
            savedCats.push(newCat);
            localStorage.setItem('customCategories', JSON.stringify(savedCats));
            loadCategories();
            select.value = newCat.toLowerCase();
        } else {
            select.value = "treino";
        }
    }
    renderCalendar();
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
        li.className = `task-item ${t.done ? 'done' : ''}`;
        li.innerHTML = `<input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${i})">
                        <span class="task-text">${t.text}</span>
                        <button class="delete-btn" onclick="deleteTask(${i})">🗑️</button>`;
        list.appendChild(li);
    });
}
function toggleTask(i) {
    const t = JSON.parse(localStorage.getItem('myTasks'));
    t[i].done = !t[i].done;
    localStorage.setItem('myTasks', JSON.stringify(t));
    loadTasks();
}
function deleteTask(i) {
    const t = JSON.parse(localStorage.getItem('myTasks'));
    t.splice(i, 1);
    localStorage.setItem('myTasks', JSON.stringify(t));
    loadTasks();
}

// --- CALENDÁRIO REAL ---
function renderCalendar() {
    const grid = document.getElementById('calendar-grid');
    const monthDisplay = document.getElementById('monthDisplay');
    if (!grid || !monthDisplay) return;

    grid.innerHTML = '';
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const monthsNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
    
    monthDisplay.innerText = `${monthsNames[currentMonth]} ${currentYear}`;
    const category = document.getElementById('categorySelect').value;

    for (let i = 0; i < firstDay; i++) { grid.appendChild(document.createElement('div')); }

    for (let day = 1; day <= daysInMonth; day++) {
        const dayEl = document.createElement('div');
        dayEl.className = 'calendar-day';
        const dateKey = `${currentYear}-${currentMonth}-${day}`;
        const data = JSON.parse(localStorage.getItem(`${category}-${dateKey}`));
        
        if (data?.status === 'done') dayEl.classList.add('completed');
        if (data?.status === 'fail') dayEl.classList.add('failed');
        
        dayEl.innerText = day;
        dayEl.onclick = () => openDay(dateKey, day, category);
        grid.appendChild(dayEl);
    }
}
function changeMonth(val) {
    currentMonth += val;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
}
function openDay(key, day, cat) {
    selectedDateKey = key;
    document.getElementById('registro-dia').style.display = 'block';
    document.getElementById('data-selecionada').innerText = `Dia ${day} - ${cat.toUpperCase()}`;
    const data = JSON.parse(localStorage.getItem(`${cat}-${key}`)) || { status: 'none', note: '' };
    document.getElementById('dayStatus').value = data.status;
    document.getElementById('input-detalhes').value = data.note;
}
function saveDayData() {
    const cat = document.getElementById('categorySelect').value;
    const data = { status: document.getElementById('dayStatus').value, note: document.getElementById('input-detalhes').value };
    localStorage.setItem(`${cat}-${selectedDateKey}`, JSON.stringify(data));
    renderCalendar();
    alert("Salvo com sucesso! ✨");
}

// --- RECEITAS (POST-ITS) ---
function addRecipe() {
    const title = document.getElementById('recipeTitle').value;
    const ingredients = document.getElementById('recipeIngredients').value;
    
    if (!title || !ingredients) {
        alert("Preencha o nome da receita e os ingredientes! 🌸");
        return;
    }

    const recipes = JSON.parse(localStorage.getItem('myRecipes')) || [];
    recipes.push({ title, ingredients });
    localStorage.setItem('myRecipes', JSON.stringify(recipes));
    
    document.getElementById('recipeTitle').value = '';
    document.getElementById('recipeIngredients').value = '';
    loadRecipes();
}

function loadRecipes() {
    const container = document.getElementById('postit-container');
    if (!container) return;
    container.innerHTML = '';
    
    const recipes = JSON.parse(localStorage.getItem('myRecipes')) || [];
    
    recipes.forEach((r, i) => {
        const div = document.createElement('div');
        div.className = 'postit';
        div.innerHTML = `
            <span class="delete-postit" onclick="deleteRecipe(${i})">✖</span>
            <strong style="display: block; margin-bottom: 5px; border-bottom: 1px solid rgba(0,0,0,0.1);">${r.title}</strong>
            <p style="font-size: 0.85rem; white-space: pre-wrap; margin: 0;">${r.ingredients}</p>
        `;
        container.appendChild(div);
    });
}

function deleteRecipe(i) {
    if(confirm("Deseja apagar esta receita? 🗑️")) {
        const r = JSON.parse(localStorage.getItem('myRecipes'));
        r.splice(i, 1);
        localStorage.setItem('myRecipes', JSON.stringify(r));
        loadRecipes();
    }
}

// --- NAVEGAÇÃO ---
function showTab(id) {
    document.querySelectorAll('.tab-content').forEach(t => t.style.display = 'none');
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(id).style.display = 'block';
    event.currentTarget.classList.add('active');
}