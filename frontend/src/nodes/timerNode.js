import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const TimerNode = ({ id }) => {
    const handles = [
        { id: `${id}-input`, type: 'target', position: Position.Left },
        { id: `${id}-output`, type: 'source', position: Position.Right },
    ];

    return (
        <ParentNode title="Timer" handles={handles}>
            <div className="text-sm text-gray-600 font-medium">
                Delays execution.
            </div>
        </ParentNode>
    );
};
