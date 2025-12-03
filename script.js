// Contenido de cada página
const pages = {
  intro: `
       <article id="post1" class="post">
            <h2>Post #1: Introducción a los Grafos</h2>
            <p>Un <strong>grafo</strong> es una estructura de datos formada por nodos (o vértices) y conexiones entre
                ellos, llamadas aristas.</p>

            <h3>Componentes de un Grafo</h3>
            <ul>
                <li><strong>Vértices o nodos (V):</strong> entidades principales.</li>
                <li><strong>Aristas o ejes (E):</strong> conexiones entre nodos.</li>
            </ul>

            <h3>Tipos de Grafos</h3>
            <ul>
                <li><strong>No Dirigido:</strong> conexiones en ambos sentidos.</li>
                <li><strong>Dirigido:</strong> conexiones con dirección.</li>
                <li><strong>Ponderado:</strong> aristas con peso.</li>
            </ul>

            <h3>Ejemplo visual</h3>
            <img src="https://quickchart.io/graphviz?graph=graph%20G%20%7B%201--2;%201--3;%202--4;%203--5;%204--5;%20%7D"
                alt="Grafo no dirigido" />
            <h3>Tipos de Grafos</h3>
            <ul>
                <li><strong>No Dirigido:</strong> conexiones en ambos sentidos.</li>
                <li><strong>Dirigido:</strong> conexiones con dirección.</li>
                <li><strong>Ponderado:</strong> aristas con peso.</li>
            </ul>

            <h3>Ejemplo visual</h3>
            <img src="https://quickchart.io/graphviz?graph=graph%20G%20%7B%201--2;%201--3;%202--4;%203--5;%204--5;%20%7D"
                alt="Grafo no dirigido" />
            <h3>Tipos de Grafos</h3>
            <ul>
                <li><strong>No Dirigido:</strong> conexiones en ambos sentidos.</li>
                <li><strong>Dirigido:</strong> conexiones con dirección.</li>
                <li><strong>Ponderado:</strong> aristas con peso.</li>
            </ul>

            <h3>Ejemplo visual</h3>
            <img src="https://quickchart.io/graphviz?graph=graph%20G%20%7B%201--2;%201--3;%202--4;%203--5;%204--5;%20%7D"
                alt="Grafo no dirigido" />
        </article>

    `,
  representacion: `
       <article id="post2" class="post">
            <h2>Post #2: Representación de Grafos</h2>
            <p>Existen dos formas comunes de representar un grafo dentro de una computadora:</p>

            <h3>1. Lista de Adyacencia</h3>
            <pre>
A: B, C
B: A, D
C: A, E
D: B, E
E: C, D
            </pre>

            <h3>2. Matriz de Adyacencia</h3>
            <pre>
    A B C D E
A | 0 1 1 0 0
B | 1 0 0 1 0
C | 1 0 0 0 1
D | 0 1 0 0 1
E | 0 0 1 1 0
            </pre>
        </article>

    `,
  algoritmos: `
         <article id="post3" class="post">
            <h2>Post #3: Algoritmos Fundamentales de Recorrido</h2>

            <h3>BFS (Breadth-First Search)</h3>
            <p>Explora un grafo por niveles, utilizando una cola.</p>
            <pre>
BFS(G, inicio):
  marcar inicio como visitado
  encolar(inicio)
  mientras cola no vacía:
    nodo = desencolar()
    para cada vecino de nodo:
      si no visitado:
        marcar visitado
        encolar(vecino)
            </pre>

            <h3>DFS (Depth-First Search)</h3>
            <p>Explora un grafo siguiendo un camino lo más profundo posible, usando una pila o recursión.</p>
            <pre>
DFS(nodo):
  marcar nodo como visitado
  para cada vecino de nodo:
    si no visitado:
      DFS(vecino)
            </pre>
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
