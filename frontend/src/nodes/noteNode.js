import { useState } from 'react';
import { ParentNode } from './ParentNode';

export const NoteNode = ({ data }) => {
    const [text, setText] = useState(data?.note || '');

    return (
        <ParentNode title="Note" handles={[]}>
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 text-sm border border-gray-300 dark:border-gray-600 rounded-md resize-y bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-vs-purple dark:focus:border-purple-400 focus:ring-2 focus:ring-vs-purple focus:ring-opacity-20"
                placeholder="Add a note..."
            />
        </ParentNode>
    );
};
