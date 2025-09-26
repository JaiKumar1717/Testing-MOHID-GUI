import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import ProjectManager from './pages/ProjectManager';
import ModelConfiguration from './pages/ModelConfiguration';
import SimulationControl from './pages/SimulationControl';
import ResultsViewer from './pages/ResultsViewer';
import DataManager from './pages/DataManager';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Toaster position="top-right" />
        <Navbar />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 ml-64 p-6">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/projects" element={<ProjectManager />} />
              <Route path="/projects/:projectId/configure" element={<ModelConfiguration />} />
              <Route path="/simulations" element={<SimulationControl />} />
              <Route path="/results" element={<ResultsViewer />} />
              <Route path="/data" element={<DataManager />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;