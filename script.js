const input = document.querySelector("#temporizador");
const button = document.querySelector("#button");
const number = document.querySelector("#numero");
const card = document.querySelector(".container");

let intervalo;

button.addEventListener("click", () => {
  let contador = input.value;
  clearInterval(intervalo);
  card.classList.remove("is-finished"); //css

  function suma() {
    if (contador > -1) {
      number.innerHTML = contador;
      contador--;
    } else {
      number.innerHTML = "¡LISTO!";
      clearInterval(intervalo);

      card.classList.add("is-finished"); //css
    }
  }

  intervalo = setInterval(suma, 1000);
});
