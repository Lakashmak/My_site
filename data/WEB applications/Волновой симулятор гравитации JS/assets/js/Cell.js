export default class Cell {
	constructor(cell) {
		if(arguments.length === 0) {
			this.phX = 0; this.phY = 0;
			this.psX = 0; this.psY = 0;
			
			this.mass = 0;
			this.offsetX = 0; this.offsetY = 0;
			this.speedX = 0; this.speedY = 0;
		}
		if(arguments.length === 1) {
			this.phX = cell.phX; this.phY = cell.phY;
			this.psX = cell.psX; this.psY = cell.psY;
			
			this.mass = cell.mass;
			this.offsetX = cell.offsetX; this.offsetY = cell.offsetY;
			this.speedX = cell.speedX; this.speedY = cell.speedY;
		}
	}
	copy() { return new Cell(this); }
	
	get_color(fieldsOn) {
		let R = 127, G = 127, B = 127;
		if(fieldsOn) {
			const k = 1;
			R = (127 + k*this.phX + k*this.phY) / (this.mass + 1); if (R < 0) R = 0; if (R > 255) R = 255;
			G = (127 - k*this.phX + k*this.phY) / (this.mass + 1); if (G < 0) G = 0; if (G > 255) G = 255;
			B = (127                   - k*this.phY) / (this.mass + 1); if (B < 0) B = 0; if (B > 255) B = 255;
		} else {
			let W = 127 - Math.log(Math.abs(this.mass) + 1) / Math.log(1.05) * Math.sign(this.mass); if (W < 0) W = 0; if (W > 255) W = 255;
			R = G = B = W;
		}
		return `rgb(${R}, ${G}, ${B})`;
	}
}