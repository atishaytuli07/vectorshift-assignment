import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const TransformNode = ({ id }) => {
    const handles = [
        { id: `${id}-input`, type: 'target', position: Position.Left },
        { id: `${id}-output`, type: 'source', position: Position.Right },
    ];

    return (
        <ParentNode title="Transform" handles={handles}>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Modifies data.
            </div>
        </ParentNode>
    );
};
