

// Importacion de arreglos

const catalogo = require("./catalogo")
const ventas = require("./datos") 

module.exports = {
  clientesRecurrentesSet,
  comprasPorCliente,
  mejorSemana,
  parMasCercano,
  ComboRegaloMap,
  productoEstrellaPorCiudad,
  primerClienteUnico
};

// Funcion venta recurrente optimizada

function clientesRecurrentesSet(ventas) {
  const vistos = new Set();
  const recurrentes = new Set();

  for (const v of ventas) {
    if (vistos.has(v.cliente)) {
      recurrentes.add(v.cliente);
    } else {
      vistos.add(v.cliente);
    }
  }

  return [...recurrentes];
}


// Funcion Compra por cliente optimizada con Map

function comprasPorCliente(ventas) {
  const compras = new Map();

  for (const v of ventas) {
    compras.set(
      v.cliente,
      (compras.get(v.cliente) || 0) + 1
    );
  }

  return compras;
}

// Funcion Combo regalo con Map

function ComboRegaloMap(catalogo, valor) {
  const preciosVistos = new Map();

  for (const producto of catalogo) {
    const complemento = valor - producto.precio;

    if (preciosVistos.has(complemento)) {
      return {
        producto1: preciosVistos.get(complemento),
        producto2: producto,
        suma: valor
      };
    }

    preciosVistos.set(producto.precio, producto);
  }

  return null;
}

console.log("Combo de 87.000:", ComboRegaloMap(catalogo, 87000));
console.log("Combo de 61.000:", ComboRegaloMap(catalogo, 61000));
console.log("Combo sin solución:", ComboRegaloMap(catalogo, 50000));


// Funcion producto estrella

function productoEstrellaPorCiudad(ventas) {
  const frecuenciasPorCiudad = new Map();

  for (const venta of ventas) {
    // Ignorar registros sin unidades vendidas
    if (venta.cantidad <= 0) {
      continue;
    }

    // Normalizar la ciudad para agrupar "Medellín" y "medellín"
    const ciudad = venta.ciudad.trim().toLowerCase();
    const producto = venta.producto;

    if (!frecuenciasPorCiudad.has(ciudad)) {
      frecuenciasPorCiudad.set(ciudad, new Map());
    }

    const frecuenciasProductos = frecuenciasPorCiudad.get(ciudad);
    const frecuenciaActual = frecuenciasProductos.get(producto) || 0;

    frecuenciasProductos.set(producto, frecuenciaActual + 1);
  }

  const resultado = new Map();

  for (const [ciudad, frecuenciasProductos] of frecuenciasPorCiudad) {
    let productoEstrella = null;
    let mayorFrecuencia = 0;

    for (const [producto, frecuencia] of frecuenciasProductos) {
      // Con ">" el empate lo conserva el producto que apareció primero
      if (frecuencia > mayorFrecuencia) {
        productoEstrella = producto;
        mayorFrecuencia = frecuencia;
      }
    }

    resultado.set(ciudad, {
      producto: productoEstrella,
      frecuencia: mayorFrecuencia
    });
  }

  return resultado;
}


// Funcion Cliente unico 

function primerClienteUnico(ventas) {
  const frecuenciasClientes = new Map();

  // Primer recorrido: contar registros por cliente
  for (const venta of ventas) {
    const cliente = venta.cliente;
    const frecuenciaActual = frecuenciasClientes.get(cliente) || 0;

    frecuenciasClientes.set(cliente, frecuenciaActual + 1);
  }

  // Segundo recorrido: encontrar el primero que aparece una sola vez
  for (const venta of ventas) {
    if (frecuenciasClientes.get(venta.cliente) === 1) {
      return venta.cliente;
    }
  }

  return null;
}


console.log("Productos estrella:");
console.log(productoEstrellaPorCiudad(ventas));

console.log("Primer cliente único:");
console.log(primerClienteUnico(ventas));


// Funcion Mejor Semana optimizada

const ventasDiarias = [
  320, 410, 280, 390, 510, 620, 700,
  300, 290, 450, 480, 530, 610, 680,
  350, 330, 420, 470, 560, 640, 710,
  380, 360, 440, 500, 590, 650, 720,
  400, 370
];

const k = 7;

function mejorSemana(dias, k) {
  if (k <= 0 || k > dias.length) {
    return null;
  }

  // Calcular el total de la primera ventana
  let totalActual = 0;

  for (let i = 0; i < k; i++) {
    totalActual += dias[i];
  }

  let mejorTotal = totalActual;
  let diaInicio = 0;

  // Deslizar la ventana: quitar el día que sale y sumar el que entra
  for (let i = k; i < dias.length; i++) {
    totalActual = totalActual - dias[i - k] + dias[i];

    if (totalActual > mejorTotal) {
      mejorTotal = totalActual;
      diaInicio = i - k + 1;
    }
  }

  return {
    total: mejorTotal,
    diaInicio: diaInicio + 1
  };
}





console.log("Ventana deslizante:", mejorSemana(ventasDiarias, k));




// Funcion encontrar par mas cercano con presupuesto de 87.000

function parMasCercano(precios, presupuesto) {
  // Ordenar una copia por precio, de menor a mayor
  const ordenados = [...precios].sort((a, b) => a.precio - b.precio);

  let izquierda = 0;
  let derecha = ordenados.length - 1;

  let mejorPar = null;
  let mejorSuma = -Infinity;

  while (izquierda < derecha) {
    const suma = ordenados[izquierda].precio + ordenados[derecha].precio;

    if (suma <= presupuesto) {
      if (suma > mejorSuma) {
        mejorSuma = suma;
        mejorPar = {
          producto1: ordenados[izquierda],
          producto2: ordenados[derecha],
          suma: suma
        };
      }

      // La suma cabe; probamos una suma mayor
      izquierda++;
    } else {
      // La suma excede el presupuesto; reducimos el precio mayor
      derecha--;
    }
  }

  return mejorPar;
}