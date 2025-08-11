import React, { useState } from 'react';
import ChatComponent from './components/ChatComponent';
import FileUploadComponent from './components/FileUploadComponent';
import CompilerComponent from './components/CompilerComponent';
import AIAssistantComponent from './components/AIAssistantComponent';
import DeploymentComponent from './components/DeploymentComponent';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('chat');
  const [compiledOutput, setCompiledOutput] = useState('');

  const handleCompile = (output) => {
    setCompiledOutput(output);
  };

  return (
    <div className="app-container">
      <div className="left-sidebar">
        <nav>
          <ul>
            <li onClick={() => setActiveSection('chat')}>Chats</li>
            <li onClick={() => setActiveSection('files')}>Files</li>
            <li onClick={() => setActiveSection('tasks')}>Tasks</li>
            <li onClick={() => setActiveSection('projects')}>Projects</li>
            <li onClick={() => setActiveSection('workspaces')}>Workspaces</li>
            <li onClick={() => setActiveSection('history')}>History</li>
            <li onClick={() => setActiveSection('compiler')}>Compiler</li>
            <li onClick={() => setActiveSection('ai')}>AI Assistant</li>
            <li onClick={() => setActiveSection('deploy')}>Deploy</li>
          </ul>
        </nav>
      </div>
      <div className="central-chat">
        {activeSection === 'chat' && <ChatComponent />}
        {activeSection === 'files' && <FileUploadComponent />}
        {activeSection === 'tasks' && <div>Tasks Section</div>}
        {activeSection === 'projects' && <div>Projects Section</div>}
        {activeSection === 'workspaces' && <div>Workspaces Section</div>}
        {activeSection === 'history' && <div>History Section</div>}
        {activeSection === 'compiler' && <CompilerComponent onCompile={handleCompile} />}
        {activeSection === 'ai' && <AIAssistantComponent />}
        {activeSection === 'deploy' && <DeploymentComponent compiledCode={compiledOutput} />}
      </div>
      <div className="right-panel">
        <h2>Preview</h2>
        {compiledOutput && (
          <iframe
            srcDoc={compiledOutput}
            title="Preview"
            style={{ width: '100%', height: '400px', border: 'none' }}
          />
        )}
      </div>
    </div>
  );
}

export default App;
