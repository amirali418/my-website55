const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formNote = document.getElementById('formNote');

form.addEventListener('submit', async function (event) {
    event.preventDefault();

    const name = form.querySelector('input[name="name"]').value;
    submitBtn.disabled = true;
    submitBtn.textContent = 'در حال ارسال...';

    try {
        const response = await fetch('https://formspree.io/f/mbgrazbr', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(form)
        });

        if (response.ok) {
            formNote.textContent = 'ممنون ' + name + '! پیامت برام فرستاده شد ✅';
            form.reset();
        } else {
            formNote.textContent = 'یه مشکلی پیش اومد، دوباره امتحان کن.';
        }
    } catch (err) {
        formNote.textContent = 'اتصال برقرار نشد، دوباره امتحان کن.';
    }

    submitBtn.disabled = false;
    submitBtn.textContent = 'ارسال پیام';
});

// ===== بازی حدس عدد =====
let secretNumber = Math.floor(Math.random() * 100) + 1;
let guessCount = 0;

function checkGuess() {
    const input = document.getElementById("guessInput");
    const result = document.getElementById("result");
    const attempts = document.getElementById("attempts");

    const guess = Number(input.value);
    guessCount++;

    if (guess === secretNumber) {
        result.textContent = "🎉 آفرین! درست حدس زدی!";
        secretNumber = Math.floor(Math.random() * 100) + 1;
        guessCount = 0;
    } else if (guess > secretNumber) {
        result.textContent = "عددت بزرگه، کوچیک‌تر بگو 📉";
    } else if (guess < secretNumber) {
        result.textContent = "عددت کوچیکه، بزرگ‌تر بگو 📈";
    }

    attempts.textContent = "تعداد حدس‌هات: " + guessCount;
    input.value = "";
}
// ===== پیام خوش‌آمدگویی تصادفی =====
const messages = [
    "خوش اومدی رفیق! 😎",
    "چه خبر؟ خوشحالم اومدی 👋",
    "سلام قهرمان! 🚀",
    "به به، چه عجب اومدی 😄",
    "خوشحالم می‌بینمت! ✨"
];

const randomIndex = Math.floor(Math.random() * messages.length);
document.getElementById("welcomeMsg").textContent = messages[randomIndex];