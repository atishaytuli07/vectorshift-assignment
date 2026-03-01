import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const LLMNode = ({ id }) => {
  const handles = [
    { id: `${id}-system`, type: 'target', position: Position.Left, style: { top: '33%' } },
    { id: `${id}-prompt`, type: 'target', position: Position.Left, style: { top: '67%' } },
    { id: `${id}-response`, type: 'source', position: Position.Right },
  ];

  return (
    <ParentNode title="LLM" handles={handles}>
      <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
        This is a LLM.
      </div>
    </ParentNode>
  );
};
