import { useRef, useCallback } from 'react';
import ReactFlow, { Controls, Background, MiniMap, useReactFlow } from 'reactflow';
import { useStore } from './store';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { NoteNode } from './nodes/noteNode';
import { CounterNode } from './nodes/counterNode';
import { DebugNode } from './nodes/debugNode';
import { TransformNode } from './nodes/transformNode';
import { TimerNode } from './nodes/timerNode';
import 'reactflow/dist/style.css';

const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  note: NoteNode,
  counter: CounterNode,
  debug: DebugNode,
  transform: TransformNode,
  timer: TimerNode,
};

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const { project } = useReactFlow();
  
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const isLocked = useStore((state) => state.isLocked);
  const onNodesChange = useStore((state) => state.onNodesChange);
  const onEdgesChange = useStore((state) => state.onEdgesChange);
  const onConnect = useStore((state) => state.onConnect);
  const getNodeID = useStore((state) => state.getNodeID);
  const addNode = useStore((state) => state.addNode);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    
    if (isLocked) return;
    
    const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
    const data = event.dataTransfer.getData('application/reactflow');
    
    if (!data) return;
    
    const { nodeType } = JSON.parse(data);
    const position = project({
      x: event.clientX - reactFlowBounds.left,
      y: event.clientY - reactFlowBounds.top,
    });

    const nodeID = getNodeID(nodeType);
    const newNode = {
      id: nodeID,
      type: nodeType,
      position,
      data: {},
    };

    addNode(newNode);
  }, [project, getNodeID, addNode, isLocked]);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  return (
    <div ref={reactFlowWrapper} className="w-full h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        nodeTypes={nodeTypes}
        nodesDraggable={!isLocked}
        nodesConnectable={!isLocked}
        elementsSelectable={true}
        panOnDrag={!isLocked}
        panOnScroll={!isLocked}
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
};
