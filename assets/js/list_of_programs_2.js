const content = document.getElementById("content"); //область, куда выводятся карточки программ
const textBox1 = document.getElementById("textBox1"); //поле текстового поиска
const button1 = document.getElementById("button1"); //кнопка запуска поиска
const checkButton1 = document.getElementById("checkButton1"); //чекбокс который показывает/скрывает фильтры

button1.addEventListener('click', () => { this.search(); }); //запуск поиска по нажатию кнопки
checkButton1.addEventListener('change', () => { this.checkButton1_Click(); }); //переключение чекбокса который показывает/скрывает фильтры
textBox1.addEventListener("keydown", (e) => { if(e.key === "Enter") this.search(); }); //запуск поиска по нажатию Enter в строке поиска

var programs; //список программ из БД
var statuses; //список статусов из БД
var languages; //список языков программирования из БД
var platforms;
var filters = []; //массив элементов категорий фильтрации
var langChecks = []; //массив элементов выбора языков
var statChecks = []; //массив элементов выбора статусов
var platChecks = [];
var fLanguages = []; //список выбранных языков программирования
var fStatuses = []; //список выбранных статусов
var fPlatforms = [];

fetch('data/db.json').then(r => r.json()).then(data => { //загрузка данных из БД
	programs = data.programs;
	statuses = data.statuses;
	languages = data.languages;
	platforms = data.platforms;
	create_elements(); //создание элементов фильтрации
	main();
});

function create_elements() { //создание элементов фильтрации
	const names = [["язык", "langChecks"], ["категория", "statChecks"], ["платформа", "platChecks"]]; //список категорий которые нужно создать: [<видимое имя>; <id области вставки вариантов>]
	let id = 2; //счётчик нумерации реальных id HTML элементов
	
	for(let i = 0; i < names.length; i++) { //создание элементов категорий
		const idx = i; //индекс текущей категории
		
		const checkButton = document.createElement('input'); //создание чекбокса
		checkButton.type = "checkbox";
		checkButton.id = "checkButton" + id;
		checkButton.hidden = true;
		
		const label = document.createElement('label'); //создание видимого имени чекбокса
		label.htmlFor = checkButton.id;
		label.className = "checkButtons";
		label.textContent = names[idx][0];
		
		const div = document.createElement('div'); //создание облости вставки вариантов этой категории
		div.id = names[idx][1];
		div.className = "checks";
		div.style.display = "none";
		
		const style = document.createElement('style'); //создание стиля отвечающего за изменение цвета при нажатии
		style.textContent = `#${checkButton.id}:checked + .checkButtons { background: #ffbf00; }`;
		
		checkButton.addEventListener('change', () => { this.checkButton_Click(idx); }); //добавление события нажатия которое разворачивает список вариантов категории
		
		document.head.appendChild(style); //добавление стиля в HTML документ
		filters.push([checkButton, label, div]); //добавление в массив
		
		id++;
	}
	
	id = 1; //счётчик нумерации реальных id HTML элементов
	languages.sort((a, b) => b.id - a.id); //сортировка языков от последних к старым
	languages.sort((a, b) => get_quantity(b.id) - get_quantity(a.id)); //сортировка языков по количеству программ
	languages.forEach(l => { //создание элементов выбора языков
		var checkBox = document.createElement('input'); //создание чекбокса
		checkBox.type = "checkbox";
		checkBox.id = "checkBox" + id;
		//checkBox.hidden = true;
		
		var label = document.createElement('label'); //создание подписи чекбокса
		label.htmlFor = checkBox.id;
		label.className = "check";
		label.textContent = l.name;
		
		checkBox.addEventListener('change', () => { console.log('changed', checkBox.id, checkBox.checked); this.checkBox_Click(checkBox, "lang", l.id); }); //добавление события нажатия на чекбокс
		
		langChecks.push([checkBox, label]); //добавление в массив
		
		id++;
	});
	
	statuses.forEach(s => { //создание элементов выбора статусов
		var checkBox = document.createElement('input'); //создание чекбокса
		checkBox.type = "checkbox";
		checkBox.id = "checkBox" + id;
		//checkBox.hidden = true;
		
		var label = document.createElement('label'); //создание подписи чекбокса
		label.htmlFor = checkBox.id;
		label.className = "check";
		label.textContent = s.name;
		
		checkBox.addEventListener('change', () => { console.log('changed', checkBox.id, checkBox.checked); this.checkBox_Click(checkBox, "stat", s.id); }); //добавление события нажатия на чекбокс
		
		statChecks.push([checkBox, label]); //добавление в массив
		
		id++;
	});
	
	platforms.forEach(p => { //создание элементов выбора платформы
		var checkBox = document.createElement('input'); //создание чекбокса
		checkBox.type = "checkbox";
		checkBox.id = "checkBox" + id;
		//checkBox.hidden = true;
		
		var label = document.createElement('label'); //создание подписи чекбокса
		label.htmlFor = checkBox.id;
		label.className = "check";
		label.textContent = p.name;
		
		checkBox.addEventListener('change', () => { console.log('changed', checkBox.id, checkBox.checked); this.checkBox_Click(checkBox, "plat", p.id); }); //добавление события нажатия на чекбокс
		
		platChecks.push([checkBox, label]); //добавление в массив
		
		id++;
	});
	
	//добавление вариантов в категории:
	langChecks.forEach(f => {
		const box = document.createElement("div");
		box.className = "checkBox";
		
		box.appendChild(f[0]); //добавление checkBox варианта
		box.appendChild(f[1]); //добавление label с названием варианта
		
		filters[0][2].appendChild(box);
	});
	
	statChecks.forEach(f => {
		const box = document.createElement("div");
		box.className = "checkBox";
		
		box.appendChild(f[0]); //добавление checkBox варианта
		box.appendChild(f[1]); //добавление label с названием варианта
		
		filters[1][2].appendChild(box);
	});
	
	platChecks.forEach(f => {
		const box = document.createElement("div");
		box.className = "checkBox";
		
		box.appendChild(f[0]); //добавление checkBox варианта
		box.appendChild(f[1]); //добавление label с названием варианта
		
		filters[2][2].appendChild(box);
	});
}

function main() {
	programs.sort((a, b) => new Date(b.date) - new Date(a.date)); //сортировка программ по дате создания
	
	var sPrograms = []; //группировка программ по статусам
	for(let i = 0; i < statuses.length; i++) sPrograms.push([]);
	for(let i = 0; i < programs.length; i++) sPrograms[programs[i].status-1].push(programs[i]);
	
	var html = "";
	//for(let i = 0; i < programs.length; i++) html += get_html(programs[i]);
	
	for(let i = 0; i < sPrograms.length; i++) { //отрисовка списка программ
		if(sPrograms[i].length != 0) {
			const s = statuses[i];
			html += `<h1 class="name">${s.name}</h1>`; //вывод названий статусов
			html += `<div class="category">`;
			for(let j = 0; j < sPrograms[i].length; j++) html += get_html(sPrograms[i][j]); //вывод картачек программ
			html += `</div>`;
		}
	}
	
	content.innerHTML = html; //вставка разметки в HTML документ
}

function checkButton1_Click() { //переключение чекбокса который показывает/скрывает фильтры
	const divFilters = document.getElementById("filters");
	if(checkButton1.checked) {
		filters.forEach(f => {
			divFilters.appendChild(f[0]); //добавление checkButton категории
			divFilters.appendChild(f[1]); //добавление label с названием категории
			divFilters.appendChild(f[2]); //добавление div который область для вставки вариантов
			//divFilters.innerHTML += `<br>`;
		});
		//if()
	} else divFilters.innerHTML = "";  //иначе удалить содержимое области вставки
}

function checkButton_Click(id) { //разворачивание/свёртка списка вариантов категории
	const div = filters[id][2]; //взятие области для вставки вариантов 
	
	if(filters[id][0].checked) div.style.display = "";
	else div.style.display = "none";
	
	/*if(filters[id][0].checked) {
		var fs = []; //универсальный массив элементов вариантов
		if(id == 0) { //проверка если языки
			fs = langChecks;
			fs.forEach(f => {
				let i;
				languages.forEach(l => { if(f[1].textContent == l.name) { i = l.id; } });
				f[0].addEventListener('change', () => { console.log('changed', f[0].id, f[0].checked); this.checkBox_Click(f[0], "lang", i); });
			});
		}
		if(id == 1) { //проверка если статусы
			fs = statChecks;
			fs.forEach(f => {
				let i;
				statuses.forEach(s => { if(f[1].textContent == s.name) { i = s.id; } });
				f[0].addEventListener('change', () => { console.log('changed', f[0].id, f[0].checked); this.checkBox_Click(f[0], "stat", i); });
			});
		}
		
		fs.forEach(f => {
			div.innerHTML += `<div class="checkBox">`;
			div.appendChild(f[0]); //добавление checkBox варианта
			div.appendChild(f[1]); //добавление label с названием варианта
			div.innerHTML += `</div>`;
		});
		
		if(id == 0) { //проверка если языки
			fs = langChecks;
			fs.forEach(f => {
				let i;
				languages.forEach(l => { if(f[1].textContent == l.name) { i = l.id; } });
				f[0].addEventListener('change', () => { console.log('changed', f[0].id, f[0].checked); this.checkBox_Click(f[0], "lang", i); });
			});
		}
		if(id == 1) { //проверка если статусы
			fs = statChecks;
			fs.forEach(f => {
				let i;
				statuses.forEach(s => { if(f[1].textContent == s.name) { i = s.id; } });
				f[0].addEventListener('change', () => { console.log('changed', f[0].id, f[0].checked); this.checkBox_Click(f[0], "stat", i); });
			});
		}
	} else div.innerHTML = ""; //иначе удалить содержимое области вставки*/
}

function checkBox_Click(e, fType, id) { //нажатие на чекбокс
	if(e.checked) { //добавление id варианта в список выбранных
		//textBox1.value += id;
		if(fType == "lang") fLanguages.push(id);
		if(fType == "stat") fStatuses.push(id);
		if(fType == "plat") fPlatforms.push(id);
		
	} else { //удаление id вариатна из списка выбранных
		if(fType == "lang") fLanguages = fLanguages.filter(x => x !== id);
		if(fType == "stat") fStatuses = fStatuses.filter(x => x !== id);
		if(fType == "plat") fPlatforms = fPlatforms.filter(x => x !== id);
		
	}
	
	search();
}

function search() { //алгоритм поиска
	content.innerHTML = `<h1 class="name">Загрузка...</h1>`; //добавление заглушки на время обработки запроса
	const request = textBox1.value; //текст запроса
	if(request == "" && fLanguages.length == 0 && fStatuses.length == 0 && fPlatforms.length == 0) { //если задан пустой запрос без фильтров
		main();
		return;
	}
	
	var words = []; //список слов в тексте запроса
	var word = ""; 
	for(let i = 0; i < request.length; i++) { //разделение запроса на слова
		if(request[i] != ' ') word += request[i];
		else {
			if(word != "") words.push(word);
			word = "";
		}
	}
	if(word != "") words.push(word); //аккуратное завершение алгоритма разбиения 
	word = "";
	if(words.length == 0 && fLanguages.length == 0 && fStatuses.length == 0 && fPlatforms.length == 0) {
		content.innerHTML = `<h1 class="name">Задан пустой запрос!</h1>`;
		return;
	} 
	
	var priority = []; for(let i = 0; i < words.length; i++) priority.push([[], [], [], []]); //создание структуры приоритетной сортировки результатов запроса
	let quantity = 0; //общий счётчик найденых программ
	
	var progs = []; //список программ пропущенных через фильтры
	if(fLanguages.length == 0 && fStatuses.length == 0 && fPlatforms.length == 0) progs = programs; //если фильтров нет то берутся все программы
	else {
		let quantity1 = 0; //счётчик программ прошедших через фильтрацию
		
		for(let i = 0; i < programs.length; i++) {
			const p = programs[i];
			let match1 = false; if(fStatuses.length == 0) match1 = true; //совпадение по статусу
			let match2 = false; if(fLanguages.length == 0) match2 = true; //совпадение по языку программирования
			let match3 = false; if(fPlatforms.length == 0) match3 = true; //!
			for(let j = 0; j < fStatuses.length && !match1; j++) if(p.status === fStatuses[j]) match1 = true; //проверка на совпадение статуса
			for(let j = 0; j < fPlatforms.length && !match3 && match1; j++) for(let k = 0; k < p.platform.length && !match3; k++) if(p.platform[k] === fPlatforms[j]) { 
				match3 = true;
			}
			for(let j = 0; j < fLanguages.length && !match2 && match1 && match3; j++) for(let k = 0; k < p.language.length && !match2; k++) if(p.language[k] === fLanguages[j]) { //проверка на совпадение языка
				progs.push(p);
				match2 = true;
				quantity1++;
			}
			if(match1 == true && match3 == true && fLanguages.length == 0) { //если фильтр по языкам программирования отключён
				progs.push(p);
				match2 = true;
				quantity1++;
			}
		}
			
		if(quantity1 == 0) {
			content.innerHTML = `<h2 class="name">Не удалось ничего найти 😔</h2>`;
			return;
		}
		
		if(words.length == 0) { //если запрос пустой но есть фильтры
			progs.sort((a, b) => new Date(b.date) - new Date(a.date)); //сортировка результата по дате создания
			progs.sort((a, b) => a.status - b.status); //сортировка результата по статусу
			
			var html = ""; //отрисовка результатов поиска:
			
			html += `<h2 class="name">Результаты поиска (${quantity1}):</h2>`; 
			html += `<div class="category">`;
			for(let i = 0; i < progs.length; i++)
				html += get_html(progs[i]); //отрисовка карточки программы
			html += `</div>`;
			
			content.innerHTML = html; //добавление разметки резальтатов поиска в HTML документ
			return;
		}
	}
	
	for(let i = 0; i < progs.length; i++) {
		const p = progs[i];
		let matchs = [0, 0, 0, 0]; //счётчик совпадений по приоритету в порядке совпадений по: имени, id, смайлику, описанию
		for(let j = 0; j < words.length; j++) {
			if(it_match(words[j], p.name)) matchs[0]++; //поиск совпадений слов по имени программы
			else if(it_match(words[j], p.id)) matchs[1]++; //поиск совпадений слов по id программы
			else if(it_match(words[j], p.smiley)) matchs[2]++; //поиск совпадений слов по смайлику программы
			else if(it_match(words[j], p.description)) matchs[3]++; //поиск совпадений слов по описанию программы
		}
		if(matchs[0] > 0) { //если есть совпадания по имени
			priority[priority.length - matchs[0]][0].push(p); //вставка программы в структуру приоритета в позицию в топе обратную количеству совпавших слов
			quantity++;
		} else if(matchs[1] > 0) { //если есть совпадания по id
			priority[priority.length - matchs[1]][1].push(p); //аналогично matchs[0] и далее так-же
			quantity++;
		} else if(matchs[2] > 0) { //если есть совпадания по смайлику
			priority[priority.length - matchs[2]][2].push(p);
			quantity++;
		} else if(matchs[3] > 0) { //если есть совпадания по описанию
			priority[priority.length - matchs[3]][3].push(p);
			quantity++;
		}
	}
	if(quantity == 0) {
		content.innerHTML = `<h2 class="name">Не удалось ничего найти 😔</h2>`;
		return;
	}
	
	var html = ""; //отрисовка результатов поиска:
	
	html += `<h2 class="name">Результаты поиска (${quantity}):</h2>`; 
	html += `<div class="category">`;
	for(let i = 0; i < priority.length; i++) //проход по топу по количеству совпавших слов
		for(let j = 0; j < priority[i].length; j++) //проход по видам данных по которым были найдены совпадения
			for(let k = 0; k < priority[i][j].length; k++) //проход по каждой программе в списке
				html += get_html(priority[i][j][k]); //отрисовка карточки программы
	html += `</div>`;
	
	content.innerHTML = html; //добавление разметки резальтатов поиска в HTML документ
}

function get_quantity(id) { //вычисление количества программ на языке по id языка
	let quantity = 0;
	programs.forEach(p => {
		p.language.forEach(lid => { if(lid == id) quantity++; });
	});
	return quantity;
}

function it_match(word, fieldValue) {
	word = word.toLowerCase(); //перевод всех букв слова из запроса в строчные
	fieldValue = fieldValue.toLowerCase(); //перевод всех букв текстовой переменной данных о программе в строчные
	for(let i = 0; i + word.length - 1 < fieldValue.length; i++) { //посимвольный поиск слова в тексте
		let match = true;
		for(let j = 0; j < word.length && match; j++) if(word[j] != fieldValue[i+j]) match = false; //перебор по всем символам в слове совпадает ли j-ый символ слова в i-ой позиции с текстовой переменной данных о программе
		if(match == true) return true; //если нашлось одно полное совпадение слова
	}
	return false; //если ничего не совпало
}

function get_html(p) { //сборка картачки программы
	var html = "";
	html += `<a href="program.html?id=${p.id}" class="card">`; //ссылка на страницу программы
	if(p.screenshot)
	    html += `<img src="${p.screenshot}" class="screenshot">`; //скриншот открытой программы
	else
	    html += `<img src="${p.icon}" class="screenshot">`; //иконка если скриншота нет
	html += `    <div>`;
	if(p.icon) 
	    html += `    <img src="${p.icon}" class="icon">`; //иконка программы
	html += `        <h3>${p.name}</h3>`; //название программы
	html += `    </div>`;
	html += `</a>`;
	return html;
}