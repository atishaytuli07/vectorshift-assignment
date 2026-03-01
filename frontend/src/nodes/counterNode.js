import { Position } from 'reactflow';
import { ParentNode } from './ParentNode';

export const CounterNode = ({ id }) => {
    const handles = [
        { id: `${id}-output`, type: 'source', position: Position.Right },
    ];

    return (
        <ParentNode title="Counter" handles={handles}>
            <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                Counts events.
            </div>
        </ParentNode>
    );
};
