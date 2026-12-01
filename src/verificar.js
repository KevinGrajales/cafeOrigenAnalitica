// Imporrtando datos y funciones.

const ventas = require('./datos');
const { generarVentas } = require('./generador');
const { clientesRecurrentesSet, comprasPorCliente } =
  require("./optimizadas");

  const { performance } = require("node:perf_hooks");

const { mejorSemana } = require("./optimizadas");

const { parMasCercano } = require("./optimizadas");
const catalogo = require("./catalogo");



const {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    VentasCiudad,
    ventasPorCiudadM,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    mejorSemanaBruta
} = require('./analitica');


//  Verificar total vendido
const totalCiclo = totalVendido(ventas);
const totalMetodo = totalVendidoM(ventas);

if (totalCiclo === totalMetodo) {
    console.log("Total vendido: OK");
} else {
    console.log("Total vendido: DIFERENTE");
}

// Verificar unidades vendidas
const unidadesCiclo = unidadesVendidas(ventas);
const unidadesMetodo = unidadesVendidasM(ventas);    


if (unidadesCiclo === unidadesMetodo) {
    console.log("Unidades vendidas: OK");
} else {
    console.log("Unidades vendidas: DIFERENTE");
}

// Verificar ventas por ciudad

const ventasCiudadCiclo = VentasCiudad(ventas);
const ventasCiudadMetodo = ventasPorCiudadM(ventas);


if (ventasCiudadCiclo === ventasCiudadMetodo) {
    console.log("Ventas por ciudad: OK");
} else {
    console.log("Ventas por ciudad: DIFERENTE");
}


// impresion de clientes recurrentes

  console.log("Clientes recurrentes:", clientesRecurrentes(ventas));



  // Impresion de las funciones de normalizacion con metodos de arreglo y con ciclo

  const lote = generarVentas(10000);

const cadena = totalCiudadCadena(lote, "Medellín");
const unaPasada = totalCiudadUnaPasada(lote, "Medellín");

console.log("Total con cadena:", cadena);
console.log("Total con una pasada:", unaPasada);
console.log("¿Coinciden?", cadena === unaPasada);


// impresesion de funciones CLientes recurrentes con SET

const recurrentes = clientesRecurrentesSet(ventas);
console.log("Clientes recurrentes:", recurrentes);

const compras = comprasPorCliente(ventas);
console.log("Compras por cliente:", compras);


function clientesRecurrentesMap(ventas) {
  const compras = comprasPorCliente(ventas);

  return [...compras]
    .filter(([cliente, cantidad]) => cantidad > 1)
    .map(([cliente]) => cliente);
}

function ordenarClientes(clientes) {
  return [...clientes].sort();
}

function verificarVersiones(nombre, datos) {
  const original = ordenarClientes(clientesRecurrentes(datos));
  const conSet = ordenarClientes(clientesRecurrentesSet(datos));
  const conMap = ordenarClientes(clientesRecurrentesMap(datos));

  const coinciden =
    JSON.stringify(original) === JSON.stringify(conSet) &&
    JSON.stringify(original) === JSON.stringify(conMap);

  console.log(`\n${nombre}`);
  console.log("¿Coinciden las tres versiones?", coinciden);

  if (!coinciden) {
    console.log("Original:", original);
    console.log("Set:", conSet);
    console.log("Map:", conMap);
  }
}


// Comparacion de versiones de clientes recurrentes

function verificarResultados(lote, nombre) {
  const original = clientesRecurrentes(lote).sort();
  const conSet = clientesRecurrentesSet(lote).sort();
  const conMap = clientesRecurrentesMap(lote).sort();

  const iguales =
    JSON.stringify(original) === JSON.stringify(conSet) &&
    JSON.stringify(original) === JSON.stringify(conMap);

  console.log(`${nombre}: ${iguales ? "Coinciden" : "NO coinciden"}`);
}


verificarResultados(ventas, "Datos del Día 1");
verificarResultados(generarVentas(5000), "5.000 ventas generadas");


// verificacion que las 2 funciones de mejor semana coincidan

const ventasDiarias = [
  320, 410, 280, 390, 510, 620, 700,
  300, 290, 450, 480, 530, 610, 680,
  350, 330, 420, 470, 560, 640, 710,
  380, 360, 440, 500, 590, 650, 720,
  400, 370
];

const k = 7;

const resultadoBruto = mejorSemanaBruta(ventasDiarias, k);
const resultadoOptimizado = mejorSemana(ventasDiarias, k);

console.log("Septiembre - fuerza bruta:", resultadoBruto);
console.log("Septiembre - ventana deslizante:", resultadoOptimizado);

if (
  resultadoBruto.total === resultadoOptimizado.total &&
  resultadoBruto.diaInicio === resultadoOptimizado.diaInicio
) {
  console.log("Septiembre: OK");
} else {
  console.log("Septiembre: DIFERENTE");
}


// Funcion dias aleatorios

const diasAleatorios = Array.from(
  { length: 100000 },
  () => Math.floor(Math.random() * 1000)
);

const inicioBruta = performance.now();
mejorSemanaBruta(diasAleatorios, k);
const finBruta = performance.now();

const inicioOptimizada = performance.now();
mejorSemana(diasAleatorios, k);
const finOptimizada = performance.now();

console.log(
  "Tiempo fuerza bruta:",
  (finBruta - inicioBruta).toFixed(3),
  "ms"
);

console.log(
  "Tiempo optimizada:",
  (finOptimizada - inicioOptimizada).toFixed(3),
  "ms"
);


console.log("Presupuesto 100.000:", parMasCercano(catalogo, 100000));
console.log("Presupuesto 140.000:", parMasCercano(catalogo, 140000));
console.log("Presupuesto 40.000:", parMasCercano(catalogo, 40000));