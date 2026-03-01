import { useState } from 'react';
import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';
import { CustomSelect } from '../components/CustomSelect';

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [type, setType] = useState(data?.inputType || 'Text');

  const handles = [{ id: `${id}-value`, type: 'source', position: Position.Right }];

  return (
    <ParentNode title="Input" handles={handles}>
      <label className="block">
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Name</span>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-vs-purple dark:focus:border-purple-400 focus:ring-2 focus:ring-vs-purple focus:ring-opacity-20 transition-colors"
        />
      </label>
      <label className="block">
        <span className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-1.5 block">Type</span>
        <CustomSelect
          value={type}
          onChange={setType}
          options={['Text', 'File']}
        />
      </label>
    </ParentNode>
  );
};
