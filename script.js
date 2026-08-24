/**
 * CONSTANTES Y ESTADO GLOBAL
 */
const N = 64; // 8x8 celdas
let grid = new Array(N).fill(false);
let currentColor = '#39ff6a';

const gridEl = document.getElementById('grid');
const cells = [];

// Patrones ajustados al tamaño completo de la matriz 8x8
const PRESETS = {
    'A': [
        0,0,1,1,1,1,0,0,
        0,1,1,0,0,1,1,0,
        1,1,0,0,0,0,1,1,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1,
        1,1,0,0,0,0,1,1,
        1,1,0,0,0,0,1,1,
        1,1,0,0,0,0,1,1
    ],
    'B': [
        1,1,1,1,1,1,1,0,
        1,1,0,0,0,0,1,1,
        1,1,0,0,0,0,1,1,
        1,1,1,1,1,1,1,0,
        1,1,1,1,1,1,1,0,
        1,1,0,0,0,0,1,1,
        1,1,0,0,0,0,1,1,
        1,1,1,1,1,1,1,0
    ],
    'C': [
        0,0,1,1,1,1,1,1,
        0,1,1,1,1,1,1,1,
        1,1,0,0,0,0,0,0,
        1,1,0,0,0,0,0,0,
        1,1,0,0,0,0,0,0,
        1,1,0,0,0,0,0,0,
        0,1,1,1,1,1,1,1,
        0,0,1,1,1,1,1,1
    ],
    'E': [
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1,
        1,1,0,0,0,0,0,0,
        1,1,1,1,1,1,1,0,
        1,1,1,1,1,1,1,0,
        1,1,0,0,0,0,0,0,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1
    ],
    'I': [
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1,
        0,0,0,1,1,0,0,0,
        0,0,0,1,1,0,0,0,
        0,0,0,1,1,0,0,0,
        0,0,0,1,1,0,0,0,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1
    ],
    'J': [
        0,0,1,1,1,1,1,1,
        0,0,1,1,1,1,1,1,
        0,0,0,0,0,1,1,0,
        0,0,0,0,0,1,1,0,
        0,0,0,0,0,1,1,0,
        1,1,0,0,0,1,1,0,
        1,1,1,1,1,1,0,0,
        0,1,1,1,1,0,0,0
    ],
    '1': [
        0,0,0,1,1,0,0,0,
        0,0,1,1,1,0,0,0,
        0,1,1,1,1,0,0,0,
        1,1,0,1,1,0,0,0,
        0,0,0,1,1,0,0,0,
        0,0,0,1,1,0,0,0,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1
    ],
    '2': [
        0,1,1,1,1,1,1,0,
        1,1,1,1,1,1,1,1,
        1,1,0,0,0,0,1,1,
        0,0,0,0,0,1,1,0,
        0,0,0,0,1,1,0,0,
        0,0,0,1,1,0,0,0,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1
    ],
    'heart': [
        0,0,0,0,0,0,0,0,
        0,1,1,0,0,1,1,0,
        1,1,1,1,1,1,1,1,
        1,1,1,1,1,1,1,1,
        0,1,1,1,1,1,1,0,
        0,0,1,1,1,1,0,0,
        0,0,0,1,1,0,0,0,
        0,0,0,0,0,0,0,0
    ],
    'smile': [
        0,0,0,0,0,0,0,0,
        0,0,1,0,0,1,0,0,
        0,0,1,0,0,1,0,0,
        0,0,0,0,0,0,0,0,
        1,0,0,0,0,0,0,1,
        0,1,0,0,0,0,1,0,
        0,0,1,1,1,1,0,0,
        0,0,0,0,0,0,0,0
    ]
};

/**
 * INICIALIZACIÓN DE LA MATRIZ
 */
    for (let i = 0; i < N; i++) {
    const c = document.createElement('div');
    c.className = 'cell';
    c.tabIndex = 0;
    c.setAttribute('role', 'button');
    c.setAttribute('aria-label', 'LED ' + i);
    
    // Eventos para interactividad manual
    c.addEventListener('click', () => toggleCell(i));
    c.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { 
        e.preventDefault(); 
        toggleCell(i); 
        }
    });

    gridEl.appendChild(c);
    cells.push(c);
}

/**
 * LÓGICA DE INTERACCIÓN DE MATRIZ Y SINCRONIZACIÓN
 */

// Cambiar estado de una celda individual
function toggleCell(i) {
    grid[i] = !grid[i];
    renderMatrix();
    updateOutputsFromMatrix();
}

// Renderizar visualmente el estado actual de la matriz de LEDs
function renderMatrix() {
    for (let i = 0; i < N; i++) {
        const c = cells[i];
        c.classList.toggle('on', grid[i]);
        if (grid[i]) {
        c.style.background = currentColor;
        c.style.boxShadow = `0 0 10px 1px ${currentColor}aa, 0 0 2px ${currentColor}`;
        } else {
        c.style.background = '';
        c.style.boxShadow = '';
        }
    }
}

// Matriz → Número (Inverso)
function updateOutputsFromMatrix() {
    let binStr = '';
    for (let i = 0; i < N; i++) {
        binStr += grid[i] ? '1' : '0';
    }
    
    const value = BigInt('0b' + binStr);
    const hexStr = value.toString(16).toUpperCase().padStart(16, '0');
    const decStr = value.toString(10);

    document.getElementById('hexOut').textContent = hexStr;
    document.getElementById('decOut').textContent = decStr;
    document.getElementById('binOut').textContent = binStr;
}

/**
 * VALIDACIÓN Y DIBUJO DESDE ENTRADA NUMÉRICA
 */

function getRegexForBase(base) {
    return { 
        2: /^[01]+$/, 
        10: /^[0-9]+$/, 
        16: /^[0-9a-fA-F]+$/ 
    }[base];
}

function validateInput() {
    const base = parseInt(document.getElementById('baseSel').value, 10);
    const raw = document.getElementById('numInput').value.trim();
    const errEl = document.getElementById('errMsg');
    
    if (raw === '') {
        errEl.textContent = '';
        return true;
    }

    if (!getRegexForBase(base).test(raw)) {
        errEl.textContent = `Carácter no válido para base ${base}.`;
        return false;
    }

    const val = parseInt(raw, base);
    if (isNaN(val) || val < 0 || val > 65535) {
        errEl.textContent = 'Rango excedido. Máximo 16 bits (0-65535 / 0xFFFF).';
        return false;
    }

    errEl.textContent = '';
    return true;
    }

    // Número → Matriz
    function convertAndDraw() {
    if (!validateInput()) return;

    const base = parseInt(document.getElementById('baseSel').value, 10);
    const raw = document.getElementById('numInput').value.trim();
    const convBox = document.getElementById('conversionBox');
    const convOut = document.getElementById('conversionOutput');

    if (raw === '') return;

    const val = parseInt(raw, base);
    
    // Convertir a binario padded a 16 bits
    const bin16 = val.toString(2).padStart(16, '0');
    const binFormatted = bin16.match(/.{1,4}/g).join(' ');

    // Mostrar el proceso
    convBox.style.display = 'block';
    convOut.textContent = `${raw} (Base ${base}) = [ ${binFormatted} ] (2)`;

    // Aplicar a la matriz (Mapeado a los primeros 16 bits)
    grid.fill(false);
    for (let i = 0; i < 16; i++) {
        if (bin16[i] === '1') {
        grid[i] = true;
        }
    }

    renderMatrix();
    updateOutputsFromMatrix();
}

/**
 * BOTONES DE ACCIÓN Y EJEMPLOS
 */

function clearGrid() {
    grid.fill(false);
    renderMatrix();
    updateOutputsFromMatrix();
}

function clearInput() {
    document.getElementById('numInput').value = '';
    document.getElementById('errMsg').textContent = '';
    document.getElementById('conversionBox').style.display = 'none';
}

function invertGrid() {
    for (let i = 0; i < N; i++) {
        grid[i] = !grid[i];
    }
    renderMatrix();
    updateOutputsFromMatrix();
}

function loadPreset(key) {
    if (!PRESETS[key]) return;
    const pattern = PRESETS[key];
    for (let i = 0; i < N; i++) {
        grid[i] = pattern[i] === 1;
    }
    renderMatrix();
    updateOutputsFromMatrix();
}

/**
 * PERSONALIZACIÓN DE COLOR
 */
function pickSwatch(btn) {
    document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
    btn.classList.add('selected');
    setColor(btn.dataset.color, false);
}

function setColor(hex, fromPicker) {
    currentColor = hex;
    document.getElementById('colorPicker').value = hex;
    if (fromPicker) {
        document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'));
    }
    renderMatrix();
}

// Inicialización inicial limpia
renderMatrix();
updateOutputsFromMatrix();