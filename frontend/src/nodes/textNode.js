import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null);

  // Auto-resize height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [text]);

  // Extract variables from {{ variable }} pattern
  const getVariables = () => {
    const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
    const found = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      if (!found.includes(match[1])) {
        found.push(match[1]);
      }
    }
    return found;
  };

  const variables = getVariables();

  // Dynamic width based on text length
  const nodeWidth = Math.max(200, Math.min(400, text.length * 8));

  const handles = [
    { id: `${id}-output`, type: 'source', position: Position.Right },
    ...variables.map((varName, index) => ({
      id: `${id}-${varName}`,
      type: 'target',
      position: Position.Left,
      style: { top: `${((index + 1) / (variables.length + 1)) * 100}%` }
    }))
  ];

  return (
    <ParentNode title="Text" handles={handles} width={nodeWidth}>
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md resize-none overflow-hidden bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-vs-purple dark:focus:border-purple-400 focus:ring-2 focus:ring-vs-purple focus:ring-opacity-20 font-mono"
      />
    </ParentNode>
  );
};
