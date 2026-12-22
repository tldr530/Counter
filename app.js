const increase = document.querySelector(".increase");
const decrease = document.querySelector(".decrease");
const reset = document.querySelector(".reset");
const count = document.querySelector("#count");

let number = 0;

function show() {
  count.textContent = number;

  count.classList.remove("green", "red"); // gray

  if (number > 0) {
    count.classList.add("green");
  } else if (number < 0) {
    count.classList.add("red");
  }
}

increase.addEventListener("click", function () {
  number += 1;
  show();
});

decrease.addEventListener("click", function () {
  number -= 1;
  show();
});

reset.addEventListener("click", function () {
  number = 0;
  show();
});
