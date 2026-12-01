# Cafe Origen.

Café Origen es una tostadora de café de especialidad de Medellín que vende en su tienda física, en ferias y por pedidos en línea a varias ciudades del país. Hoy lleva sus ventas en hojas de cálculo y nadie sabe responder con certeza preguntas como “¿cuál fue nuestro producto más vendido?” o “¿qué ciudad nos compra más?”. Tú trabajas como desarrollador(a) junior en Nodo Digital, la agencia que acaba de firmar con Café Origen la construcción de su motor de analítica. Esta semana no construirás pantallas: construirás la lógica que responde preguntas de negocio sobre los datos, y la harás cada vez más eficiente. Durante toda la semana trabajarás sobre el mismo repositorio, y cada MiniReto agregará una parte del producto final.

# Objetivos específicos.



Modelar el historial de ventas como un arreglo de objetos y explorarlo para detectar casos borde antes de programar.
Calcular indicadores básicos de negocio con ciclos manuales y los patrones contador, acumulador y máximo.
Reescribir las soluciones con métodos de arreglo y construir rankings y agrupaciones.
Integrar las funciones en un primer reporte por consola y depurar errores de forma sistemática.

# ¿Cómo ejecutar el proyecto?.

Para ejecutar el proyecto localmente, sigue estos pasos:

Clonar el repositorio:

git clone URL_DEL_REPOSITORIO

Ingresar a la carpeta del proyecto:

cd cafeOrigenAnalitica

Ejecutar el programa desde la terminal:

node src/verificar.js

Si el archivo principal del reporte tiene otro nombre, reemplaza verificar.js por el nombre correspondiente.




# ¿Qué preguntas responde el proyecto?.

El sistema permite responder preguntas relacionadas con el comportamiento de las ventas de Café Origen:

¿Cuántas unidades se han vendido en total?

¿Cuál es el valor total de las ventas?

¿Cuánto dinero se ha generado por cada ciudad?

¿Cuántas unidades se han vendido por cada producto?

¿Cuáles son los tres productos que más ingresos generan?

¿Cuál es el valor de las ventas y la cantidad de unidades vendidas en una fecha específica?

¿Cuál ha sido la venta de mayor valor?

¿Cuál es el promedio de las ventas?





## Ejecución.

Desde la raíz del repositorio:

**Terminal de Visual Studio Code**:
# Reporte con las ventas de ejemplo del Día 1.
node src/reporte.js

# Reporte con un lote sintético generado.
node src/reporte.js 10000
node src/reporte.js 100000

# Ejecutar verificaciones y comparaciones de algoritmos.
node src/verificar.js


El argumento opcional de `reporte.js` debe ser un entero mayor que cero. Si se omite, se usa `src/datos.js`; si se indica, se generan ventas con `src/generador.js`.

## Preguntas que responde.

- ¿Cuántas unidades se vendieron y cuál fue el valor total?
- ¿Cuál es el ticket promedio y la venta de mayor valor?
- ¿Cuánto se vendió por ciudad?
- ¿Cuáles son los tres productos con mayores ingresos?
- ¿Qué clientes son recurrentes?
- ¿Cuál es el producto estrella por ciudad?
- ¿Qué combinación de productos suma el presupuesto definido para el combo de regalo?
- ¿Qué cliente aparece una sola vez y puede recibir un cupón?
- ¿Cuál es la ventana de siete días con mayor venta en el arreglo de ventas diarias de ejemplo?

## Estructura del proyecto.

| Archivo | Responsabilidad |
|---|---|
| `src/datos.js` | Datos de ventas de ejemplo. |
| `src/catalogo.js` | Catálogo de productos y precios. |
| `src/generador.js` | Generación de lotes sintéticos de ventas. |
| `src/analitica.js` | Indicadores base y versiones con ciclos/métodos de arreglo. |
| `src/optimizadas.js` | Soluciones optimizadas con `Set`, `Map`, ventana deslizante y dos punteros. |
| `src/verificar.js` | Verificación de resultados y comparación de algoritmos. |
| `src/reporte.js` | Reporte final por consola; acepta cantidad opcional de ventas. |
| `RENDIMIENTO.md` | Complejidades y mediciones de ejecución. |
| `bitacora.md` | Registro del proceso y aprendizajes de los MiniRetos. |

## Notas.

El reporte de mejor semana usa el arreglo diario de ejemplo definido en el código; no se deriva de las ventas transaccionales porque estas no se agregan por día en este reporte. El combo sugerido usa un presupuesto fijo de $87.000. El generador produce datos aleatorios, por lo que los resultados de cada lote pueden cambiar entre ejecuciones.


