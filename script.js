// Contenido de cada página
const pages = {
  intro: `
    <article id="post1" class="post">
      <h2>Introducción a los Grafos</h2>
      <p>
        Un <strong>grafo</strong> es una estructura matemática y computacional formada por nodos 
        (también llamados vértices) y conexiones entre ellos conocidas como aristas. 
        Los grafos permiten modelar todo tipo de relaciones: redes sociales, mapas, 
        rutas de transporte, conexiones eléctricas, vínculos entre páginas web y más.
      </p>

      <h3>¿Por qué son importantes los grafos?</h3>
      <p>
        Los grafos son esenciales porque permiten representar problemas reales como estructuras 
        conectadas. Gracias a esto existen algoritmos eficientes para búsqueda de rutas, 
        detección de ciclos, optimización de caminos, análisis de redes y más.
      </p>

      <h3>Componentes de un Grafo</h3>

    <p>
    Un grafo está compuesto por elementos fundamentales que permiten representar relaciones 
    entre objetos o entidades. Estos componentes son esenciales para comprender cómo funciona 
    esta estructura de datos y cómo se aplican sus algoritmos.
    </p>

    <ul>
    <li>
        <strong>Vértices o nodos (V):</strong> cada entidad o punto.
        <br />
        <small>
        Los vértices representan objetos dentro del sistema. Pueden ser personas en redes
        sociales, ciudades en mapas, servidores en una red o estados dentro de un proceso.
        Cada grafo contiene un conjunto de nodos que pueden variar desde unos pocos hasta 
        millones, según el problema a modelar.
        </small>
    </li>

    <li>
        <strong>Aristas o ejes (E):</strong> líneas o enlaces que conectan vértices. 
        Pueden ser dirigidas o no dirigidas.
        <br />
        <small>
        Las aristas representan relaciones entre los nodos. Estas conexiones pueden ser 
        bidireccionales (como en una amistad donde A se relaciona con B y viceversa) o 
        unidireccionales (como un enlace web que va de una página a otra). Las aristas 
        permiten recorrer el grafo, establecer rutas y determinar cómo fluye la información.
        </small>
    </li>

    <li>
        <strong>Peso (w):</strong> valor asociado a una arista. Puede representar distancia, 
        tiempo, costo o cualquier medida.
        <br />
        <small>
        Los grafos ponderados asignan un valor numérico a cada conexión, lo cual permite 
        resolver problemas de optimización. Por ejemplo, en un mapa, el peso puede ser la 
        distancia entre ciudades, mientras que en redes de comunicación puede representar 
        la latencia o capacidad de transmisión.
        </small>
    </li>
    </ul>

    <h3>Clasificación de Grafos</h3>

    <p>
    Los grafos pueden clasificarse según diferentes criterios que afectan su comportamiento, 
    sus algoritmos asociados y su forma de modelar problemas reales.
    </p>

    <h4>Según dirección</h4>
    <ul>
    <li>
        <strong>No dirigido:</strong> A está conectado con B en ambos sentidos.
        <br />
        <small>
        En este tipo de grafo, la relación es bidireccional. Si dos nodos están conectados, 
        se puede ir de uno al otro sin restricciones de sentido. Es común en relaciones 
        simétricas, como carreteras de doble vía o amistades mutuas.
        </small>
    </li>

    <li>
        <strong>Dirigido (dígrafo):</strong> A → B, hay sentido de recorrido.
        <br />
        <small>
        Aquí cada arista tiene una dirección específica. Esto significa que la conexión 
        solo permite el recorrido en un sentido determinado. Son ideales para representar 
        procesos, dependencias, enlaces web o flujos de información.
        </small>
    </li>
    </ul>

    <h4>Según pesos</h4>
    <ul>
    <li>
        <strong>No ponderado:</strong> todas las aristas valen lo mismo.
        <br />
        <small>
        Los grafos no ponderados simplifican el análisis ya que cada conexión se considera 
        equivalente. En este caso, algoritmos como BFS permiten encontrar rutas más cortas 
        basándose solo en la cantidad de saltos.
        </small>
    </li>

    <li>
        <strong>Ponderado:</strong> cada arista tiene un valor numérico.
        <br />
        <small>
        Los grafos ponderados permiten modelar problemas donde el costo o la distancia es 
        importante. Son fundamentales para algoritmos como Dijkstra o Prim, utilizados en 
        aplicaciones reales como navegación GPS o redes logísticas.
        </small>
    </li>
    </ul>

    <h4>Según características estructurales</h4>
    <ul>
    <li>
        <strong>Cíclico:</strong> contiene ciclos.
        <br />
        <small>
        Un ciclo ocurre cuando se puede iniciar en un nodo, recorrer el grafo y volver 
        al nodo de origen sin repetir aristas. Los ciclos pueden indicar redundancia,
        bucles o caminos alternativos dentro de una red.
        </small>
    </li>

    <li>
        <strong>Acíclico:</strong> no contiene ciclos.
        <br />
        <small>
        Los grafos acíclicos son especialmente importantes cuando la secuencia importa. 
        En particular, los DAGs (grafos dirigidos acíclicos) se utilizan en sistemas de 
        versiones como Git, programación de tareas y modelos probabilísticos.
        </small>
    </li>

    <li>
        <strong>Conexo:</strong> todos los nodos están comunicados.
        <br />
        <small>
        Un grafo conexo garantiza que cualquier nodo puede alcanzar a cualquier otro. 
        Esto es esencial en redes donde la comunicación entre todos los puntos debe 
        estar asegurada.
        </small>
    </li>

    <li>
        <strong>Disconexo:</strong> hay nodos que no tienen conexión con otros.
        <br />
        <small>
        En un grafo disconexo, existen componentes separados que no tienen vínculo 
        entre sí. Este tipo de estructura aparece en redes fragmentadas, bases de 
        datos clasificadas o mapas con zonas aisladas.
        </small>
    </li>
    </ul>


      <h3>Ejemplo visual de grafo no dirigido</h3>
      <div class="graph-image">
        <img 
            src="https://quickchart.io/graphviz?graph=graph%20G%20%7B%201--2;%201--3;%202--4;%203--5;%204--5;%20%7D"
            alt="Grafo no dirigido"
        />
      </div>

      <h3>Aplicaciones reales de los grafos</h3>
      <ul>
        <li><strong>Google Maps:</strong> usa grafos para calcular rutas óptimas.</li>
        <li><strong>Redes sociales:</strong> grafos de amistad/conexiones.</li>
        <li><strong>Internet:</strong> conexiones entre páginas web.</li>
        <li><strong>IA y Machine Learning:</strong> Graph Neural Networks.</li>
        <li><strong>Biología:</strong> redes neuronales, rutas metabólicas.</li>
      </ul>
    </article>
  `,

  representacion: `
    <article id="post2" class="post">
      <h2>Representación de Grafos</h2>
      <p>
        Representar un grafo correctamente es fundamental para aplicar eficientemente 
        algoritmos como BFS, DFS, Dijkstra, Prim, Kruskal, entre otros. Las dos 
        representaciones más comunes son:
      </p>

      <h3>1. Lista de Adyacencia</h3>
      <p>
        Una <strong>lista de adyacencia</strong> almacena para cada nodo la lista de nodos 
        conectados a él. Es eficiente en memoria y muy útil para grafos grandes y dispersos.
      </p>

      <pre>
A: B, C
B: A, D
C: A, E
D: B, E
E: C, D
      </pre>

      <p><strong>Ventajas:</strong></p>
      <ul>
        <li>Muy eficiente en grafos con pocas conexiones.</li>
        <li>Menor uso de memoria.</li>
        <li>Fácil de recorrer con BFS o DFS.</li>
      </ul>

      <p><strong>Desventajas:</strong></p>
      <ul>
        <li>Consultar si dos nodos están conectados no es inmediato.</li>
      </ul>

      <h3>2. Matriz de Adyacencia</h3>
      <p>
        Una <strong>matriz de adyacencia</strong> utiliza una matriz NxN donde cada celda indica 
        si existe o no conexión entre dos nodos. Es útil cuando se requiere acceso rápido.
      </p>

      <pre>
    A B C D E
A | 0 1 1 0 0
B | 1 0 0 1 0
C | 1 0 0 0 1
D | 0 1 0 0 1
E | 0 0 1 1 0
      </pre>

      <p><strong>Ventajas:</strong></p>
      <ul>
        <li>Comprobar si existe una arista es O(1).</li>
        <li>Apta para grafos densos.</li>
      </ul>

      <p><strong>Desventajas:</strong></p>
      <ul>
        <li>Usa mucha memoria (N²).</li>
        <li>Menos práctica para iterar sobre vecinos.</li>
      </ul>

      <h3>3. Matriz de Pesos (para grafos ponderados)</h3>
      <p>
        Similar a la matriz de adyacencia, pero en lugar de 0/1 almacena el peso de la arista.
      </p>

      <pre>
    A B C
A | 0 3 7
B | 3 0 2
C | 7 2 0
      </pre>
    </article>
  `,

  algoritmos: `
    <article id="post3" class="post">
      <h2>Algoritmos Fundamentales de Recorrido</h2>

      <p>
        Los algoritmos de recorrido permiten explorar cada vértice y arista de un grafo. 
        Son la base para algoritmos más avanzados como búsqueda de caminos mínimos, detección 
        de ciclos, análisis de componentes conectados, árboles de expansión, entre otros.
      </p>

      <h3>BFS (Breadth-First Search)</h3>
      <p>
        BFS recorre el grafo <strong>por niveles</strong> usando una cola. Es ideal para encontrar 
        la ruta más corta en grafos no ponderados.
      </p>

      <pre>
BFS(G, inicio):
  marcar inicio como visitado
  cola.encolar(inicio)

  mientras cola no vacía:
    nodo = cola.desencolar()
    para cada vecino de nodo:
      si no visitado:
        marcar visitado
        cola.encolar(vecino)
      </pre>

      <p><strong>Aplicaciones:</strong></p>
      <ul>
        <li>Búsqueda de rutas más cortas.</li>
        <li>Detección de niveles en árboles.</li>
        <li>Algoritmos de redes sociales.</li>
      </ul>

      <h3>DFS (Depth-First Search)</h3>
      <p>
        DFS recorre tan profundo como sea posible antes de retroceder. Puede usarse con pila 
        o recursión.
      </p>

      <pre>
DFS(nodo):
  marcar nodo como visitado
  para cada vecino de nodo:
    si no visitado:
      DFS(vecino)
      </pre>

      <p><strong>Aplicaciones:</strong></p>
      <ul>
        <li>Detección de ciclos.</li>
        <li>Topological sort.</li>
        <li>Encontrar componentes conectados.</li>
      </ul>

      <h3>Comparación BFS vs DFS</h3>
      <ul>
        <li><strong>BFS:</strong> óptimo para rutas cortas.</li>
        <li><strong>DFS:</strong> óptimo para exploración profunda.</li>
        <li>BFS usa cola, DFS usa pila/recursión.</li>
      </ul>
    </article>
  `,
};

// Router para cargar contenido según el hash
function renderPage() {
  const hash = location.hash.replace('#', '') || 'intro';
  const content = document.getElementById('content');

  content.innerHTML = pages[hash] || '<h1>Página no encontrada</h1>';
}

// Escuchar cambios de ruta
window.addEventListener('hashchange', renderPage);

// Cargar la ruta inicial
window.addEventListener('load', renderPage);

// Toggle del menú responsive
const toggle = document.getElementById('navbar-toggle');
const links = document.querySelector('.navbar-links');
toggle.addEventListener('click', () => links.classList.toggle('show'));
