let registros = [];

function calcularImpuesto() {
  let nombre = document.getElementById("articulo").value;
  let costo = parseFloat(document.getElementById("costo").value);

  let tablaHistorial = document.getElementById("tablaHistorial").getElementsByTagName(`tbody`)[0];
  let resultado = document.getElementById("resultado");

  if (nombre === "" || isNaN(costo)) {
    alert("⚠️ Error: campo vacío o número inválido");
    return;
  }

  let impuestoAcumulado = 0;

  if (costo > 20) {
    let dineroEnEsteTramo = Math.min(costo - 20, 20); 
    impuestoAcumulado += dineroEnEsteTramo * 0.30;
  }
  if (costo > 40) {
    let resto = costo - 40;
    let porcentajeResto = (costo > 500) ? 0.50 : 0.40;
    impuestoAcumulado += resto * porcentajeResto;
  }

  let totalAPagar = costo + impuestoAcumulado;
  let nuevoRegistro = {
    nombre: nombre,
    costo: costo,
    impuesto: impuestoAcumulado,
    total: totalAPagar
  };

  registros.push(nuevoRegistro);

  resultado.innerHTML = `Su costo total es <strong>$${nuevoRegistro.total.toFixed(2)}</strong> del artículo "${nombre}"`;

  let nuevaFila = tablaHistorial.insertRow();
  nuevaFila.innerHTML = `
    <td>🛒</td>
    <td>${nuevoRegistro.nombre}</td>
    <td>$${nuevoRegistro.costo.toFixed(2)}</td>
    <td>$${nuevoRegistro.impuesto.toFixed(2)}</td>
    <td>$${nuevoRegistro.total.toFixed(2)}</td>
  `;

  document.querySelector(".formularioImpuesto").reset();
}