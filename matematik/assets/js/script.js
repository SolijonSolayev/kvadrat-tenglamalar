let zoomLevel = 1;

function createDynamicHTML() {
    const main = document.querySelector('main');
    main.innerHTML = `
        <section id="info-section">
            <h2>Kvadrat Tenglamalar Haqida</h2>
            <p>Bu dastur kvadrat tenglamalarni yechish, grafiklarini chizish va ularning xususiyatlarini aniqlash uchun mo'ljallangan. Kvadrat tenglama quyidagi ko'rinishda bo'ladi:</p>
            <p><strong>ax² + bx + c = 0</strong></p>
            <p>Quyidagi parametrlarni kiriting va natijalarni ko'ring:</p>
            <ul>
                <li><strong>a:</strong> Kvadrat koeffitsient (0 bo'lmasligi kerak).</li>
                <li><strong>b:</strong> Chiziqli koeffitsient.</li>
                <li><strong>c:</strong> Erkin had.</li>
            </ul>
        </section>
        <section id="parameters-section">
            <h2>Parametrlarni kiriting</h2>
            <form>
                <fieldset>
                    <label for="a" title="Kvadrat koeffitsient">a:</label>
                    <input type="number" name="a" id="a" placeholder="raqamni kiriting">
                    <p class="alert" id="alert-a">a qiymati 0 bo'lishi mumkin emas!</p>
                    <label for="b" title="Chiziqli koeffitsient">b:</label>
                    <input type="number" name="b" id="b" placeholder="raqamni kiriting">
                    <label for="c" title="Erkin had">c:</label>
                    <input type="number" name="c" id="c" placeholder="raqamni kiriting">
                </fieldset>
                <div class="button-group">
                    <button type="button" id="calculate-btn">Natija</button>
                    <button type="reset">Tozalash</button>
                </div>
            </form>
        </section>
        <section id="results-section">
            <h2>Natijalar</h2>
            <div class="results-card">
                <div class="result-item">
                    <span class="result-label">a:</span>
                    <span class="result-value" id="result-a">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">b:</span>
                    <span class="result-value" id="result-b">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">c:</span>
                    <span class="result-value" id="result-c">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">D:</span>
                    <span class="result-value" id="result-d">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Ildiz 1:</span>
                    <span class="result-value" id="result-root1">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Ildiz 2:</span>
                    <span class="result-value" id="result-root2">0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Ildiz turi:</span>
                    <span class="result-value" id="result-root-type">Haqiqiy</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Tepa nuqta (Vertex):</span>
                    <span class="result-value" id="result-vertex">(0, 0)</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Simmetriya o'qi:</span>
                    <span class="result-value" id="result-axis">x = 0</span>
                </div>
                <div class="result-item">
                    <span class="result-label">Y-kesishma:</span>
                    <span class="result-value" id="result-y-intercept">0</span>
                </div>
            </div>
            <section id="process-log">
                <h3>Hisoblash jarayoni</h3>
                <p>Hisoblash jarayoni bu yerda ko'rsatiladi.</p>
            </section>
        </section>
        <section id="graph-section">
            <h2>Grafik</h2>
            <canvas id="graph"></canvas>
            <div class="graph-controls">
                <button id="zoom-in-btn">Zoom +</button>
                <button id="zoom-out-btn">Zoom -</button>
                <button id="reset-zoom-btn">Zoomni tiklash</button>
                <button id="clear-graph-btn">Grafikni tozalash</button>
            </div>
        </section>
    `;
}

function calculateResults() {
    const a = parseFloat(document.querySelector('input[name="a"]').value) || 0;
    const b = parseFloat(document.querySelector('input[name="b"]').value) || 0;
    const c = parseFloat(document.querySelector('input[name="c"]').value) || 0;

    const alertMessage = document.querySelector('#alert-a');
    alertMessage.style.display = 'none';

    if (a === 0) {
        alertMessage.style.display = 'block';
        return;
    }

    const discriminant = (b * b) - (4 * a * c);
    document.querySelector('#result-a').textContent = a;
    document.querySelector('#result-b').textContent = b;
    document.querySelector('#result-c').textContent = c;
    document.querySelector('#result-d').textContent = discriminant;

    let root1, root2, rootType;
    if (discriminant > 0) {
        root1 = (-b + Math.sqrt(discriminant)) / (2 * a);
        root2 = (-b - Math.sqrt(discriminant)) / (2 * a);
        rootType = "Ikki haqiqiy ildiz";
    } else if (discriminant === 0) {
        root1 = root2 = -b / (2 * a);
        rootType = "Ikki teng haqiqiy ildiz";
    } else {
        const realPart = (-b / (2 * a)).toFixed(2);
        const imaginaryPart = (Math.sqrt(-discriminant) / (2 * a)).toFixed(2);
        root1 = `${realPart} + ${imaginaryPart}i`;
        root2 = `${realPart} - ${imaginaryPart}i`;
        rootType = "Kompleks ildizlar";
    }

    document.querySelector('#result-root1').textContent = root1;
    document.querySelector('#result-root2').textContent = root2;
    document.querySelector('#result-root-type').textContent = rootType;

    const vertexX = (-b / (2 * a)).toFixed(2);
    const vertexY = (a * vertexX * vertexX + b * vertexX + c).toFixed(2);
    const axisOfSymmetry = `x = ${vertexX}`;
    const yIntercept = c;

    document.querySelector('#result-vertex').textContent = `(${vertexX}, ${vertexY})`;
    document.querySelector('#result-axis').textContent = axisOfSymmetry;
    document.querySelector('#result-y-intercept').textContent = yIntercept;

    const processLog = document.querySelector('#process-log');
    processLog.innerHTML = `
        <p>a = ${a}, b = ${b}, c = ${c}</p>
        <p>Discriminantni hisoblash: D = b² - 4ac = ${b}² - 4 * ${a} * ${c} = ${discriminant}</p>
        <p>${rootType}: Root1 = ${root1}, Root2 = ${root2}</p>
        <p>Tepa nuqta: (${vertexX}, ${vertexY}), Simmetriya o'qi: ${axisOfSymmetry}, Y-kesishma: ${yIntercept}</p>
    `;

    drawGraph(a, b, c); // Grafikni chizish chaqirildi
    displayGraphProperties(vertexX, vertexY, axisOfSymmetry, yIntercept); // Grafik xususiyatlarini ko'rsatish
}

function drawGraph(a, b, c) {
    const canvas = document.querySelector('#graph');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const width = canvas.width;
    const height = canvas.height;
    const scale = 20 * zoomLevel; // Zoom darajasiga mos ravishda o'lchamni o'zgartirish

    // Draw gridlines
    ctx.strokeStyle = '#ecf0f1';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < width; x += scale) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 0; y < height; y += scale) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    // Draw axes
    ctx.strokeStyle = '#bdc3c7';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, height / 2);
    ctx.lineTo(width, height / 2);
    ctx.moveTo(width / 2, 0);
    ctx.lineTo(width / 2, height);
    ctx.stroke();

    // Draw parabola
    ctx.strokeStyle = '#1abc9c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -width / 2; x < width / 2; x++) {
        const scaledX = x / scale;
        const y = a * scaledX * scaledX + b * scaledX + c;
        const canvasX = width / 2 + x;
        const canvasY = height / 2 - y * scale;
        if (x === -width / 2) {
            ctx.moveTo(canvasX, canvasY);
        } else {
            ctx.lineTo(canvasX, canvasY);
        }
    }
    ctx.stroke();
}

function displayGraphProperties(vertexX, vertexY, axisOfSymmetry, yIntercept) {
    const graphProperties = document.querySelector('#graph-properties');
    graphProperties.innerHTML = `
        <p><strong>Tepa nuqta:</strong> (${vertexX}, ${vertexY})</p>
        <p><strong>Simmetriya o'qi:</strong> ${axisOfSymmetry}</p>
        <p><strong>Y-kesishma:</strong> ${yIntercept}</p>
    `;
}

function clearGraph() {
    const canvas = document.querySelector('#graph');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    document.querySelector('#graph-properties').innerHTML = '<p>Grafik tozalandi.</p>';
}

function resizeGraph() {
    const canvas = document.querySelector('#graph');
    if (canvas) {
        const containerWidth = canvas.parentElement.offsetWidth;
        canvas.width = containerWidth;
        canvas.height = 350; // Doimiy balandlik
        const a = parseFloat(document.querySelector('input[name="a"]').value) || 0;
        const b = parseFloat(document.querySelector('input[name="b"]').value) || 0;
        const c = parseFloat(document.querySelector('input[name="c"]').value) || 0;
        drawGraph(a, b, c);
    }
}

function zoomIn() {
    zoomLevel *= 1.2; // Zoomni kattalashtirish
    const a = parseFloat(document.querySelector('input[name="a"]').value) || 0;
    const b = parseFloat(document.querySelector('input[name="b"]').value) || 0;
    const c = parseFloat(document.querySelector('input[name="c"]').value) || 0;
    drawGraph(a, b, c);
}

function zoomOut() {
    zoomLevel /= 1.2; // Zoomni kichiklashtirish
    const a = parseFloat(document.querySelector('input[name="a"]').value) || 0;
    const b = parseFloat(document.querySelector('input[name="b"]').value) || 0;
    const c = parseFloat(document.querySelector('input[name="c"]').value) || 0;
    drawGraph(a, b, c);
}

function setMode(mode) {
    document.body.classList.remove('day-mode', 'night-mode', 'reading-mode');
    document.body.classList.add(`${mode}-mode`);

    if (mode === 'reading') {
        document.body.style.fontSize = '1.1rem';
        document.body.style.lineHeight = '1.8';
    } else {
        document.body.style.fontSize = '';
        document.body.style.lineHeight = '';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    createDynamicHTML();
    document.querySelector('#calculate-btn').addEventListener('click', calculateResults);
    document.querySelector('#clear-graph-btn').addEventListener('click', clearGraph);
    document.querySelector('#zoom-in-btn').addEventListener('click', zoomIn);
    document.querySelector('#zoom-out-btn').addEventListener('click', zoomOut);

    // Mode toggle buttons
    document.querySelector('#day-mode-btn').addEventListener('click', () => setMode('day'));
    document.querySelector('#night-mode-btn').addEventListener('click', () => setMode('night'));
    document.querySelector('#reading-mode-btn').addEventListener('click', () => setMode('reading'));

    // Grafikni o'lchamini moslashtirish
    resizeGraph();
    window.addEventListener('resize', resizeGraph);

    // Navigation toggle for smaller screens
    const navToggle = document.querySelector('#nav-toggle');
    const navbar = document.querySelector('#navbar ul');
    navToggle.addEventListener('click', () => {
        navbar.classList.toggle('visible');
    });

    // Scroll to Top button functionality
    const scrollToTopBtn = document.querySelector('#scroll-to-top');
    window.addEventListener('scroll', () => {
        scrollToTopBtn.style.display = window.scrollY > 200 ? 'block' : 'none';
    });
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});
