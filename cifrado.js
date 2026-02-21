// Esta función sirve para que Google muestre tu página web
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
      .setTitle('Cifrador Cesar y Atbash')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// LÓGICA DE CIFRADO
function procesarMensaje(datos) {
  var texto = datos.texto;
  var metodo = datos.metodo;
  var operacion = datos.operacion; // 'cifrar' o 'descifrar'
  var alfabeto = datos.alfabeto; // El conjunto de caracteres ASCII que el usuario defina
  var desplazamiento = parseInt(datos.desplazamiento) || 3;
  
  if (metodo === "CESAR") {
    return cifrarCesar(texto, desplazamiento, alfabeto, operacion);
  } else {
    return cifrarAtbash(texto, alfabeto);
  }
}

function cifrarCesar(texto, despl, alfabeto, operacion) {
  if (operacion === 'descifrar') despl = -despl;
  var resultado = "";
  var n = alfabeto.length;

  for (var i = 0; i < texto.length; i++) {
    var char = texto[i];
    var index = alfabeto.indexOf(char);
    
    if (index !== -1) {
      // Fórmula: (Posición actual + Desplazamiento) mod Tamaño del Alfabeto
      var nuevoIndex = (index + despl) % n;
      if (nuevoIndex < 0) nuevoIndex += n;
      resultado += alfabeto[nuevoIndex];
    } else {
      resultado += char; // Si no está en el alfabeto, se queda igual
    }
  }
  return resultado;
}

function cifrarAtbash(texto, alfabeto) {
  var resultado = "";
  var n = alfabeto.length;
  for (var i = 0; i < texto.length; i++) {
    var index = alfabeto.indexOf(texto[i]);
    if (index !== -1) {
      // Fórmula: Espejo (n - 1 - posición actual)
      resultado += alfabeto[n - 1 - index];
    } else {
      resultado += texto[i];
    }
  }
  return resultado;
}