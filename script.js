class FourierEpicycleVisualizer {
  constructor() {
    this.canvas = document.getElementById('canvas');
    this.ctx = this.canvas.getContext('2d');
    
    // Parameters for the equation: z(t) = J*e^(i*a*π/180*t) + K*e^(-b*π/180*t) + L*e^(-c*π/180*t)
    this.params = {
      J: 4.3,  // First amplitude
      K: 1.9,  // Second amplitude
      L: 2.2,  // Third amplitude
      a: 5,    // First frequency
      b: -1,   // Second frequency
      c: -17   // Third frequency
    };
    
    // Animation state
    this.time = 0;
    this.animationMode = 'canvas-rotate'; // 'canvas-rotate' or 'segment-rotate'
    this.path = [];
    this.maxPathLength = 2000;
    
    // Canvas setup
    this.resizeCanvas();
    window.addEventListener('resize', () => this.resizeCanvas());
    
    // Initialize controls
    this.initializeControls();
    
    // Start animation
    this.animate();
  }
  
  resizeCanvas() {
    this.canvas.width = this.canvas.offsetWidth;
    this.canvas.height = this.canvas.offsetHeight;
    this.center = {
      x: this.canvas.width / 2,
      y: this.canvas.height / 2
    };
  }
  
  initializeControls() {
    // Amplitude controls
    ['J', 'K', 'L'].forEach(param => {
      const slider = document.getElementById(param);
      const valueDisplay = document.getElementById(`${param}-value`);
      
      slider.addEventListener('input', (e) => {
        this.params[param] = parseFloat(e.target.value);
        valueDisplay.textContent = e.target.value;
        this.updateEquation();
      });
    });
    
    // Frequency controls
    ['a', 'b', 'c'].forEach(param => {
      const slider = document.getElementById(param);
      const valueDisplay = document.getElementById(`${param}-value`);
      
      slider.addEventListener('input', (e) => {
        this.params[param] = parseInt(e.target.value);
        valueDisplay.textContent = e.target.value;
        this.updateEquation();
      });
    });
    
    // Animation mode toggle
    document.querySelectorAll('input[name="mode"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        this.animationMode = e.target.value;
      });
    });
    
    // Export button
    document.getElementById('export-btn').addEventListener('click', () => {
      this.exportHTML();
    });
    
    // Reset button
    document.getElementById('reset-btn').addEventListener('click', () => {
      this.resetToDefault();
    });
    
    // Initialize equation display
    this.updateEquation();
  }
  
  updateEquation() {
    const { J, K, L, a, b, c } = this.params;
    const equation = `z(t) = ${J}e^(i·${a}π/180·t) + ${K}e^(${b}π/180·t) + ${L}e^(${c}π/180·t)`;
    document.getElementById('equation').textContent = equation;
  }
  
  resetToDefault() {
    this.params = {
      J: 4.3,
      K: 1.9,
      L: 2.2,
      a: 5,
      b: -1,
      c: -17
    };
    
    // Update sliders
    Object.keys(this.params).forEach(param => {
      const slider = document.getElementById(param);
      const valueDisplay = document.getElementById(`${param}-value`);
      if (slider && valueDisplay) {
        slider.value = this.params[param];
        valueDisplay.textContent = this.params[param];
      }
    });
    
    // Reset animation
    this.time = 0;
    this.path = [];
    this.updateEquation();
  }
  
  calculatePosition(t) {
    const { J, K, L, a, b, c } = this.params;
    
    // Convert degrees to radians and calculate complex exponential terms
    // Using Euler's formula: e^(iθ) = cos(θ) + i*sin(θ)
    const term1 = {
      real: J * Math.cos((a * Math.PI / 180) * t),
      imag: J * Math.sin((a * Math.PI / 180) * t)
    };
    const term2 = {
      real: K * Math.cos((b * Math.PI / 180) * t),
      imag: K * Math.sin((b * Math.PI / 180) * t)
    };
    const term3 = {
      real: L * Math.cos((c * Math.PI / 180) * t),
      imag: L * Math.sin((c * Math.PI / 180) * t)
    };
    
    // Sum the terms
    const z = {
      real: term1.real + term2.real + term3.real,
      imag: term1.imag + term2.imag + term3.imag
    };
    
    return {
      x: z.real,
      y: z.imag
    };
  }
  
  drawEpicycles() {
    const { J, K, L, a, b, c } = this.params;
    let currentX = this.center.x;
    let currentY = this.center.y;
    
    // Draw first epicycle (J term)
    const angle1 = (a * Math.PI / 180) * this.time;
    const dx1 = J * Math.cos(angle1);
    const dy1 = J * Math.sin(angle1);
    
    this.drawCircle(currentX, currentY, J, '#4fc3f7', 1);
    this.drawVector(currentX, currentY, currentX + dx1, currentY + dy1, '#4fc3f7', 2);
    
    currentX += dx1;
    currentY += dy1;
    
    // Draw second epicycle (K term)
    const angle2 = (b * Math.PI / 180) * this.time;
    const dx2 = K * Math.cos(angle2);
    const dy2 = K * Math.sin(angle2);
    
    this.drawCircle(currentX, currentY, K, '#81c784', 1);
    this.drawVector(currentX, currentY, currentX + dx2, currentY + dy2, '#81c784', 2);
    
    currentX += dx2;
    currentY += dy2;
    
    // Draw third epicycle (L term)
    const angle3 = (c * Math.PI / 180) * this.time;
    const dx3 = L * Math.cos(angle3);
    const dy3 = L * Math.sin(angle3);
    
    this.drawCircle(currentX, currentY, L, '#ffb74d', 1);
    this.drawVector(currentX, currentY, currentX + dx3, currentY + dy3, '#ffb74d', 2);
    
    currentX += dx3;
    currentY += dy3;
    
    // Add current position to path
    this.path.push({ x: currentX, y: currentY });
    if (this.path.length > this.maxPathLength) {
      this.path.shift();
    }
    
    // Draw path
    this.drawPath();
    
    // Draw final point
    this.drawPoint(currentX, currentY, '#ff5722', 4);
  }
  
  drawCircle(x, y, radius, color, lineWidth) {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.beginPath();
    this.ctx.arc(x, y, radius, 0, 2 * Math.PI);
    this.ctx.stroke();
  }
  
  drawVector(x1, y1, x2, y2, color, lineWidth) {
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = lineWidth;
    this.ctx.beginPath();
    this.ctx.moveTo(x1, y1);
    this.ctx.lineTo(x2, y2);
    this.ctx.stroke();
  }
  
  drawPoint(x, y, color, size) {
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(x, y, size, 0, 2 * Math.PI);
    this.ctx.fill();
  }
  
  drawPath() {
    if (this.path.length < 2) return;
    
    this.ctx.strokeStyle = '#f0f';
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.moveTo(this.path[0].x, this.path[0].y);
    
    for (let i = 1; i < this.path.length; i++) {
      this.ctx.lineTo(this.path[i].x, this.path[i].y);
    }
    
    this.ctx.stroke();
  }
  
  animate() {
    // Clear canvas
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Apply rotation based on animation mode
    if (this.animationMode === 'canvas-rotate') {
      // Rotate entire canvas (K segment appears still)
      this.ctx.save();
      this.ctx.translate(this.center.x, this.center.y);
      this.ctx.rotate(-(this.params.b * Math.PI / 180) * this.time);
      this.ctx.translate(-this.center.x, -this.center.y);
    }
    
    // Draw epicycles
    this.drawEpicycles();
    
    // Restore canvas if rotated
    if (this.animationMode === 'canvas-rotate') {
      this.ctx.restore();
    }
    
    // Update time
    this.time += 0.02;
    
    // Continue animation
    requestAnimationFrame(() => this.animate());
  }
  
  exportHTML() {
    const { J, K, L, a, b, c } = this.params;
    const mode = this.animationMode;
    
    const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Fourier Epicycle Export</title>
  <style>
    body { 
      background: #111; 
      margin: 0; 
      overflow: hidden; 
      font-family: Arial, sans-serif;
    }
    .info {
      position: absolute;
      top: 20px;
      left: 20px;
      color: white;
      background: rgba(0,0,0,0.7);
      padding: 15px;
      border-radius: 10px;
      font-size: 14px;
      z-index: 1000;
    }
    canvas { 
      width: 100vw; 
      height: 100vh; 
      display: block;
    }
  </style>
</head>
<body>
  <div class="info">
    <h3>Fourier Epicycle</h3>
    <p>z(t) = ${J}e^(i·${a}π/180·t) + ${K}e^(${b}π/180·t) + ${L}e^(${c}π/180·t)</p>
    <p>Mode: ${mode === 'canvas-rotate' ? 'Canvas rotating, K segment still' : 'Canvas still, J segment rotating'}</p>
  </div>
  <canvas id="canvas"></canvas>
  
  <script>
    // Complex number helper
    const Complex = {
      add: (a, b) => ({ real: a.real + b.real, imag: a.imag + b.imag }),
      mul: (a, b) => ({ 
        real: a.real * b.real - a.imag * b.imag, 
        imag: a.real * b.imag + a.imag * b.real 
      }),
      exp: (a) => {
        const r = Math.exp(a.real);
        return { real: r * Math.cos(a.imag), imag: r * Math.sin(a.imag) };
      }
    };

    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    const center = { x: canvas.width / 2, y: canvas.height / 2 };
    let time = 0;
    const path = [];
    const maxPathLength = 2000;
    
    // Parameters
    const params = { J: ${J}, K: ${K}, L: ${L}, a: ${a}, b: ${b}, c: ${c} };
    const animationMode = '${mode}';
    
    function calculatePosition(t) {
      const term1 = Complex.mul({ real: params.J, imag: 0 }, 
                               Complex.exp({ real: 0, imag: params.a * Math.PI / 180 * t }));
      const term2 = Complex.mul({ real: params.K, imag: 0 }, 
                               Complex.exp({ real: 0, imag: params.b * Math.PI / 180 * t }));
      const term3 = Complex.mul({ real: params.L, imag: 0 }, 
                               Complex.exp({ real: 0, imag: params.c * Math.PI / 180 * t }));
      
      const z = Complex.add(Complex.add(term1, term2), term3);
      return { x: z.real, y: z.imag };
    }
    
    function drawEpicycles() {
      let currentX = center.x;
      let currentY = center.y;
      
      // First epicycle (J term)
      const angle1 = (params.a * Math.PI / 180) * time;
      const dx1 = params.J * Math.cos(angle1);
      const dy1 = params.J * Math.sin(angle1);
      
      ctx.strokeStyle = '#4fc3f7';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(currentX, currentY, params.J, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(currentX, currentY);
      ctx.lineTo(currentX + dx1, currentY + dy1);
      ctx.stroke();
      
      currentX += dx1;
      currentY += dy1;
      
      // Second epicycle (K term)
      const angle2 = (params.b * Math.PI / 180) * time;
      const dx2 = params.K * Math.cos(angle2);
      const dy2 = params.K * Math.sin(angle2);
      
      ctx.strokeStyle = '#81c784';
      ctx.beginPath();
      ctx.arc(currentX, currentY, params.K, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(currentX, currentY);
      ctx.lineTo(currentX + dx2, currentY + dy2);
      ctx.stroke();
      
      currentX += dx2;
      currentY += dy2;
      
      // Third epicycle (L term)
      const angle3 = (params.c * Math.PI / 180) * time;
      const dx3 = params.L * Math.cos(angle3);
      const dy3 = params.L * Math.sin(angle3);
      
      ctx.strokeStyle = '#ffb74d';
      ctx.beginPath();
      ctx.arc(currentX, currentY, params.L, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.beginPath();
      ctx.moveTo(currentX, currentY);
      ctx.lineTo(currentX + dx3, currentY + dy3);
      ctx.stroke();
      
      currentX += dx3;
      currentY += dy3;
      
      // Add to path
      path.push({ x: currentX, y: currentY });
      if (path.length > maxPathLength) path.shift();
      
      // Draw path
      if (path.length > 1) {
        ctx.strokeStyle = '#f0f';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(path[0].x, path[0].y);
        for (let i = 1; i < path.length; i++) {
          ctx.lineTo(path[i].x, path[i].y);
        }
        ctx.stroke();
      }
      
      // Final point
      ctx.fillStyle = '#ff5722';
      ctx.beginPath();
      ctx.arc(currentX, currentY, 4, 0, 2 * Math.PI);
      ctx.fill();
    }
    
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      if (animationMode === 'canvas-rotate') {
        ctx.save();
        ctx.translate(center.x, center.y);
        ctx.rotate(-(params.b * Math.PI / 180) * time);
        ctx.translate(-center.x, -center.y);
      }
      
      drawEpicycles();
      
      if (animationMode === 'canvas-rotate') {
        ctx.restore();
      }
      
      time += 0.02;
      requestAnimationFrame(animate);
    }
    
    animate();
  </script>
</body>
</html>`;

    // Create download link
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fourier-epicycle.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
}

// Initialize the visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
  new FourierEpicycleVisualizer();
});
