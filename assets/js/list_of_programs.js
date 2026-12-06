const webLinks = document.getElementById("webLinks");
const androidLinks = document.getElementById("androidLinks");
const windowsLinks = document.getElementById("windowsLinks");

var programs;
var platforms;

fetch('data/db.json').then(r => r.json()).then(data => {
	programs = data.programs;
	platforms = data.platforms;
	main();
});

function main() {
	var webProgs = [];
	var androProgs = [];
	var winProgs = [];
	var lastProgs = [];
	
	programs.sort((a, b) => new Date(b.date) - new Date(a.date)); //сортировка программ по дате и статусу
	programs.sort((a, b) => a.status - b.status);
	
	programs.forEach(p => {
		if(p.link != null && p.exception === null) { //p.posted
			if(p.platform.includes(2)) webProgs.push(p);
			if(p.platform.includes(3)) androProgs.push(p);
			if(p.platform.includes(1)) winProgs.push(p);
		} else if(p.link != null) lastProgs.push(p);
	});
	
	lastProgs.forEach(p => {
		if(p.platform.includes(2)) webProgs.push(p);
		if(p.platform.includes(3)) androProgs.push(p);
		if(p.platform.includes(1)) winProgs.push(p);
	});
	
	webLinks.innerHTML = get_html(webProgs);
	androidLinks.innerHTML = get_html(androProgs);
	windowsLinks.innerHTML = get_html(winProgs);
	
	const nav = document.querySelector('nav');
	let width = window.innerWidth;
	nav.style.width = width + 'px';
}

function get_html(progs) {
	var html = "";
	for(let i = 0; i < progs.length; i++) {
		let p = progs[i];
		if(i != 0) html += "<br>\n";
		if(!p.exception) html += `<a href="${p.link}">${p.name} ${p.smiley}</a>`;
		else html += `<a href="${p.link}">${p.name} (${p.exception}) ${p.smiley}</a>`;
	}
	return html;
}