let prizes = document.querySelectorAll(".prize");
let result = document.querySelector(".prize__result");
let button = document.querySelector(".prize__button");
let prizes_numbers_elements = document.querySelectorAll(".prize__number");
function handler() {
    let prizes_numbers = [];
    for (let prize_number = 0; prize_number < prizes_numbers_elements.length; prize_number++) {
        prizes_numbers.push(prizes_numbers_elements[prize_number].textContent);
    }
    let number = Math.round(Math.random() * (prizes_numbers.length - 1));
    for (let prize_number = 0; prize_number < prizes.length; prize_number++) {
        prizes[prize_number].classList.remove("active");
        if (prizes_numbers[number] == prizes[prize_number].lastElementChild.textContent) {
            prizes[prize_number].classList.add("active");
        }
    }
    result.innerHTML = prizes_numbers[number];
}
button.addEventListener("click", handler);