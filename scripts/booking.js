const days = document.querySelectorAll(".day-selector li");
const full = document.getElementById("full");
const half = document.getElementById("half");
const clearBtn = document.getElementById("clear-button");
const output = document.getElementById("calculated-cost");

let selectedDays = [];
let rate = 35;

days.forEach(day => {
    day.addEventListener("click", () => {
        if (selectedDays.includes(day)) {
            selectedDays = selectedDays.filter(d => d !== day);
            day.classList.remove("clicked");
        } else {
            selectedDays.push(day);
            day.classList.add("clicked");
        }
        updateTotal();
    });
});

clearBtn.addEventListener("click", () => {
    selectedDays = [];
    days.forEach(d => d.classList.remove("clicked"));
    output.innerHTML = 0;
});

half.addEventListener("click", () => {
    rate = 20;
    half.classList.add("clicked");
    full.classList.remove("clicked");
    updateTotal();
});

full.addEventListener("click", () => {
    rate = 35;
    full.classList.add("clicked");
    half.classList.remove("clicked");
    updateTotal();
});

function updateTotal() {
    output.innerHTML = selectedDays.length * rate;
}