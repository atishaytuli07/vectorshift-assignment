# VectorShift Frontend Technical Assessment - Project Overview

## 1. What is this project about?
This project is a **visual pipeline editor**, similar to a drag-and-drop flowchart builder. It allows users to connect various "nodes" together on a canvas (like Input, LLM, Text, and Output nodes) and then analyze the resulting pipeline constraint. 
The application stack consists of:
- **Frontend**: React and React Flow (for node-based UI).
- **Backend**: Python and FastAPI.

## 2. What we have to do
The technical assessment is divided into four main parts:

### Part 1: Node Abstraction
- **Current State**: Provided are 4 basic node types (Input, Output, LLM, Text) which share significant duplicated code.
- **Task**: Refactor these nodes by creating a flexible base/parent node abstraction to eliminate duplicate code. Then, create 5 new custom nodes using this new abstraction to prove its efficiency.

### Part 2: Styling
- **Current State**: The app is currently unstyled and plain.
- **Task**: Overhaul the application UI to be visually appealing, modern, and unified. You are free to use any styling solution (TailwindCSS, Material UI, styled-components, or plain CSS).

### Part 3: Text Node Logic
- **Task**: Improve the `Text` node with two dynamic features:
  1. The node should automatically resize (width/height) as the user types more text.
  2. Implement variable parsing: When a user types a variable pattern like `{{ variableName }}`, the node should automatically generate a new input Handle (connection point) for that variable on the left side of the node.

### Part 4: Backend Integration
- **Frontend Task**: Update `submit.js` to collect all nodes and edges from the React Flow canvas and send them to the backend endpoint `/pipelines/parse` when the Submit button is clicked. Show an alert with the parsed results (Nodes, Edges, and if it's a DAG).
- **Backend Task**: Update the FastAPI endpoint (`/pipelines/parse` in `main.py`) to receive the pipeline data, calculate the number of nodes and edges, and determine if the graph is a Directed Acyclic Graph (DAG) (i.e., no circular dependencies). Return `{num_nodes: int, num_edges: int, is_dag: bool}`.

## 3. What we have in code
The provided starter code gives a minimal setup for both ends:

### Frontend (`/frontend/src/`)
- **React Flow Setup**: The application initializes a React Flow canvas in `ui.js`, managing nodes and edges. State management is handled in `store.js` using Zustand.
- **Starter Nodes (`/nodes/`)**: Contains the 4 basic nodes (`inputNode.js`, `llmNode.js`, `outputNode.js`, `textNode.js`). They all use React Flow's `<Handle />` component for input/output ports but currently replicate structure (like generic width/height divs and generic border styles).
- **Other Components**: `toolbar.js` provides dragging capabilities via `draggableNode.js`. `submit.js` currently contains a placeholder submit button.

### Backend (`/backend/`)
- **FastAPI Server**: Contains a `main.py` file with a basic FastAPI setup.
- **Endpoints**: 
  - A health check root endpoint (`/`).
  - A stubbed `GET` endpoint `/pipelines/parse` which just returns `{'status': 'parsed'}`. This needs to be expanded to accept pipeline data structure (likely transitioning to `POST`) and calculate graph metrics.
