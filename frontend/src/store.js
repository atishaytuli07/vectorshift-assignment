import { create } from "zustand";
import { addEdge, applyNodeChanges, applyEdgeChanges, MarkerType } from 'reactflow';

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},
  isLocked: false,
  history: [],
  currentIndex: -1,
  
  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },
  
  addToHistory: () => {
    const { nodes, edges, history, currentIndex } = get();
    const newHistory = history.slice(0, currentIndex + 1);
    newHistory.push({ 
      nodes: JSON.parse(JSON.stringify(nodes)), 
      edges: JSON.parse(JSON.stringify(edges)) 
    });
    
    // Keep only last 20 states
    if (newHistory.length > 20) {
      newHistory.shift();
      set({ history: newHistory, currentIndex: newHistory.length - 1 });
    } else {
      set({ history: newHistory, currentIndex: newHistory.length - 1 });
    }
  },
  
  undo: () => {
    const { history, currentIndex } = get();
    if (currentIndex > 0) {
      const prevState = history[currentIndex - 1];
      set({ 
        nodes: JSON.parse(JSON.stringify(prevState.nodes)),
        edges: JSON.parse(JSON.stringify(prevState.edges)),
        currentIndex: currentIndex - 1
      });
    }
  },
  
  redo: () => {
    const { history, currentIndex } = get();
    if (currentIndex < history.length - 1) {
      const nextState = history[currentIndex + 1];
      set({ 
        nodes: JSON.parse(JSON.stringify(nextState.nodes)),
        edges: JSON.parse(JSON.stringify(nextState.edges)),
        currentIndex: currentIndex + 1
      });
    }
  },
  
  addNode: (node) => {
    set({ nodes: [...get().nodes, node] });
    setTimeout(() => get().addToHistory(), 0);
  },
  
  onNodesChange: (changes) => {
    const { isLocked } = get();
    
    if (isLocked) {
      const allowedChanges = changes.filter(c => c.type === 'select');
      if (allowedChanges.length > 0) {
        set({ nodes: applyNodeChanges(allowedChanges, get().nodes) });
      }
      return;
    }
    
    set({ nodes: applyNodeChanges(changes, get().nodes) });
    
    const shouldSaveHistory = changes.some(c => 
      c.type === 'remove' || (c.type === 'position' && c.dragging === false)
    );
    
    if (shouldSaveHistory) {
      setTimeout(() => get().addToHistory(), 0);
    }
  },
  
  onEdgesChange: (changes) => {
    if (get().isLocked) return;
    
    set({ edges: applyEdgeChanges(changes, get().edges) });
    
    if (changes.some(c => c.type === 'remove')) {
      setTimeout(() => get().addToHistory(), 0);
    }
  },
  
  onConnect: (connection) => {
    if (get().isLocked) return;
    
    const { edges } = get();
    
    // Check for duplicate
    const exists = edges.some(e => 
      e.source === connection.source && 
      e.target === connection.target &&
      e.sourceHandle === connection.sourceHandle &&
      e.targetHandle === connection.targetHandle
    );
    
    if (exists) return;
    
    // Check for self-connection (invalid)
    const isInvalid = connection.source === connection.target;
    
    const newEdge = {
      ...connection,
      type: 'smoothstep',
      animated: !isInvalid,
      style: isInvalid ? { stroke: '#ef4444', strokeWidth: 2 } : undefined,
      markerEnd: { 
        type: MarkerType.Arrow,
        color: isInvalid ? '#ef4444' : undefined
      }
    };
    
    set({ edges: addEdge(newEdge, get().edges) });
    setTimeout(() => get().addToHistory(), 0);
  },
  
  toggleLock: () => {
    set({ isLocked: !get().isLocked });
  },
  
  clearAll: () => {
    set({ nodes: [], edges: [], nodeIDs: {} });
    setTimeout(() => get().addToHistory(), 0);
  },
  
  autoLayout: () => {
    const { nodes } = get();
    if (nodes.length === 0) return;
    
    const cols = Math.ceil(Math.sqrt(nodes.length));
    const spacing = 250;
    
    const newNodes = nodes.map((node, i) => ({
      ...node,
      position: {
        x: (i % cols) * spacing + 50,
        y: Math.floor(i / cols) * spacing + 50
      }
    }));
    
    set({ nodes: newNodes });
    setTimeout(() => get().addToHistory(), 0);
  },
  
  selectAll: () => {
    const { nodes } = get();
    const newNodes = nodes.map(node => ({ ...node, selected: true }));
    set({ nodes: newNodes });
  },
  
  duplicateSelected: () => {
    const { nodes, edges } = get();
    const selectedNodes = nodes.filter(n => n.selected);
    
    if (selectedNodes.length === 0) return;
    
    const timestamp = Date.now();
    
    // Create ID mapping for duplicated nodes
    const idMap = {};
    const newNodes = selectedNodes.map((node, index) => {
      const oldId = node.id;
      const newId = `${node.type}-${timestamp}-${index}-${Math.random().toString(36).substring(2, 7)}`;
      idMap[oldId] = newId;
      
      return {
        ...node,
        id: newId,
        position: {
          x: node.position.x + 50,
          y: node.position.y + 50
        },
        selected: false
      };
    });
    
    // Duplicate edges between selected nodes
    const selectedNodeIds = new Set(selectedNodes.map(n => n.id));
    const newEdges = edges
      .filter(e => selectedNodeIds.has(e.source) && selectedNodeIds.has(e.target))
      .map((edge, index) => {
        const newSourceId = idMap[edge.source];
        const newTargetId = idMap[edge.target];
        
        // Replace node ID in handle IDs
        const newSourceHandle = edge.sourceHandle ? edge.sourceHandle.replace(edge.source, newSourceId) : undefined;
        const newTargetHandle = edge.targetHandle ? edge.targetHandle.replace(edge.target, newTargetId) : undefined;
        
        return {
          ...edge,
          id: `e-${timestamp}-${index}-${Math.random().toString(36).substring(2, 7)}`,
          source: newSourceId,
          target: newTargetId,
          sourceHandle: newSourceHandle,
          targetHandle: newTargetHandle
        };
      });
    
    set({ 
      nodes: [...nodes.map(n => ({ ...n, selected: false })), ...newNodes.map(n => ({ ...n, selected: true }))],
      edges: [...edges, ...newEdges]
    });
    setTimeout(() => get().addToHistory(), 0);
  },
  
  exportPipeline: () => {
    const { nodes, edges } = get();
    const data = {
      nodes: nodes.map(({ selected, ...node }) => node),
      edges: edges.map(({ selected, ...edge }) => edge),
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pipeline-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  },
  
  importPipeline: (data) => {
    try {
      const parsed = JSON.parse(data);
      const { nodes, edges } = parsed;
      
      if (!Array.isArray(nodes) || !Array.isArray(edges)) {
        throw new Error('Invalid pipeline format');
      }
      
      // Rebuild nodeIDs from imported nodes
      const nodeIDs = {};
      nodes.forEach(node => {
        const match = node.id.match(/^(.+)-(\d+)/);
        if (match) {
          const [, type, num] = match;
          nodeIDs[type] = Math.max(nodeIDs[type] || 0, parseInt(num));
        }
      });
      
      set({ nodes, edges, nodeIDs });
      setTimeout(() => get().addToHistory(), 0);
      return true;
    } catch (error) {
      console.error('Import failed:', error);
      return false;
    }
  },
}));
