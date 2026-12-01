

18 / 11 / 2026

Dia 1 Semana 1.

En el reto 3 y 4 habian aglunos terminos que no conocia y lo investigue con la IA.
Los terminos son:  module.exports y require y se usan para exportar e importar datos de un archivo a otro.

----- Dicionario de datos.

            Despues de generar la tabla ventas se tiene que:

                - La tabla tiene 8 columnas
                    * La primera es el indicador del registro (0 a 11), tipo entero numerico.
                    * La segunda es id,(1 hacia adelante), tipo entero numerico, es un identificar incrementable que le da un valor unico y diferenciable a cada  registro.
                    * La tercera es fecha, tipo date, guarda la fecha en que se realizó la venta.
                    * La cuarta es cliente, tipo cadena de texto, donde deberia guardar el nombre del cliente, en este caso los nombra con numeros entre comillas.
                    *La quinta es producto, tipo cadena de texto, indica la descripcion del producto.
                    *La sexta es ciudad, tipo cadena de texto, indica el nombre de la ciudad donde se hizo la venta.
                    *La septima es cantidad, tipo entero numerico, indica la cantidad de de veces que se compro ese producto.
                    *La octava es precio, tipo dinero, indica el valor del producto.


------- Casos borde detectados.

            Problemas en la calidad de los datos:

                - El cliente deberia tener un nombre real y con cadenas de texto.
                - La ciudad tiene varias formaa de nombrar Medellin: con mayuscula al inicio y miniscula todo, lo cual podria generar problemas al momento de acomular ventas por ciudad.
                - En cantidad muestra un registro con 0 ventas, lo cual no tiene sentido que aparezca en los registros, ya que es una tabla sobre las ventas realizadas.



19 / 11 / 2026

Mini reto 2.

Indicadores en pseudocodigo.

    - Cuanto se vendio:

        Algoritmo venta

    Definir ProductosVendidos Como Entero
    Definir Producto Como Cadena
    Definir cantidad Como Entero
    Definir precio Como Entero
    Definir TotalVendido Como Entero
    Definir i Como Entero

    TotalVendido <- 0

    Escribir "Ingrese cuantos productos diferentes vendió"
    Leer ProductosVendidos

    Para i=1 Hasta ProductosVendidos Con Paso 1 Hacer

        Escribir "Ingrese el producto que se vendió"
        Leer Producto

        Escribir "Ingrese la cantidad de ventas que tuvo el producto"
        Leer Cantidad

        Escribir "Ingrese el precio del producto que registró como vendido"
        Leer precio

        TotalVendido <- TotalVendido + (Cantidad*Precio)

    Fin Para

    Escribir "El total vendido es: ", TotalVendido

FinAlgoritmo



    - Cuantas unidades salieron:

    Algoritmo UnidadesQueSalieron

    Definir MateriaPrima Como Entero
    Definir Porcion Como Entero
    Definir Salieron Como Real

    Escribir "Cuanta materia prima tiene (Ingrese en gramos)"
    Leer MateriaPrima

    Escribir "Con cuanta cantidad de cafe se llena una bolsa (Ingrese en gramos)"
    Leer Porcion

    Salieron <- MateriaPrima/Porcion

    Escribir "Las unidades que salieron son: ",Salieron

    Fin Algoritmo



    - Cual fue la venta mas grande:

   
        Algoritmo VentaMasGrande

            Definir CantidadVentas Como Entero
            Definir venta Como Entero
            Definir Temp Como Entero

            Temp <- 0

            Escribir "Ingrese la cantidad de ventas que realizó"
            Leer CantidadVentas

            Para i=1 Hasta CantidadVentas Con Paso 1 Hacer

                Escribir "Ingrese el valor de la venta ", i
                Leer venta

                Si venta > Temp Entonces
                    Temp <- venta
                Fin Si

            Fin Para

            Escribir "La venta mas grande es: ", Temp

        FinAlgoritmo


        - Cuanto gasta un cliente por compra:

        Algoritmo PromedioCompras

        Definir CantidadCompras Como Entero
        Definir ValorCompra Como Entero
        Definir TotalCompras Como Entero
        Definir PromedioCompras Como Entero

        TotalCompras <- 0
        PromedioCompras <- 0


        Escribir "Ingrese la cantidad de compras"
        Leer CantidadCompras

        Para i=1 Hasta CantidadCompras Con Paso 1 Hacer

                Escribir "Ingrese el valor de la compra ", i
                Leer ValorCompra

                TotalCompras <- TotalCompras + ValorCompra

        Fin Para

        PromedioCompras <- TotalCompras / CantidadCompras
        Escribir "El promedio que gasta un Cliente por compra es de ",PromedioCompras



        22 / 11 / 2026

        Casos especiales con el arreglo vacio:

        - Ventas mayores con arreglo vacio genera null, ya que la funcion hace una comparacion entre 2 registros y al ingresar 0, la funcion no tien que calcular, esta linea hace que retorne null: if (ventas.length === 0) return null;

        - Ventas x ciudad retorna : {}, ya que requiere recibir un arreglo para devoler otro, si no se ingresa nada, en este caso devuelve el arreglo vacio.

        - En los demas casos retorna 0.


        --- Tabla de traza - Total Vendido.

       Iteración   ID venta   Operación (cantidad × precio)   Valor venta   Acumulado

        Inicial     -          -                                -             $0
            1       1          2 × 42.000                       $84.000       $84.000
            2       2          1 × 26.000                       $26.000       $110.000
            3       3          1 × 95.000                       $95.000       $205.000
            4       4          1 × 42.000                       $42.000       $247.000
            5       5          3 × 45.000                       $135.000      $382.000
            6       6          2 × 26.000                       $52.000       $434.000
            7       7          1 × 120.000                      $120.000      $554.000
            8       8          0 × 42.000                       $0            $554.000
            9       9          2 × 45.000                       $90.000       $644.000
            10      10         4 × 42.000                       $168.000      $812.000
            11      11         1 × 95.000                       $95.000       $907.000
            12      12         3 × 26.000                       $78.000       $985.000


        --- Tabla de traza - Unidades Vendidas.

        Iteración   ID venta   Cantidad (v.cantidad)   Unidades acumuladas
        Inicial     -          -                       0
            1       1          2                       2
            2       2          1                       3
            3       3          1                       4
            4       4          1                       5
            5       5          3                       8
            6       6          2                       10
            7       7          1                       11
            8       8          0                       11
            9       9          2                       13
            10      10         4                       17
            11      11         1                       18
            12      12         3                       21 



        23 / 11 / 2026

        Respondo: ¿qué recorro?, ¿qué filtro?, ¿qué transformo?, ¿qué acumulo?, ¿cómo agrupo? de cada funcion.

        valorVenta(venta):
        
        - ¿Qué recorro? No recorro ningún arreglo. Recibo un objeto de venta.
        - ¿Qué filtro? No uso filtros en esta función.
        - ¿Qué transformo? Multiplico la cantidad por el precio para obtener el valor total de una venta.
        - ¿Qué acumulo? No acumulo valores.
        - ¿Cómo agrupo? No agrupo en esta función


        totalVendido(ventas):

        - ¿Qué recorro? El arreglo ventas, utilizando un ciclo for...of.
        - ¿Qué filtro? No filtro ningún registro.
        - ¿Qué transformo? Calculo el valor monetario de cada venta mediante valorVenta().
        - ¿Qué acumulo? El valor monetario de todas las ventas.
        - ¿Cómo agrupo? No agrupo registros; obtengo un único total.


        totalVendidoM(ventas):

        - ¿Qué recorro? El arreglo ventas mediante el método reduce().
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? Calculo el valor de cada venta con valorVenta().
        - ¿Qué acumulo? El dinero generado por todas las ventas mediante un acumulador.
        - ¿Cómo agrupo? No agrupo; obtengo un único resultado.


        unidadesVendidas(ventas):

        - ¿Qué recorro? El arreglo ventas mediante for...of.
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? No transformo los registros; accedo a su propiedad cantidad.
        - ¿Qué acumulo? Las unidades vendidas de todos los registros.
        - ¿Cómo agrupo? No agrupo; obtengo el total de unidades.


        unidadesVendidasM(ventas):

        - ¿Qué recorro? El arreglo ventas mediante reduce().
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? No transformo los registros; obtengo la propiedad cantidad.
        - ¿Qué acumulo? Las cantidades de todas las ventas.
        - ¿Cómo agrupo? No agrupo; obtengo un único total.


        ventaMayor(ventas):

        - ¿Qué recorro? El arreglo ventas mediante for...of.
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? Calculo el valor monetario de cada venta utilizando valorVenta().
        - ¿Qué acumulo? No sumo valores; conservo el registro que tenga el valor más alto.
        - ¿Cómo agrupo? No agrupo registros.

        ticketPromedioVentas(ventas):

        Según la implementación que construimos, divides el dinero total entre las unidades vendidas.
        - ¿Qué recorro? El arreglo ventas mediante for...of.
        - ¿Qué filtro? Compruebo que la cantidad y el valor de la venta sean diferentes de cero.
        - ¿Qué transformo? Calculo el valor monetario de cada venta mediante valorVenta().
        - ¿Qué acumulo? El dinero total y las unidades vendidas.
        - ¿Cómo agrupo? No agrupo registros; utilizo los acumulados para calcular el promedio.

        ventasPorCiudad(ventas):
        
        - ¿Qué recorro? El arreglo ventas mediante for...of.
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? Normalizo los nombres de las ciudades utilizando trim() y toLowerCase().
        - ¿Qué acumulo? El valor monetario de las ventas de cada ciudad.
        - ¿Cómo agrupo? Utilizo la ciudad normalizada como clave del objeto acumulador.

        ventasPorCiudadM(ventas):

        - ¿Qué recorro? El arreglo ventas mediante reduce().
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? Normalizo los nombres de las ciudades con trim() y toLowerCase().
        - ¿Qué acumulo? El valor monetario de las ventas de cada ciudad.
        - ¿Cómo agrupo? Utilizo un objeto acumulador cuyas propiedades representan las ciudades.

        totalPorCiudad(ventas):

        Si la implementaste con la misma lógica de ventasPorCiudad():
        - ¿Qué recorro? El arreglo ventas.
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? Normalizo los nombres de las ciudades para evitar diferencias por espacios o mayúsculas.
        - ¿Qué acumulo? El dinero generado por las ventas de cada ciudad.
        - ¿Cómo agrupo? Por ciudad, utilizando un objeto como acumulador.

        unidadesPorProducto(ventas):
        
        - ¿Qué recorro? El arreglo ventas mediante for...of.
        - ¿Qué filtro? No filtro registros.
        - ¿Qué transformo? No transformo los registros; accedo a la propiedad producto.
        - ¿Qué acumulo? Las cantidades vendidas de cada producto.
        - ¿Cómo agrupo? Utilizo el nombre del producto como clave del objeto acumulador.

        topProductosPorValor(ventas, k):

        - ¿Qué recorro? El arreglo ventas mediante for...of para procesar cada registro.
        - ¿Qué filtro? Selecciono los primeros k productos después de ordenarlos, utilizando slice().
        - ¿Qué transformo? Convierto el objeto acumulador en un arreglo mediante Object.entries() y ordeno sus elementos con sort().
        - ¿Qué acumulo? El dinero generado por cada producto.
        - ¿Cómo agrupo? Agrupo las ventas por nombre de producto y sumo el valor monetario de cada uno.


        // 24 - 11 - 2026

        En la reproduccion de errores que la gerente reporto, encontré que el error de la duplicacion de bogota ocurria porque las ciudades no estaban normalizadas y el error de ticket NaN se da porque si el cliente filtra un dia sin ventas, claramente no tiene datos para hacer un promedio.

        
        // 26 - 11 - 2026

        Si n se multiplica por 10, se espera que las operaciones de totalVendido se multipliquen por 10, porque visita cada venta una vez, es decir es lineal.
        
        En ventaMayor, las comparaciones pasan de n - 1 a 10n - 1.

        En totalPorCiudad, ccontando una visita y una comparación por venta, las operaciones son 2n, por lo que también se multiplican por 10.


        Despues de comparar resultados obtuve que:

        O(1), constante: no crece al aumentar n. Ejemplo: primeraVenta(ventas) siempre es 1
        O(n), lineal: crece proporcionalmente a n. Ejemplo: recorrer todas las ventas una vez. crece 10 veces.
        O(n²), cuadrática: suele ocurrir cuando hay un ciclo dentro de otro que recorre los datos, crece 100 veces.



    Análisis de los tiempos: Observe que cuando aumenta la cantidad de ventas, también aumenta el tiempo que tarda la función. Cuando se duplica la cantidad de ventas, el tiempo tiende a crecer cuatro veces.


    Estimación para cantidades mayores: Tome como referencia el tiempo medido con 16.000 ventas, y llegue a la conclusion que el tiempo crece aproximadamente siguiendo el mismo comportamiento que detalle anteriormente.

    Estimacion con 100.000 y 1.000.0000:

       100.000 ventas: 42.341 segundos
       1.000.000 de ventas: NaN


    Con 100.000 ventas tuve que esperar menos de 1 minuto, sigue siendo una prueba eficiente, pero con 1.000.000 de ventas se demora demasiado, segun los calculos:

    Usando O(n²): 100.000 = 10**2, por lo que al multiplicar las ventas por 10, el tiempo se multiplicaría por 100.
    42,341 × 100 = 4.234,1 segundos, aproximadamente 70 minutos y 34 segundos. 



    La función utiliza recurrentes.includes() para revisar si un cliente ya fue agregado a la lista de clientes recurrentes. Para hacerlo, busca dentro del arreglo y puede tener que revisar muchos elementos antes de encontrarlo o confirmar que no está.

    Esta búsqueda representa revisa el arreglo cada vez que se necesita comprobar un cliente. Como ocurre dentro de los ciclos que comparan las ventas, puede hacer que la función tarde todavía más y que su crecimiento llegue a ser de tipo O(n³).


    Conclusión para la gerente

    El reporte se vuelve lento porque, a medida que aumenta la cantidad de ventas, el sistema debe revisar muchas más combinaciones para encontrar los clientes recurrentes. Además, cada vez que encuentra un posible cliente repetido, debe buscar si ya lo había agregado a la lista. Por eso, cuando hay muchas ventas, el reporte necesita más tiempo para terminar.


   

     Comparación de las funciones para calcular el total por ciudad:

        Para comprobar que las dos versiones calculan el mismo resultado, generé un arreglo de 10.000 ventas y ejecuté ambas funciones con la ciudad Medellín.

            - Total con la cadena de métodos: 476204000
            - Total con una pasada: 476204000 
            - ¿Coinciden?: true

        Los dos resultados deben ser iguales, porque ambas funciones calculan el valor de las ventas correspondientes a la ciudad indicada.




     Arreglos nuevos de ciudades:


        En la funcion totalCiudadCadena use map para guardar el nuevo arreglo con la ciudad y el valor total de ventas de la ciudad, use filter para seleccionar la
        ciudad que se ingrese y use reduce para acomular los valores de las ventas.

        La función totalCiudadUnaPasada utiliza un solo ciclo, un recorrido del arreglo.

        Aunque totalCiudadCadena recorre los datos cuatro veces, cada recorrido depende de la cantidad de ventas. Si hay n ventas, realiza aproximadamente cuatro veces esa cantidad de trabajo.


    Conclusión

        La cantidad de datos influye tanto en el tiempo como en la memoria que necesita el reporte. La versión encadenada permite expresar las operaciones de forma clara, pero crea arreglos intermedios. La versión de una pasada obtiene el mismo resultado con menos recorridos y sin esos arreglos adicionales.

        Por esta razón, elegiré la versión de una pasada para el motor, buscando que el reporte utilice mejor los recursos cuando aumente la cantidad de ventas.


    // 27 / 11 / 2026

    Desarrollo Rendimiento.md, donde evaluo el tiempo que tarda en ejecutarse cada funcion con 10.000 ventas.

            pd: la organizacion de las tablas la hice con IA para mayor agilidad, pero los resultados se calculan en medir y todo concuerdan con lo escrito en la tabla.. 


    -- Dia 3 Semana 1


    ----- Método de 6 pasos ------

    Voy a aplicar el metodo de 6 pasos a la funcion ClientesRecurrentesSet - Evitar repetir clientes

     ***Entender: En esta funcion se busca determinar los clientes que estan una sola vez en la lista de ventas, y al final mostrarlos como salida. La idea es hacerlo como anotandolo en una libreta y marcando los que vaya encontrando para no seguir buscando mas ese cliente. 
            
     ***Casos borde: Que un cliente este mas de una vez con diferentes ventas y una de las ventas se pierda.

     ***Fuerza bruta: Tal vez lo mas directo que sea utilizar el clientesRecurrentes que se implemento en la sesion anterior, ya que este usa el recurrentes.includes() que compara directamente si un cliente esta incluido en el arreglo de ventas.

     ***Optimizar: Lo que se busca eliminar es que la funcion compare 1 cliente con los demas, porque si la cantidad de clientes es demasiado alta, el proceso tendra que hacer miles de comparaciones, por lo contario, si un cliente ya existe sacarlo 

     ***Implementar: lo hare en pseudocodigo:

            Definir resultado como Cadena
            Definir clienteA  como Cadena
            Definir ClientesExistentes como arreglo

            funcion BuscarCliente (ventas, cliente):

                para (v de ventas)
                si (v.cliente == clienteA) entonces

                resultado = v.cliente
                ventas(v.cliente).Eliminar
                ClientesExistentes = v.cliente

                Retronar resultado

                Escribir "El cliente ",resultado, " se agrego a los existentes"

                Nota: En clienteA se ingresa por consola un cliente una unica vez por lo que si ya encuentra uno, lo agrega a los existentes y no vuelve a ingresar ese cliente mas, por lo que si hay repetidos, estos quedaran en el arreglo original y al final se eliminaran.

     ***Pruebas: 


     Comparación de clientes recurrentes.

        Se verificó que las tres versiones original, optimizada con Set  y optimizada con Map identificaran los mismos clientes recurrentes utilizando los datos del Día 1 y 5.000 ventas generadas.


    Para realizar la comparación, los resultados se ordenaron antes de compararlos, ya que el orden de los clientes puede variar entre las implementaciones.


                        | Conjunto de datos      | ¿Los resultados coinciden?    |
                        | Datos del Día 1        |      [Sí / No]                |
                        | 5.000 ventas generadas |      [Sí / No]                |


         La versión con Set identifica los clientes que aparecen más de una vez. La versión con Map cuenta las compras de cada cliente y luego selecciona aquellos cuyo conteo es mayor que uno.

    Medición del rendimiento.

        Se midió el tiempo de ejecución de las tres versiones con 1.000, 10.000 y 100.000 ventas y estos fueron los resultados:


                        | Cantidad de ventas | Versión original (ms) | Versión con Set (ms) | Versión con Map (ms) |
                        | 1.000              |     2.652 ms          |   0.186 ms           |    0.33a ms          |
                        | 10.000             |    359.069 ms         |   1.289 ms           |    1.307 ms          |
                        | 100.000            |  [omitida o tiempo]   |  13.533 ms           |    15.432 ms         |



    Intercambio entre tiempo y memoria.

        La versión original compara las ventas mediante ciclos anidados. Esto puede provocar que el tiempo de ejecución aumente considerablemente cuando crece la cantidad de registros. 

        La versión optimizada con Set recorre las ventas y utiliza conjuntos para registrar los clientes vistos y los recurrentes. Esto permite evitar comparaciones repetidas y mejora el tiempo de ejecución esperado.

        La versión con Map también recorre las ventas, pero mantiene un conteo de compras por cliente. Además de identificar clientes recurrentes, permite conocer cuántas compras realizó cada uno. 

        En conclusión, las versiones con Set y Map utilizan más memoria que la versión original, pero pueden reducir significativamente el tiempo de ejecución. Set resulta apropiado cuando solo se necesita identificar clientes recurrentes, mientras que Map es útil cuando también se necesita contar sus compras.



                  ---  Reto 2 .



       Complejidad de las funciones optimizadas

| Función                           | Complejidad temporal | Complejidad espacial | Justificación |

| `ComboRegaloMap(catalogo, valor)` | O(n) promedio | O(n) | Recorre el catálogo una vez. Usa un `Map` para consultar si ya existe el precio complementario y guardar los precios revisados. |
| `productoEstrellaPorCiudad(ventas)` | O(n) promedio | O(n) | Cuenta las apariciones de cada producto por ciudad usando mapas y luego determina el producto más frecuente de cada ciudad. |
| `primerClienteUnico(ventas)` | O(n) promedio | O(n) | Realiza dos recorridos: el primero cuenta las apariciones de cada cliente y el segundo encuentra al primero que aparece una sola vez. |

En estas funciones, n representa la cantidad de elementos de entrada. Las operaciones de consulta y actualización de Map se consideran O(1) en promedio.

 Traza de ComboRegaloMap para un valor de 87.000

La función recorre el catálogo y calcula el complemento que necesita para alcanzar el valor buscado.

| Paso | Producto actual | Precio | Complemento | Resultado |

| 1 | Origen Nariño 250 g | 26.000 | 61.000 | No encuentra el complemento; guarda el producto. |
| 2 | Origen Huila 500 g | 42.000 | 45.000 | No encuentra el complemento; guarda el producto. |
| 3 | Origen Sierra 500 g | 45.000 | 42.000 | Encuentra el precio complementario del producto Huila y devuelve el par. |

La combinación encontrada es Origen Huila 500 g ($42.000) y Origen Sierra 500 g ($45.000), que suman $87.000. La función termina al encontrar el primer par válido.


********
  Pd: Todos los ejercicios realizados el dia de hoy los hice con apoyo de IA ya que esto permite avanzar mas rapido, primero trataba de comprender lo que 
        pedia el ejercicio y si no me quedaba claro le pedia a la IA que me explicara, luego me daba el codigo y lo implementaba.



  //  30 / 11 / 2026


   Reto 3 - Dia 3 - Semana 1

   Funcionamiento del deslizamiento ventana en los 3 primeros movimientos:


                Arreglo ventasDiarias = [ 320, 410, 280, 390, 510, 620, 700,
        300, 290, 450, 480, 530, 610, 680, .....]



        Dia 1 al 7:

        [320, 410, 280, 390, 510, 620, 700]
      Total = 3230


        Dia 2 al 8:

               [410, 280, 390, 510, 620, 700, 300]
        Total = 3230 - 320 + 300 = 3210

        Dia 3 al 9

                  [280, 390, 510, 620, 700, 300, 290]
        Total = 3210 - 410 + 290 = 3090



    Tablas de traza con diferentes presupuestos:

 ----- Precios del catálogo ordenados de menor a mayor

| Índice | Producto                    | Precio |

| 0      | Filtros de papel x100       | $18.000 |
| 1      | Origen Nariño 250 g         | $26.000 |
| 2      | Taza de cerámica            | $35.000 |
| 3      | Origen Huila 500 g          | $42.000 |
| 4      | Origen Sierra 500 g         | $45.000 |
| 5      | Origen Huila 1 kg           | $79.000 |
| 6      | Prensa francesa             | $95.000 |
| 7      | Molino manual               | $120.000 |


----- Traza de los punteros para un presupuesto de $100.000

| Paso | Puntero izquierdo | Puntero derecho | Suma | Acción |

| 1    | Filtros de papel x100 ($18.000) | Molino manual ($120.000) | $138.000 | Excede el presupuesto; mover el puntero derecho. |
| 2    | Filtros de papel x100 ($18.000) | Prensa francesa ($95.000) | $113.000 | Excede el presupuesto; mover el puntero derecho. |
| 3    | Filtros de papel x100 ($18.000) | Origen Huila 1 kg ($79.000) | $97.000 | Cabe en el presupuesto; guardar como mejor par y mover el puntero izquierdo. |
| 4 | Origen Nariño 250 g ($26.000) | Origen Huila 1 kg ($79.000) | $105.000 | Excede el presupuesto; mover el puntero derecho. |
| 5 | Origen Nariño 250 g ($26.000) | Origen Sierra 500 g ($45.000) | $71.000 | Cabe, pero no mejora el mejor total; mover el puntero izquierdo. |
| 6 | Taza de cerámica ($35.000) | Origen Sierra 500 g ($45.000) | $80.000 | Cabe, pero no mejora el mejor total; mover el puntero izquierdo. |
| 7 | Origen Huila 500 g ($42.000) | Origen Sierra 500 g ($45.000) | $87.000 | Cabe, pero no mejora el mejor total; mover el puntero izquierdo. |

 Resultado: Filtros de papel x100 ($18.000) + Origen Huila 1 kg ($79.000) = 97.000. 

 Es la suma más alta encontrada que no supera el presupuesto de $100.000.

 Resultados de las pruebas

| Presupuesto | Par encontrado | Suma | Resultado |

| $100.000 | Filtros de papel x100 + Origen Huila 1 kg | $97.000 | Par válido más cercano al presupuesto. |
| $140.000 | Origen Sierra 500 g + Prensa francesa | $140.000 | Coincide exactamente con el presupuesto. |
| $40.000 | No se encontró un par | — | null; los dos productos más baratos suman $44.000. |

 Complejidad

| Parte | Complejidad temporal | Complejidad espacial | Justificación |
|---|---|---|---|
| Ordenar los precios | O(n log n) | O(n) | Se ordena una copia del catálogo. |
| Recorrido con dos punteros | O(n) | O(1) adicional | En cada iteración se mueve uno de los punteros. |
| Función completa parMasCercano | O(n log n) | O(n) | El costo dominante es ordenar la copia del catálogo. |

n representa la cantidad de productos del catálogo.



Ciere version 1.0.

Se integró el reporte de consola con indicadores generales, ventas por ciudad, top de productos, clientes recurrentes, producto estrella por ciudad, combo de regalo, cliente único para cupón y mejor semana (sobre el arreglo diario de ejemplo). *src/reporte.js* acepta una cantidad opcional de ventas: sin argumento usa los datos del Día 1; con un entero positivo genera un lote sintético.

Se documentaron las complejidades temporales y espaciales de las funciones y se registró el tiempo total observado del reporte con 10.000 y 100.000 ventas. También se actualizó el README con instrucciones de ejecución, preguntas respondidas y estructura del proyecto.

Se usó Set para detectar recurrencia, Map para conteos y búsqueda de complementos, ventana deslizante para la mejor semana, ordenamiento más dos punteros para el par cercano al presupuesto y acumulación en una pasada para ventas por ciudad. Las verificaciones del proyecto terminaron sin errores; la fuerza bruta y la versión optimizada de mejor semana coincidieron en el resultado esperado.





