const heart = document.getElementById('heart');
const countEl = document.getElementById('count');
const statusText = document.getElementById('statusText');
const bottomBtn = document.getElementById('bottomBtn');

let isAlarmOn = true;

// Главная функция — показать любовь
function triggerLove() {
if (!isAlarmOn) return;

const randomCount = Math.floor(Math.random() * 3) + 1; // от 1 до 3

countEl.textContent = randomCount;
statusText.textContent = `${randomCount} человек любит тебя рядом!`;

// Анимация сердца
heart.style.transform = 'translate(-50%, -50%) scale(1.4)';
setTimeout(() => {
heart.style.transform = 'translate(-50%, -50%) scale(1)';
}, 500);

// Анимация колец
document.querySelectorAll('.ring').forEach(ring => {
ring.style.animation = 'none';
void ring.offsetWidth;
ring.style.animation = 'ringPulse 2.2s infinite ease-out';
});
}

// Клик по большому сердцу
heart.addEventListener('click', triggerLove);

// Клик по нижней кнопке
bottomBtn.addEventListener('click', triggerLove);

// Кнопка Вкл/Выкл (если нужно)
document.getElementById('alarmBtn')?.addEventListener('click', () => {
isAlarmOn = !isAlarmOn;
const btn = document.getElementById('alarmBtn');
if (btn) {
btn.textContent = isAlarmOn ? "ВЫКЛЮЧИТЬ" : "ВКЛЮЧИТЬ";
}
if (!isAlarmOn) {
countEl.textContent = "0";
statusText.textContent = "Никто не любит тебя рядом...";
}
});

// При запуске — чистый ноль
document.addEventListener('DOMContentLoaded', () => {
countEl.textContent = "0";
statusText.textContent = "Никто не любит тебя рядом...";
});