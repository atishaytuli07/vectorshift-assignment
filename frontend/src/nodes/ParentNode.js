import { Handle } from 'reactflow';

export const ParentNode = ({ title, children, handles = [], width = 200 }) => {
    return (
        <div
            className="bg-white dark:bg-gray-800 border-2 border-vs-purple dark:border-purple-400 rounded-lg shadow-sm transition-colors"
            style={{ width }}
        >
            <div className="bg-vs-purple dark:bg-purple-500 px-3 py-2 rounded-t-lg font-semibold text-sm text-vs-dark dark:text-gray-900">
                {title}
            </div>

            <div className="p-3 flex flex-col gap-3">
                {children}
            </div>

            {handles.map((h) => (
                <Handle 
                    key={h.id} 
                    id={h.id} 
                    type={h.type} 
                    position={h.position}
                    className="!w-3 !h-3 !bg-vs-green dark:!bg-emerald-400 !border-2 !border-zinc-400 dark:!border-emerald-600 !shadow-sm transition-colors"
                    style={h.style} 
                />
            ))}
        </div>
    );
};
