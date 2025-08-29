const graph = {
  A: { B: 4, C: 2 },
  B: { C: 5, D: 10 },
  C: { E: 3 },
  D: { F: 11 },
  E: { D: 4 },
  F: {}
};


function dijkstra(graph, start, end) {
  const distances = {};
  const prev = {};
  const nodes = new Set(Object.keys(graph));

  // Initialize distances
  nodes.forEach(node => {
    distances[node] = Infinity;
    prev[node] = null;
  });
  distances[start] = 0;

  while (nodes.size) {
    // Get node with smallest distance
    const current = [...nodes].reduce((a, b) => 
      distances[a] < distances[b] ? a : b
    );

    nodes.delete(current);

    if (distances[current] === Infinity) break; // no path
    if (current === end) break; // reached destination

    const neighbors = graph[current];
    for (let neighbor in neighbors) {
      const alt = distances[current] + neighbors[neighbor];
      if (alt < distances[neighbor]) {
        distances[neighbor] = alt;
        prev[neighbor] = current;
      }
    }
  }

  // Reconstruct path
  const path = [];
  let u = end;
  while (u) {
    path.unshift(u);
    u = prev[u];
  }

  if (distances[end] === Infinity) return { path: [], distance: Infinity };
  return { path, distance: distances[end] };
}



// Utility to load components dynamically
async function loadComponent(containerId, filePath) {
  const response = await fetch(filePath);
  const html = await response.text();
  document.getElementById(containerId).innerHTML = html;
}

// Initialize App
async function initApp() {
  // Load reusable pieces
  await loadComponent("headerContainer", "components/header.html");
  await loadComponent("cardContainer", "components/card.html");
  await loadComponent("formContainer", "components/select-path-form.html");
  await loadComponent("rightContainer", "components/illustration.html");

  bindFormEvents();
}

// Attach events to form buttons
function bindFormEvents() {
  const fromNode = document.getElementById("fromNode");
  const toNode = document.getElementById("toNode");
  const calcBtn = document.getElementById("calcBtn");

  // Utility to check if both selects have a valid value
  function updateCalcButtonState() {
    if (fromNode.value !== "Select" && toNode.value !== "Select") {
      calcBtn.disabled = false;
    } else {
      calcBtn.disabled = true;
    }
  }

  // Listen for changes on both selects
  fromNode.addEventListener("change", updateCalcButtonState);
  toNode.addEventListener("change", updateCalcButtonState);

  // Calculate button click
  calcBtn.addEventListener("click", async () => {
    const fromNodeVal = fromNode.value;
    const toNodeVal = toNode.value;
  
    const result = dijkstra(graph, fromNodeVal, toNodeVal);
  
    await loadComponent("rightContainer", "components/result.html");
  
    if (result.distance === Infinity) {
      document.getElementById("resultBox").innerHTML = `No path found from ${fromNodeVal} to ${toNodeVal}.`;
    } else {
      document.getElementById("resultBox").innerHTML = `
        From Node = "${fromNodeVal}", To Node = "${toNodeVal}"<br>
        Path: ${result.path.join(" → ")}<br>
        Total Distance: ${result.distance}
      `;
    }
  });
  

  // Clear button click
  document.getElementById("clearBtn").addEventListener("click", async () => {
    await loadComponent("rightContainer", "components/illustration.html");

    // Reset selects and disable calculate
    fromNode.value = "Select";
    toNode.value = "Select";
    calcBtn.disabled = true;
  });
}


initApp();
