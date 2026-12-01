
// Importacion de los demas archivos para traer datos y funciones.

const datos = require('./datos');
const { generarVentas } = require('./generador');
const catalogo = require('./catalogo');
const analitica = require('./analitica');
const optimizadas = require('./optimizadas');

// Funcion Argumento que procesa el valor de entrada que se va a dar en la ejecucion

const argumento = process.argv[2];
const ventas = argumento === undefined ? datos : generarVentas(Number(argumento));
if (argumento !== undefined && (!Number.isInteger(Number(argumento)) || Number(argumento) < 1)) {
  console.error('Uso: node src/reporte.js [cantidad_de_ventas_entera_mayor_a_0]');
  process.exit(1);

}

// Declaracion de variables para tomar las funciones y tener agilidad al usarlas en la ejecuccion

const moneda = valor => `$${valor.toLocaleString('es-CO')}`;
const ciudades = analitica.VentasCiudad(ventas);
const top = analitica.topProductosPorValor(ventas, 3);
const recurrentes = optimizadas.clientesRecurrentesSet(ventas);
const estrellas = optimizadas.productoEstrellaPorCiudad(ventas);
const combo = optimizadas.ComboRegaloMap(catalogo, 87000);
const clienteUnico = optimizadas.primerClienteUnico(ventas);


// Ejecucion de las funciones en forma de reporte

console.log('\n==============================================');
console.log('       CAFÉ ORIGEN — REPORTE DE VENTAS');
console.log(`       ${ventas.length.toLocaleString('es-CO')} registros`);
console.log('==============================================\n');
console.log('INDICADORES GENERALES');
console.log(`Unidades vendidas: ${analitica.unidadesVendidas(ventas).toLocaleString('es-CO')}`);
console.log(`Valor total: ${moneda(analitica.totalVendido(ventas))}`);
console.log(`Ticket promedio: ${moneda(analitica.ticketPromedioVentas(ventas))}`);
const mayor = analitica.ventaMayor(ventas);
console.log(`Venta de mayor valor: ${mayor ? `${mayor.producto} — ${moneda(analitica.valorVenta(mayor))}` : 'Sin ventas'}`);

console.log('\nVENTAS POR CIUDAD');
for (const [ciudad, valor] of Object.entries(ciudades)) console.log(`${ciudad.padEnd(20)} ${moneda(valor)}`);
console.log('\nTOP 3 PRODUCTOS POR INGRESOS');
for (const [producto, total] of top) console.log(`${producto}: ${moneda(total)}`);
console.log('\nCLIENTES RECURRENTES');
console.log(`${recurrentes.length} clientes: ${recurrentes.join(', ') || 'ninguno'}`);
console.log('\nPRODUCTO ESTRELLA POR CIUDAD');
for (const [ciudad, info] of estrellas) console.log(`${ciudad}: ${info.producto} (${info.frecuencia} compras)`);
console.log('\nCOMBO DE REGALO SUGERIDO ($87.000)');
console.log(combo ? `${combo.producto1.producto} + ${combo.producto2.producto} = ${moneda(combo.suma)}` : 'No se encontró combinación.');
console.log('\nCLIENTE PARA CUPÓN (primera compra única)');
console.log(clienteUnico || 'No hay cliente único.');
console.log('\nMEJOR SEMANA (datos de ejemplo, ventana de 7 días)');
const dias = [320,410,280,390,510,620,700,300,290,450,480,530,610,680,350,330,420,470,560
              ,640,710,380,360,440,500,590,650,720,400,370];
const semana = optimizadas.mejorSemana(dias, 7);
console.log(semana ? `Total: ${moneda(semana.total)}; día inicial: ${semana.diaInicio}` : 'No hay suficientes días.');
console.log('\n==============================================\n');
