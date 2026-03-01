import { DraggableNode } from './draggableNode';
import { useStore } from './store';
import { useReactFlow } from 'reactflow';
import { useTheme } from './ThemeContext';

export const PipelineToolbar = () => {
    const isLocked = useStore((state) => state.isLocked);
    const currentIndex = useStore((state) => state.currentIndex);
    const history = useStore((state) => state.history);
    const toggleLock = useStore((state) => state.toggleLock);
    const clearAll = useStore((state) => state.clearAll);
    const autoLayout = useStore((state) => state.autoLayout);
    const undo = useStore((state) => state.undo);
    const redo = useStore((state) => state.redo);
    const selectAll = useStore((state) => state.selectAll);
    const duplicateSelected = useStore((state) => state.duplicateSelected);
    const exportPipeline = useStore((state) => state.exportPipeline);
    const importPipeline = useStore((state) => state.importPipeline);
    const { fitView } = useReactFlow();
    const { isDark, toggleTheme } = useTheme();

    const canUndo = currentIndex > 0;
    const canRedo = currentIndex < history.length - 1;

    const handleImport = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    const success = importPipeline(event.target.result);
                    if (success) {
                        alert('Pipeline imported successfully!');
                    } else {
                        alert('Failed to import pipeline. Invalid file format.');
                    }
                };
                reader.readAsText(file);
            }
        };
        input.click();
    };

    const handleInfo = () => {
        alert('Pipeline Builder\n\nFeatures:\n• Drag nodes to canvas\n• Connect nodes\n• Lock - Prevent changes\n• Auto Layout - Arrange in grid\n• Undo/Redo - Revert changes\n• Select All - Select all nodes\n• Duplicate - Clone selected nodes\n• Export/Import - Save/Load pipeline\n• Clear All - Remove everything\n\nInvalid connections (node to itself) show in RED');
    };

    return (
        <div className="p-3 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-colors">
            <div className="flex items-center justify-between gap-3">
                {/* Left side - Node buttons */}
                <div className="flex gap-2">
                    <DraggableNode type='customInput' label='Input' />
                    <DraggableNode type='llm' label='LLM' />
                    <DraggableNode type='customOutput' label='Output' />
                    <DraggableNode type='text' label='Text' />
                    <DraggableNode type='note' label='Note' />
                    <DraggableNode type='counter' label='Counter' />
                    <DraggableNode type='debug' label='Debug' />
                    <DraggableNode type='transform' label='Transform' />
                    <DraggableNode type='timer' label='Timer' />
                </div>

                {/* Right side - Control buttons */}
                <div className="flex items-center gap-2">
                    {/* Undo */}
                    <button
                        onClick={undo}
                        disabled={!canUndo}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border transition-colors ${
                            canUndo
                                ? 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 cursor-pointer'
                                : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-300 dark:text-gray-600 cursor-not-allowed'
                        }`}
                        title="Undo"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                        </svg>
                    </button>

                    {/* Redo */}
                    <button
                        onClick={redo}
                        disabled={!canRedo}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border transition-colors ${
                            canRedo
                                ? 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 cursor-pointer'
                                : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 text-gray-300 dark:text-gray-600 cursor-not-allowed'
                        }`}
                        title="Redo"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 10h-10a8 8 0 00-8 8v2m18-10l-6 6m6-6l-6-6" />
                        </svg>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

                    {/* Auto Layout */}
                    <button
                        onClick={() => {
                            autoLayout();
                            setTimeout(() => fitView({ padding: 0.2, duration: 300 }), 100);
                        }}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Auto layout"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
                        </svg>
                    </button>

                    {/* Lock/Unlock */}
                    <button
                        onClick={toggleLock}
                        className={`w-8 h-8 flex items-center justify-center rounded-full border transition-colors ${
                            isLocked 
                                ? 'border-vs-purple bg-vs-purple text-vs-dark' 
                                : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300'
                        }`}
                        title={isLocked ? 'Unlock canvas' : 'Lock canvas'}
                    >
                        {isLocked ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                            </svg>
                        ) : (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" />
                            </svg>
                        )}
                    </button>

                    {/* Divider */}
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

                    {/* Select All */}
                    <button
                        onClick={selectAll}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Select all nodes"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>

                    {/* Duplicate Selected */}
                    <button
                        onClick={duplicateSelected}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Duplicate selected nodes"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

                    {/* Export */}
                    <button
                        onClick={exportPipeline}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Export pipeline"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                        </svg>
                    </button>

                    {/* Import */}
                    <button
                        onClick={handleImport}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Import pipeline"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                        </svg>
                    </button>

                    {/* Clear All */}
                    <button
                        onClick={() => {
                            if (window.confirm('Clear all nodes and connections?')) {
                                clearAll();
                            }
                        }}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-red-50 dark:hover:bg-red-900 hover:border-red-300 dark:hover:border-red-700 transition-colors"
                        title="Clear all"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>

                    {/* Divider */}
                    <div className="w-px h-6 bg-gray-300 dark:bg-gray-600"></div>

                    {/* Info */}
                    <button
                        onClick={handleInfo}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title="Information"
                    >
                        <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </button>

                    {/* Theme */}
                    <button
                        onClick={toggleTheme}
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                        title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                        {isDark ? (
                            <svg className="w-4 h-4 text-gray-600 dark:text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                        ) : (
                            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                            </svg>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
};
