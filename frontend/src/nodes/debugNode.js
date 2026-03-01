import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const DebugNode = ({ id }) => {
    const handles = [
        { id: `${id}-input`, type: 'target', position: Position.Left },
    ];

    return (
        <ParentNode title="Debug" handles={handles}>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Logs data.
            </div>
        </ParentNode>
    );
};
