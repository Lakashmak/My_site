class Folder {
	constructor(name) {
		this.name = name;
		this.content = [];
	}
}

const content = document.getElementById("content"); //область вставки

var programs;
var struct;

fetch('data/db.json').then(r => r.json()).then(data => { //загрузка данных из БД
	programs = data.programs;
	main();
});

function main() {
	struct = new Folder("root");
	
	for(let i = 0; i < programs.length; i++) {
		const p = programs[i];
		var str = p.location;
		var route = [];
		var name = "";
		if(str != undefined) for(let j = 0; j < str.length; j++) {
			if(str[j] != '/') { if(str[j] != "'") name += str[j]; }
			else if(name != "") {
				route.push(name);
				name = "";
			}
		}
		if(name != "") route.push(name);
		
		var lastFolder = struct;
		for(let j = 0; j < route.length; j++) {
			let found = false;
			for(let k = 0; k < lastFolder.content.length; k++) {
				if(route[j] == lastFolder.content[k].name) {
					lastFolder = lastFolder.content[k];
					found = true;
					k = lastFolder.content.length;
				}
			}
			if(!found) {
				lastFolder.content.push(new Folder(route[j]));
				lastFolder = lastFolder.content[lastFolder.content.length-1];
			}
		}
		if(str != undefined)lastFolder.content.push(new Folder(p.name));
	}
	
	var html = "";
	var currentRoute = [struct];
	
	while(currentRoute.length > 0) {
		var str = "";
		for(let i = 2; i < currentRoute.length; i++) str += "├ ";
		if(currentRoute[currentRoute.length-1].name != "root") str += currentRoute[currentRoute.length-1].name;
		html += `<p>${str}</p>`;
		
		/*let id = false;
		for(let i = 0; i < currentRoute[currentRoute.length-1].content.length; i++) 
			if(currentRoute[currentRoute.length-1].content[i].name == last.name)
				if(i+1 < currentRoute[currentRoute.length-1].content.length) id = i+1;*/
		
		if(currentRoute[currentRoute.length-1].content.length > 0) {
			currentRoute.push(currentRoute[currentRoute.length-1].content[0]);
		} else {
			let id = false;
			while(!id && currentRoute.length > 0) { //если бы id мог принимать значение = 0, то алгоритм бы мог сломаться ведь в JS 0 равносилен значению false
				var last = currentRoute.pop();
				
				if(currentRoute.length <= 0) break;
				
				for(let i = 0; i < currentRoute[currentRoute.length-1].content.length; i++) 
					if(currentRoute[currentRoute.length-1].content[i].name == last.name)
						if(i+1 < currentRoute[currentRoute.length-1].content.length) id = i+1;
			}
			if(id !== false) currentRoute.push(currentRoute[currentRoute.length-1].content[id]);
		}
	}
	//html += `<h1>✓</h1>`;
	
	content.innerHTML = html;
}