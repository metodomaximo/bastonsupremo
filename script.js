const questions = [
    {
        id: 1,
        question: "¿Cuál es el tamaño aproximado de su miembro erecto?",
        options: ["Menos de 12 cm", "De 12 a 14 cm", "De 14 a 16 cm", "Más de 16 cm"],
        type: "radio"
    },
    {
        id: 2,
        question: "¿Con qué frecuencia se masturba?",
        options: ["Más de una vez al día", "Todos los días", "De 2 a 4 veces por semana", "Raramente"],
        type: "radio"
    },
    {
        id: 3,
        question: "¿Suele despertarse con el miembro erecto?",
        options: ["Casi nunca", "Raramente", "A veces", "Casi siempre"],
        type: "radio"
    },
    {
        id: 4,
        question: "¿Ha intentado algún método natural para aumentar el miembro?",
        options: ["Nunca he oído hablar", "He oído hablar, pero nunca lo intenté", "Lo intenté, pero sin constancia", "Sí, lo hice con disciplina"],
        type: "radio"
    },
    {
        id: 5,
        question: "¿Cómo es su dieta diaria?",
        options: ["Solo comida procesada", "50% procesada, 50% saludable", "Intento comer bien en la mayoría de las comidas", "Dieta natural y equilibrada"],
        type: "radio"
    },
    {
        id: 6,
        question: "¿Cuántas horas duerme por noche?",
        options: ["Menos de 5 horas", "De 5 a 6 horas", "De 6 a 7 horas", "8 horas o más"],
        type: "radio"
    },
    {
        id: 7,
        question: "¿Practica actividad física?",
        options: ["Nunca", "Una vez a la semana o menos", "De 2 a 3 veces por semana", "4 veces por semana o más"],
        type: "radio"
    },
    {
        id: 8,
        question: "¿Cuál es su edad?",
        options: ["Entre 12 y 18 años", "Entre 19 y 27 años", "Entre 28 y 36 años", "Más de 36 años"],
        type: "radio"
    },
    {
        id: 9,
        question: "¿Cuál es el tamaño actual de su miembro en erección?",
        type: "number",
        placeholder: "Ingrese el tamaño en cm",
        helper: "Ingrese un valor entre 1 y 50 centímetros"
    }
];

let currentStep = 0;
const answers = {};
const totalSteps = questions.length;

// DOM Elements
const quizContainer = document.getElementById('quiz-container');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderStep();
});

function renderStep() {
    // Clear container
    quizContainer.innerHTML = '';

    // Manage Header Visibility
    const header = document.querySelector('.main-header');
    // Checkout step is when currentStep > totalSteps + 1 (Questions + Loading + Results)
    if (currentStep > totalSteps + 1) {
        header.style.display = 'none';
    } else {
        header.style.display = 'block';
    }

    if (currentStep < totalSteps) {
        renderQuestion(questions[currentStep]);
    } else if (currentStep === totalSteps) {
        renderLoading();
    } else if (currentStep === totalSteps + 1) {
        renderResults();
    } else {
        renderCheckout();
    }
}

function renderQuestion(questionData) {
    const progressPercentage = Math.round(((currentStep + 1) / totalSteps) * 100);

    const html = `
        <div class="progress-section">
            <div class="progress-header">
                <span>Pregunta ${currentStep + 1} de ${totalSteps}</span>
                <span>${progressPercentage}% completado</span>
            </div>
            <div class="progress-bar-container">
                <div class="progress-bar-fill" style="width: ${progressPercentage}%"></div>
            </div>
        </div>

        <div class="step-content">
            <h2 class="question-title">${questionData.question}</h2>
            
            ${renderInput(questionData)}

            <div class="nav-buttons">
                ${currentStep > 0 ? `<button class="btn btn-secondary" onclick="handlePrev()">← Anterior</button>` : '<div></div>'}
                <button class="btn btn-primary" onclick="handleNext()">${currentStep === totalSteps - 1 ? 'Analizar Resultados →' : 'Siguiente →'}</button>
            </div>
        </div>
    `;

    quizContainer.innerHTML = html;

    // Re-attach event listeners for radio buttons to auto-select or highlight
    if (questionData.type === 'radio') {
        const options = document.querySelectorAll('.option-label');
        options.forEach((option, index) => {
            option.addEventListener('click', () => {
                // Remove selected class from all
                options.forEach(opt => opt.classList.remove('selected'));
                // Add to clicked
                option.classList.add('selected');
                // Check the radio
                const radio = option.querySelector('input[type="radio"]');
                radio.checked = true;

                // Save answer
                answers[currentStep] = questionData.options[index];
            });

            // Restore previous answer if exists
            if (answers[currentStep] === questionData.options[index]) {
                option.classList.add('selected');
                option.querySelector('input[type="radio"]').checked = true;
            }
        });
    } else if (questionData.type === 'number') {
        const input = document.getElementById('size-input');
        if (answers[currentStep]) {
            input.value = answers[currentStep];
        }
        input.addEventListener('input', (e) => {
            answers[currentStep] = e.target.value;
        });
    }
}

function renderInput(data) {
    if (data.type === 'radio') {
        return `
            <div class="options-list">
                ${data.options.map((opt, index) => `
                    <label class="option-label">
                        <input type="radio" name="q${data.id}" class="option-radio" value="${opt}">
                        <span class="option-text">${opt}</span>
                    </label>
                `).join('')}
            </div>
        `;
    } else {
        return `
            <div class="input-group">
                <input type="number" id="size-input" class="custom-input" placeholder="${data.placeholder}" min="1" max="50">
                <p class="input-helper">${data.helper}</p>
                <div class="privacy-notice">
                    <span>🔒</span>
                    Importante: Esta información es completamente confidencial y se utiliza solo para crear su protocolo personalizado.
                </div>
            </div>
        `;
    }
}

function handleNext() {
    // Validation
    if (!answers[currentStep]) {
        alert("Por favor, seleccione una opción o complete el campo.");
        return;
    }

    // Specific validation for number input (Step 9, index 8)
    if (questions[currentStep].type === 'number') {
        const val = parseInt(answers[currentStep]);
        if (isNaN(val) || val < 1 || val > 50) {
            alert("Por favor, ingrese un valor válido entre 1 y 50.");
            return;
        }
    }

    currentStep++;
    renderStep();
}

function handlePrev() {
    if (currentStep > 0) {
        currentStep--;
        renderStep();
    }
}

function renderLoading() {
    const html = `
        <div class="loading-container fade-in">
            <h2 class="loading-title">Analizando Su <span class="highlight-red">Potencial</span></h2>
            <p class="loading-subtitle">Estamos creando su protocolo personalizado...</p>
            
            <div class="progress-section">
                <div class="progress-header">
                    <span>Progreso del Análisis</span>
                    <span id="loading-percent">0%</span>
                </div>
                <div class="progress-bar-container">
                    <div class="progress-bar-fill" id="loading-bar" style="width: 0%"></div>
                </div>
            </div>

            <div class="loading-list">
                <div class="loading-item" id="load-item-1">✅ Analizando su perfil personal...</div>
                <div class="loading-item" id="load-item-2">✅ Calculando su potencial de crecimiento...</div>
                <div class="loading-item" id="load-item-3">✅ Determinando el protocolo ideal...</div>
                <div class="loading-item" id="load-item-4">🔴 Generando su plan personalizado...</div>
            </div>

            <p class="loading-subtitle" style="margin-top: 20px">Por favor, espere mientras procesamos su información...</p>
        </div>
    `;
    quizContainer.innerHTML = html;

    // Animation Logic
    let percent = 0;
    const bar = document.getElementById('loading-bar');
    const text = document.getElementById('loading-percent');

    const interval = setInterval(() => {
        percent += 1;
        bar.style.width = `${percent}%`;
        text.innerText = `${percent}%`;

        if (percent === 25) document.getElementById('load-item-1').classList.add('completed');
        if (percent === 50) document.getElementById('load-item-2').classList.add('completed');
        if (percent === 75) document.getElementById('load-item-3').classList.add('completed');
        if (percent === 90) document.getElementById('load-item-4').classList.add('active');

        if (percent >= 100) {
            clearInterval(interval);
            setTimeout(() => {
                currentStep++;
                renderStep();
            }, 500);
        }
    }, 50); // 5 seconds total approx
}

function renderResults() {
    const currentSize = parseFloat(answers[8]) || 15; // Default to 15 if something goes wrong
    const potentialSize = currentSize + 5;

    const html = `
        <div class="results-container fade-in">
            <h2 class="question-title">Su Resultado <span class="highlight-red">Personalizado</span></h2>
            <p class="potential-subtitle">Basado en su análisis, descubrimos su potencial de aumento</p>

            <div class="result-card">
                <h3 class="potential-title">Puede aumentar hasta <span class="highlight-red">5cm</span> de su miembro</h3>
                <p class="potential-subtitle">Su miembro tiene potencial para crecer en solo 30 días</p>

                <div class="visual-comparison">
                    <div class="size-box size-current">
                        <div>ACTUAL</div>
                        <div style="font-size: 1.5rem">${currentSize}cm</div>
                    </div>
                    <div class="arrow-icon">→</div>
                    <div class="size-box size-potential">
                        <div>POTENCIAL</div>
                        <div style="font-size: 1.5rem">${potentialSize}cm</div>
                    </div>
                </div>

                <div class="stats-grid">
                    <div class="stat-item">
                        <span class="stat-icon">📊</span>
                        <span><strong>97%</strong> de las personas logran alcanzar su potencial máximo en 30 días siguiendo nuestro protocolo.</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-icon">⏱️</span>
                        <span>Su protocolo personalizado requiere solo <strong>15 minutos</strong> al día para resultados efectivos.</span>
                    </div>
                </div>

                <button class="btn btn-primary btn-full" onclick="handleCheckoutStep()">Comenzar Mi Protocolo Personalizado</button>
                <p class="input-helper" style="margin-top: 15px">Comience ahora y vea resultados en solo 30 días.</p>
            </div>
        </div>
    `;
    quizContainer.innerHTML = html;
}

function handleCheckoutStep() {
    currentStep++;
    renderStep();
}

function renderCheckout() {
    const html = `
        <div class="checkout-container fade-in">
            <h2 class="question-title">Acceso Completo al <span class="highlight-red">Bastón Supremo</span></h2>
            <p class="potential-subtitle">Desbloquea todo tu potencial con nuestro protocolo científicamente comprobado</p>

            <div class="premium-card">
                <h3 class="potential-title" style="color: var(--primary-red)">Plan Premium</h3>
                <p class="potential-subtitle">Acceso completo al método</p>

                <div class="benefits-list">
                    <div class="benefit-item"><span class="check-icon">✓</span> Protocolo Completo + Acceso Premium</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Método de excelencia: de básico a avanzado</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Manuales exclusivos (principiante y avanzado)</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Clases en video detalladas</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Enfoque en crecimiento, grosor y rendimiento</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Soporte 24h + Comunidad VIP</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Bono Especial: Guía de la Atracción</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Acceso De por Vida (sin mensualidades)</div>
                    <div class="benefit-item"><span class="check-icon">✓</span> Garantía de 7 días - riesgo cero</div>
                </div>

                <a href="https://pay.kiwify.com/1pt3Ak2" target="_blank" class="btn btn-primary btn-full" style="text-decoration: none; display: block; line-height: 20px;">COMENZAR AHORA</a>
                <p class="input-helper" style="margin-top: 10px">🔒 Pago seguro procesado por Kiwify</p>
            </div>

            <div class="guarantee-section">
                <h3 style="margin-bottom: 10px">🛡️ Garantía de 30 Días</h3>
                <p style="font-size: 0.9rem; color: var(--text-secondary)">Si no está completamente satisfecho con los resultados, le devolvemos el 100% de su dinero.</p>
            </div>
        </div>
    `;
    quizContainer.innerHTML = html;
}
