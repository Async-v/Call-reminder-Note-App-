// =======================
// DOM SELECTION
// =======================
const addbtn = document.querySelector('#add-form');
const formContainer = document.querySelector('#form-container');

const cardStacks = document.querySelector('.card-stack');
const upBtn = document.querySelector('#upbtn');
const downBtn = document.querySelector('#downbtn');

const form = document.querySelector('.call-form');
const inputs = document.querySelectorAll('.call-form input[type="text"]');

const imageInput = inputs[0];
const nameInput = inputs[1];
const townInput = inputs[2];
const purposeInput = inputs[3];

const categoryRadios = document.querySelectorAll('.call-form input[name="category"]');
const closeBtn = document.querySelector('.close-btn');

// =======================
// LOCAL STORAGE HELPERS
// =======================
function getTasks() {
    return JSON.parse(localStorage.getItem('tasks')) || [];
}

function saveToLocalStorage(obj) {
    const tasks = getTasks();
    tasks.push(obj);
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// =======================
// CARD RENDER
// =======================
function showCards() {
    const cards = getTasks();
    cardStacks.innerHTML = "";

    cards.forEach(crd => {
        const card = document.createElement('div');
        card.className = 'card';

        card.innerHTML = `
            <div class="card-top">
                <img class="avatar" src="${crd.imageVal}">
                <h2>${crd.nameVal}</h2>
            </div>

            <div class="card-info">
                <div class="label">
                    <p>Home town</p>
                    <p>Purpose</p>
                </div>
                <div class="value left-text">
                    <p>${crd.townVal}</p>
                    <p>${crd.purposeVal}</p>
                </div>
            </div>

            <div class="card-actions">
                <button class="call-btn">📞 Call</button>
                <button class="msg-btn">Message</button>
            </div>
        `;

        cardStacks.appendChild(card);
    });

    updateStack();
}

// =======================
// STACK STYLE (TOP 3)
// =======================
function updateStack() {
    const cards = document.querySelectorAll('.card-stack .card');

    cards.forEach((card, i) => {
        if (i < 3) {
            card.style.zIndex = 3 - i;
            card.style.transform = `translateY(${i * 12}px) scale(${1 - i * 0.04})`;
            card.style.opacity = `${1 - i * 0.2}`;
        } else {
            card.style.opacity = "0";
            card.style.zIndex = "0";
        }
    });
}

// =======================
// STACK CONTROLS
// =======================
upBtn.addEventListener('click', () => {
    const last = cardStacks.lastElementChild;
    if (last) {
        cardStacks.prepend(last);
        updateStack();
    }
});

downBtn.addEventListener('click', () => {
    const first = cardStacks.firstElementChild;
    if (first) {
        cardStacks.append(first);
        updateStack();
    }
});

// =======================
// FORM OPEN / CLOSE
// =======================
addbtn.onclick = () => formContainer.style.display = 'block';
closeBtn.onclick = () => formContainer.style.display = 'none';

// =======================
// VALIDATION + SUBMIT
// =======================
form.addEventListener('submit', e => {
    e.preventDefault();

    const imageVal = imageInput.value.trim();
    const nameVal = nameInput.value.trim();
    const townVal = townInput.value.trim();
    const purposeVal = purposeInput.value.trim();
    const selected = [...categoryRadios].find(r => r.checked)?.value;

    if (!imageVal || !nameVal || !townVal || !purposeVal) {
        alert('All fields are required');
        return;
    }

    if (!selected) {
        alert('Please select a category');
        return;
    }

    saveToLocalStorage({
        imageVal,
        nameVal,
        townVal,
        purposeVal,
        selected
    });

    form.reset();
    formContainer.style.display = 'none';
    showCards();
});

// =======================
// INIT
// =======================
showCards();
