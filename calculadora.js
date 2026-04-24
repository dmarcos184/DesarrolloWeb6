const inputNumero1 = document.getElementById("Numero1");
const inputNumero2 = document.getElementById("Numero2");
const inputOperacion = document.getElementById("Operacion");
const outputResultado = document.getElementById("Resultado");
const botonCalcular = document.getElementById("botonCalcular");

botonCalcular.addEventListener("click", (e) => {
  e.preventDefault();

  let Numero1 = parseInt(inputNumero1.value);
  let Numero2 = parseInt(inputNumero2.value);
  let Operacion = parseInt(inputOperacion.value);
  let Resultado;

switch (Operacion) {
  case 1:
    Resultado = Numero1 + Numero2;
    break;
  case 2:
    Resultado = Numero1 - Numero2;
    break;
  case 3:
    Resultado = Numero1 * Numero2;
    break;
  case 4:
    Resultado = Numero1 / Numero2;
    break;
}

outputResultado.value = Resultado;

});
