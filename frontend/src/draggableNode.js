export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event) => {
    event.dataTransfer.setData('application/reactflow', JSON.stringify({ nodeType: type }));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className="px-2.5 py-1 bg-white dark:bg-gray-700 border border-vs-purple dark:border-purple-400 rounded-md cursor-grab hover:border-dashed hover:bg-vs-purple dark:hover:bg-purple-500 transition-all text-sm font-medium text-gray-900 dark:text-gray-100 active:cursor-grabbing"
      draggable
      onDragStart={onDragStart}
    >
      {label}
    </div>
  );
};