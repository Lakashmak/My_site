import Cell from './Cell.js';

const pictureBox1 = document.getElementById('pictureBox1');
const menu = document.getElementById('menu');
const button1 = document.getElementById('button1');
const button2 = document.getElementById('button2');
const button3 = document.getElementById('button3');
const button4 = document.getElementById('button4');
const button5 = document.getElementById('button5');
const button6 = document.getElementById('button6');
const button7 = document.getElementById('button7');
const groupBox1 = document.getElementById('groupBox1');
const groupBox2 = document.getElementById('groupBox2');
const groupBox3 = document.getElementById('groupBox3');

window.addEventListener('resize', resizeCanvas);
pictureBox1.addEventListener('mousedown', (e) => { pictureBox1_MouseDown(e); });
pictureBox1.addEventListener('touchstart', (e) => { pictureBox1_TouchDown(e); });
pictureBox1.addEventListener('touchmove', (e) => { pictureBox1_TouchMove(e); });
button1.addEventListener('click', () => { button1_Click(); });
button2.addEventListener('click', () => { button2_Click(); });
button3.addEventListener('click', () => { button3_button4_Click(); });
button4.addEventListener('click', () => { button3_button4_Click(); });
button5.addEventListener('click', () => { button5_Click(); });
button6.addEventListener('click', () => { button6_Click(); });
button7.addEventListener('click', () => { button7_Click(); });
/*document.addEventListener('keydown', (e) => {this.KeyDown(e);});
pictureBox1.addEventListener('wheel', (e) => {this.MouseWheel(e);});
pictureBox1.addEventListener('mousedown', (e) => {this.pictureBox1_MouseDown(e);});
pictureBox1.addEventListener('touchstart', (e) => {this.pictureBox1_TouchDown(e);});*/

const bitmap = document.createElement('canvas');
let timer1 = null;
let width = 100;
let height = 100;
var cells = createField();
let size = 0;
let locX, locY, downOn = 0;
var gr;
const k = 0.025;
const a = Math.sqrt(2)/4 - 0.25;
const b = 0.5 - Math.sqrt(2)/4;
let fieldsOn = true;
let pause = false;
let imgX = 0, imgY = 0;

resizeCanvas();
gr.fillStyle = `rgb(255, 255, 255)`;
gr.fillRect(0, 0, pictureBox1.width, pictureBox1.height);
Draw();
timer1 = setInterval(timer1_Tick, 1);

function resizeCanvas() {
	pictureBox1.width = window.innerWidth;
	pictureBox1.height = window.innerHeight;
	//menu.style.height = window.innerHeight - 10 + "px";
	bitmap.width = pictureBox1.width;
	bitmap.height = pictureBox1.height;
	gr = bitmap.getContext('2d');
	size = pictureBox1.width; if(pictureBox1.height < pictureBox1.width) size = pictureBox1.height;
	size *= 0.9;
	Draw();
}

function pictureBox1_TouchMove(e) {
	const locXlast = locX, locYlast = locY;
	const rect = e.target.getBoundingClientRect();
	locX = e.touches[0].clientX - rect.left;
	locY = e.touches[0].clientY - rect.top;
	
	if(!(
		locX > Math.round(pictureBox1.width/2 - size/2) + imgX &&
		locX < Math.round(pictureBox1.width/2 + size/2) + imgX &&
		locY > Math.round(pictureBox1.height/2 - size/2) + imgY &&
		locY < Math.round(pictureBox1.height/2 + size/2) + imgY
	)) {
		imgX += locX - locXlast;
		imgY += locY - locYlast;
	}
}

function pictureBox1_MouseDown(e) {
	const rect = e.target.getBoundingClientRect();
	locX = e.clientX - rect.left;
	locY = e.clientY - rect.top;
	if(downOn == 0) downOn = 2;
}

function pictureBox1_TouchDown(e) {
	const rect = e.target.getBoundingClientRect();
	locX = e.touches[0].clientX - rect.left;
	locY = e.touches[0].clientY - rect.top;
	if(downOn == 0) downOn = 2;
}

function pictureBox1_Down(locX, locY) {
	if(
		locX > Math.round(pictureBox1.width/2 - size/2) + imgX &&
		locX < Math.round(pictureBox1.width/2 + size/2) + imgX &&
		locY > Math.round(pictureBox1.height/2 - size/2) + imgY &&
		locY < Math.round(pictureBox1.height/2 + size/2) + imgY
	) {
		let i = Math.round((locX - pictureBox1.width/2 + size/2 - imgX) / (size/width));
		let j = Math.round((locY - pictureBox1.height/2 + size/2 - imgY) / (size/height));
		console.log(i, j);
		if(j >= 0 && j < cells.length && i >= 0 && i < cells[j].length) {
			cells[j][i].mass += 10;
			//cells[j][i].speedX += 0.2;
			//cells[j][i].speedY += 0.3;
		}
	}
}

function button1_Click() { menu.style.transform = 'translateY(0px)'; }
function button2_Click() { menu.style.transform = 'translateY(230px)'; }

function button3_button4_Click() {
	pause = !pause;
	if(pause) {
		button3.textContent = "▶️";
		button4.textContent = "▶️";
		//clearInterval(timer1);
	} else {
		button3.textContent = "⏸️";
		button4.textContent = "⏸️";
		//timer1 = setInterval(timer1_Tick, 1);
	}
}

function button5_Click() {
	groupBox1.style.transform = 'translateX(0px)';
	groupBox2.style.transform = 'translateX(0px)';
	groupBox3.style.transform = 'translateX(0px)';
}

function button6_Click() {
	let w = groupBox1.offsetWidth;
	console.log(w);
	groupBox1.style.transform = `translateX(${-w}px)`;
	groupBox2.style.transform = `translateX(${-w}px)`;
	groupBox3.style.transform = `translateX(${-w}px)`;
}

function button7_Click() {
	let w = groupBox1.offsetWidth;
	groupBox1.style.transform = `translateX(${-2*w}px)`;
	groupBox2.style.transform = `translateX(${-2*w}px)`;
	groupBox3.style.transform = `translateX(${-2*w}px)`;
}

function timer1_Tick() {
	if(!pause) Move();
	if(downOn == 1) pictureBox1_Down(locX, locY);
	if(downOn > 0) downOn--;
	Draw();
}

function Move() {
	let cells2 = copyField(cells);
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		//перемещение массы
		cells[j][i].speedX += Math.pow(k * k * cells[j][i].phX, 1);
		cells[j][i].speedY += Math.pow(k * k * cells[j][i].phY, 1);
		
		let x = i + cells[j][i].offsetX;
		let y = j + cells[j][i].offsetY;
		
		x += cells[j][i].speedX;
		y += cells[j][i].speedY;
		
		let i2 = Math.round(x); let offsetX = x - i2; i2 = mod(i2, width);
		let j2 = Math.round(y); let offsetY = y - j2; j2 = mod(j2, height);
		
		cells2[j][i].mass -= cells[j][i].mass;
		cells2[j][i].offsetX -= cells[j][i].offsetX;
		cells2[j][i].offsetY -= cells[j][i].offsetY;
		cells2[j][i].speedX -= cells[j][i].speedX;
		cells2[j][i].speedY -= cells[j][i].speedY;
		
		if(cells2[j2][i2].mass + cells[j][i].mass != 0) { //?
			cells2[j2][i2].speedX = (cells2[j2][i2].speedX * cells2[j2][i2].mass + cells[j][i].speedX * cells[j][i].mass) / (cells2[j2][i2].mass + cells[j][i].mass);
			cells2[j2][i2].speedY = (cells2[j2][i2].speedY * cells2[j2][i2].mass + cells[j][i].speedY * cells[j][i].mass) / (cells2[j2][i2].mass + cells[j][i].mass);
			cells2[j2][i2].offsetX = (cells2[j2][i2].offsetX * cells2[j2][i2].mass + offsetX * cells[j][i].mass) / (cells2[j2][i2].mass + cells[j][i].mass);
			cells2[j2][i2].offsetY = (cells2[j2][i2].offsetY * cells2[j2][i2].mass + offsetY * cells[j][i].mass) / (cells2[j2][i2].mass + cells[j][i].mass);
		}
		cells2[j2][i2].mass += cells[j][i].mass;
		
		
		//*/распространение гравитации
		cells2[j][i].psX += k*(a*(
			cells[mod(j-1, height)][mod(i, width)].phX +
			cells[mod(j, height)][mod(i-1, width)].phX +
			cells[mod(j+1, height)][mod(i, width)].phX +
			cells[mod(j, height)][mod(i+1, width)].phX
		) + b*(
			cells[mod(j-1, height)][mod(i-1, width)].phX +
			cells[mod(j+1, height)][mod(i-1, width)].phX +
			cells[mod(j+1, height)][mod(i+1, width)].phX +
			cells[mod(j-1, height)][mod(i+1, width)].phX
		) - cells[j][i].phX);
		
		cells2[j][i].psY += k*(a*(
			cells[mod(j-1, height)][mod(i, width)].phY +
			cells[mod(j, height)][mod(i-1, width)].phY +
			cells[mod(j+1, height)][mod(i, width)].phY +
			cells[mod(j, height)][mod(i+1, width)].phY
		) + b*(
			cells[mod(j-1, height)][mod(i-1, width)].phY +
			cells[mod(j+1, height)][mod(i-1, width)].phY +
			cells[mod(j+1, height)][mod(i+1, width)].phY +
			cells[mod(j-1, height)][mod(i+1, width)].phY
		) - cells[j][i].phY); //*/
	}
	cells = cells2;
	
	cells2 = copyField(cells);
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		cells2[j][i].phX += cells[j][i].psX;
		cells2[j][i].phY += cells[j][i].psY;
		
		//*/добавление гравитации
		cells2[mod(j-1, height)][mod(i, width)].psY += k * cells[j][i].mass;
		cells2[mod(j, height)][mod(i-1, width)].psX += k * cells[j][i].mass;
		cells2[mod(j+1, height)][mod(i, width)].psY += -k * cells[j][i].mass;
		cells2[mod(j, height)][mod(i+1, width)].psX += -k * cells[j][i].mass; //*/
		
		/*/размазывание массы
		cells2[j][i].speedX *= cells[j][i].mass;
		cells2[j][i].speedY *= cells[j][i].mass;
		cells2[j][i].offsetX *= cells[j][i].mass;
		cells2[j][i].offsetY *= cells[j][i].mass;
	}
	cells = cells2;
	
	cells2 = createField();
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		massMove(cells2[mod(j-1, height)][mod(i, width)], cells[mod(j-1, height)][mod(i, width)], cells[j][i], a);
		massMove(cells2[mod(j, height)][mod(i-1, width)], cells[mod(j, height)][mod(i-1, width)], cells[j][i], a);
		massMove(cells2[mod(j+1, height)][mod(i, width)], cells[mod(j+1, height)][mod(i, width)], cells[j][i], a);
		massMove(cells2[mod(j, height)][mod(i+1, width)], cells[mod(j, height)][mod(i+1, width)], cells[j][i], a);
		
		massMove(cells2[mod(j-1, height)][mod(i-1, width)], cells[mod(j-1, height)][mod(i-1, width)], cells[j][i], b);
		massMove(cells2[mod(j+1, height)][mod(i-1, width)], cells[mod(j+1, height)][mod(i-1, width)], cells[j][i], b);
		massMove(cells2[mod(j+1, height)][mod(i+1, width)], cells[mod(j+1, height)][mod(i+1, width)], cells[j][i], b);
		massMove(cells2[mod(j-1, height)][mod(i+1, width)], cells[mod(j-1, height)][mod(i+1, width)], cells[j][i], b);
	}
	//cells = cells2;
	
	//cells2 = copyField(cells);
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		cells[j][i].speedX += cells2[j][i].speedX;
		cells[j][i].speedY += cells2[j][i].speedY;
		cells[j][i].offsetX += cells2[j][i].offsetX;
		cells[j][i].offsetY += cells2[j][i].offsetY;
		cells[j][i].mass += cells2[j][i].mass;
		/*cells2[mod(j-1, height)][mod(i, width)].mass += a*k*cells[j][i].mass;
		cells2[mod(j, height)][mod(i-1, width)].mass += a*k*cells[j][i].mass;
		cells2[mod(j+1, height)][mod(i, width)].mass += a*k*cells[j][i].mass;
		cells2[mod(j, height)][mod(i+1, width)].mass += a*k*cells[j][i].mass;
		
		cells2[mod(j-1, height)][mod(i-1, width)].mass += b*k*cells[j][i].mass;
		cells2[mod(j+1, height)][mod(i-1, width)].mass += b*k*cells[j][i].mass;
		cells2[mod(j+1, height)][mod(i+1, width)].mass += b*k*cells[j][i].mass;
		cells2[mod(j-1, height)][mod(i+1, width)].mass += b*k*cells[j][i].mass; //*//*
	}
	//cells = cells2;
	
	cells2 = copyField(cells);
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		if(cells[j][i].mass != 0) {
			cells2[j][i].speedX /= cells[j][i].mass;
			cells2[j][i].speedY /= cells[j][i].mass;
			cells2[j][i].offsetX /= cells[j][i].mass;
			cells2[j][i].offsetY /= cells[j][i].mass;
		}
		
		cells2[j][i].mass -= k*cells[j][i].mass; //*/
	}
	cells = cells2;
}

function massMove(c3, c2, c, k2) {
	c3.speedX += c.speedX * k2*k*c.mass;
	c3.speedY += c.speedY * k2*k*c.mass;
	c3.offsetX += c.offsetX * k2*k*c.mass;
	c3.offsetY += c.offsetY * k2*k*c.mass;
	c3.mass += k2*k*c.mass;
	//return c2;
}

function Draw() {
	gr.fillStyle = `rgb(255, 255, 255)`;
	gr.fillRect(0, 0, pictureBox1.width, pictureBox1.height);
	
	for(let j = 0; j < cells.length; j++) for(let i = 0; i < cells[j].length; i++) {
		gr.fillStyle = cells[j][i].get_color(fieldsOn);
		gr.fillRect(
			Math.round(pictureBox1.width/2 - size/2 + i*size/width + imgX),
			Math.round(pictureBox1.height/2 - size/2 + j*size/height + imgY),
			Math.round(pictureBox1.width/2 - size/2 + (i+1)*size/width + imgX) - Math.round(pictureBox1.width/2 - size/2 + i*size/width + imgX) - 0, //Math.round(size/width) - 1,
			Math.round(pictureBox1.height/2 - size/2 + (j+1)*size/height + imgY) - Math.round(pictureBox1.height/2 - size/2 + j*size/height + imgY) - 0 //Math.round(size/height) - 1
		);
	}
	const ctx = pictureBox1.getContext('2d');
	ctx.drawImage(bitmap, 0, 0, pictureBox1.width, pictureBox1.height, 0, 0, pictureBox1.width, pictureBox1.height);
}

function mod(a, b) {
	if(a >= 0) return a % b;
	else if(((-a) % b) != 0) return b - ((-a) % b);
	else return 0;
}

function createField() {
	//bitmap.width = width; bitmap.height = height;
	var c = [];
	for(let j = 0; j < height; j++) {
		c.push([]);
		for(let i = 0; i < width; i++) {
			c[j].push(new Cell());
		}
	}
	return c;
}

function copyField(c) {
	var c2 = [];
	for(let j = 0; j < c.length; j++) {
		c2.push([]);
		for(let i = 0; i < c[j].length; i++) {
			c2[j].push(c[j][i].copy());
		}
	}
	return c2;
}
