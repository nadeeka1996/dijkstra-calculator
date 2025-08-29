
# Dijkstra Calculator - Local Run

A simple web application to calculate the shortest path between two nodes using **Dijkstra's algorithm**.

---

## Setup

1. **Clone or download the project** to your local machine:

```bash
git clone https://github.com/nadeeka1996/dijkstra-calculator.git
```

Or download as ZIP and extract it.

2. Navigate to the project folder:

```bash
cd dijkstra-calculator
```

---

## How to Run Locally

Some browsers block JavaScript `fetch()` calls for local files. To run this project properly, use a local server.

### Using Node.js `http-server`

1. Make sure Node.js is installed: [https://nodejs.org](https://nodejs.org)  

2. Install `http-server` globally:

```bash
npm install -g http-server
```

3. Start the server from the project root:

```bash
http-server -c-1
```

4. Open your browser and go to:

```
http://localhost:8080
```

---

## Usage

1. Open the app in the browser.  
2. Select `From Node` and `To Node`.  
3. The "Calculate" button will become enabled.  
4. Click "Calculate" to see the shortest path and distance.  
5. Click "Clear" to reset the form and illustration.

---
