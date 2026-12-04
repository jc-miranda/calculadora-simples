function somar(a, b) {
  return a + b;
}

function subtrair(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  return a / b;
}

function calcular(operacao) {
  let numero1 = parseFloat(document.getElementById('numero1').value);
  let numero2 = parseFloat(document.getElementById('numero2').value);
  let resultado = 0;

  if (isNaN(numero1) || isNaN(numero2)) {
    document.getElementById('resultado').textContent = '--';
    document.getElementById('mensagem').textContent = 'Digite os dois números.';
    return;
  }

  if (operacao == '+') {
    resultado = somar(numero1, numero2);
  } else if (operacao == '-') {
    resultado = subtrair(numero1, numero2);
  } else if (operacao == '*') {
    resultado = multiplicar(numero1, numero2);
  } else if (operacao == '/') {
    if (numero2 == 0) {
      document.getElementById('resultado').textContent = '--';
      document.getElementById('mensagem').textContent = 'Não dá para dividir por zero.';
      return;
    }
    resultado = dividir(numero1, numero2);
  }

  document.getElementById('resultado').textContent = resultado;
  document.getElementById('mensagem').textContent = 'Cálculo realizado com sucesso.';
}
