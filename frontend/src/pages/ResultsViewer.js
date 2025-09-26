import React, { useState } from 'react';
import { 
  BarChart3, 
  Download, 
  Share, 
  Eye, 
  Layers, 
  Play,
  Image,
  FileText,
  Settings
} from 'lucide-react';

const ResultsViewer = () => {
  const [selectedResult, setSelectedResult] = useState(null);
  const [viewMode, setViewMode] = useState('2d'); // 2d, 3d, time-series

  const results = [
    {
      id: 'result-001',
      simulationName: 'Coastal Hydrodynamics Test',
      project: 'Baltic Sea Model',
      completedAt: '2024-01-15 14:20:00',
      dataTypes: ['Water Levels', 'Current Velocity', 'Temperature', 'Salinity'],
      fileSize: '2.4 GB',
      status: 'available'
    },
    {
      id: 'result-002',
      simulationName: 'Sediment Transport Analysis',
      project: 'River Delta Study', 
      completedAt: '2024-01-15 12:00:00',
      dataTypes: ['Sediment Concentration', 'Bed Evolution', 'Erosion Rates'],
      fileSize: '1.8 GB',
      status: 'available'
    },
    {
      id: 'result-003',
      simulationName: 'Water Quality Assessment',
      project: 'Lake Ecosystem Study',
      completedAt: '2024-01-14 16:30:00',
      dataTypes: ['Oxygen Levels', 'Nutrient Distribution', 'pH Levels'],
      fileSize: '3.1 GB',
      status: 'processing'
    }
  ];

  const visualizationOptions = [
    { id: '2d', name: '2D Maps', icon: Layers, description: 'Top-down view with color maps' },
    { id: '3d', name: '3D Visualization', icon: Eye, description: '3D interactive visualization' },
    { id: 'time-series', name: 'Time Series', icon: BarChart3, description: 'Temporal analysis and plots' }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Results Viewer</h1>
          <p className="text-gray-600">Analyze and visualize simulation results</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-ocean-600 text-white px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors flex items-center space-x-2">
            <Download className="w-4 h-4" />
            <span>Export Data</span>
          </button>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center space-x-2">
            <Share className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Results List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Available Results</h2>
          <div className="space-y-3">
            {results.map((result) => (
              <div
                key={result.id}
                onClick={() => setSelectedResult(result)}
                className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedResult?.id === result.id
                    ? 'border-ocean-500 bg-ocean-50'
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-medium text-gray-900 text-sm mb-1">
                  {result.simulationName}
                </div>
                <div className="text-xs text-gray-600 mb-2">{result.project}</div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{result.fileSize}</span>
                  <span className={`px-2 py-1 rounded-full ${
                    result.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {result.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Visualization Area */}
        <div className="lg:col-span-3 space-y-6">
          {selectedResult ? (
            <>
              {/* Result Info */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{selectedResult.simulationName}</h2>
                    <p className="text-gray-600">{selectedResult.project}</p>
                  </div>
                  <div className="text-sm text-gray-500">
                    Completed: {new Date(selectedResult.completedAt).toLocaleString()}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedResult.dataTypes.map((type) => (
                    <span key={type} className="bg-ocean-100 text-ocean-800 px-3 py-1 rounded-full text-sm">
                      {type}
                    </span>
                  ))}
                </div>

                {/* Visualization Mode Selection */}
                <div className="flex space-x-2">
                  {visualizationOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setViewMode(option.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                        viewMode === option.id
                          ? 'bg-ocean-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      <option.icon className="w-4 h-4" />
                      <span>{option.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Visualization Panel */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {visualizationOptions.find(v => v.id === viewMode)?.name} View
                  </h3>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <Settings className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                      <Image className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Visualization Content */}
                <div className="h-96 bg-gradient-to-br from-ocean-50 to-blue-100 rounded-lg flex items-center justify-center">
                  {viewMode === '2d' && (
                    <div className="text-center">
                      <Layers className="w-16 h-16 text-ocean-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">2D Map Visualization</p>
                      <p className="text-sm text-gray-500">Interactive color-coded maps showing {selectedResult.dataTypes[0]}</p>
                    </div>
                  )}
                  
                  {viewMode === '3d' && (
                    <div className="text-center">
                      <Eye className="w-16 h-16 text-ocean-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">3D Interactive Visualization</p>
                      <p className="text-sm text-gray-500">3D model showing depth-varying {selectedResult.dataTypes[0]}</p>
                    </div>
                  )}
                  
                  {viewMode === 'time-series' && (
                    <div className="text-center">
                      <BarChart3 className="w-16 h-16 text-ocean-400 mx-auto mb-4" />
                      <p className="text-gray-600 mb-2">Time Series Analysis</p>
                      <p className="text-sm text-gray-500">Temporal evolution of {selectedResult.dataTypes[0]}</p>
                    </div>
                  )}
                </div>

                {/* Visualization Controls */}
                <div className="mt-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-600">Time Step:</span>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        defaultValue="50"
                        className="w-32"
                      />
                      <span className="text-sm text-gray-600">1250/2000</span>
                    </div>
                    <button className="p-2 text-ocean-600 hover:bg-ocean-50 rounded-lg">
                      <Play className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-600">Variable:</span>
                    <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm">
                      {selectedResult.dataTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Statistics Panel */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Statistics</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Min Value:</span>
                      <span className="font-medium">-2.34 m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Max Value:</span>
                      <span className="font-medium">3.87 m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Mean:</span>
                      <span className="font-medium">0.52 m</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Std Dev:</span>
                      <span className="font-medium">1.23 m</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Export Options</h4>
                  <div className="space-y-2">
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50 flex items-center space-x-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <span>Export as NetCDF</span>
                    </button>
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50 flex items-center space-x-2">
                      <Image className="w-4 h-4 text-gray-400" />
                      <span>Export as Images</span>
                    </button>
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50 flex items-center space-x-2">
                      <BarChart3 className="w-4 h-4 text-gray-400" />
                      <span>Export as CSV</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <h4 className="font-semibold text-gray-700 mb-3">Tools</h4>
                  <div className="space-y-2">
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50">
                      Cross-section Analysis
                    </button>
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50">
                      Point Time Series
                    </button>
                    <button className="w-full text-left p-2 text-sm border border-gray-200 rounded hover:bg-gray-50">
                      Volume Integration
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
              <Eye className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a Result to View</h3>
              <p className="text-gray-600">Choose a simulation result from the list to start visualization</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsViewer;