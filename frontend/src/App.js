import { ReactFlowProvider } from 'reactflow';
import { ThemeProvider } from './ThemeContext';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <ThemeProvider>
      <div className="h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors">
        <ReactFlowProvider>
          <PipelineToolbar />
          <div className="flex-1">
            <PipelineUI />
          </div>
          <SubmitButton />
        </ReactFlowProvider>
      </div>
    </ThemeProvider>
  );
}

export default App;
