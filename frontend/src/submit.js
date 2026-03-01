import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);

    const handleSubmit = async () => {
        try {
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            alert(`Number of Nodes: ${data.num_nodes}\nNumber of Edges: ${data.num_edges}\nIs DAG: ${data.is_dag ? 'Yes' : 'No'}`);
        } catch (error) {
            alert(`Error: ${error.message}`);
        }
    };

    return (
        <div className="p-3 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between bg-white dark:bg-gray-800 transition-colors">
            <div className="text-xs text-gray-500 dark:text-gray-400">
                {nodes.length} node{nodes.length !== 1 ? 's' : ''}, {edges.length} connection{edges.length !== 1 ? 's' : ''}
            </div>
            <button
                onClick={handleSubmit}
                className="px-5 py-2 bg-vs-purple hover:bg-purple-300 dark:hover:bg-purple-400 text-vs-dark font-medium text-sm rounded-md active:scale-95 transition-all border border-purple-400 dark:border-purple-500 hover:border-purple-500 dark:hover:border-purple-600"
            >
                Analyze Pipeline
            </button>
        </div>
    );
};
