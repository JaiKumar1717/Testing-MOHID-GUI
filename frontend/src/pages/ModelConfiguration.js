import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Layers, 
  Droplets, 
  Wind, 
  Fish, 
  Settings, 
  Save,
  Play,
  Eye,
  Upload
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ModelConfiguration = () => {
  const { projectId } = useParams();
  const [activeModule, setActiveModule] = useState('hydrodynamics');
  const [config, setConfig] = useState({
    hydrodynamics: {},
    water_quality: {},
    sediment_transport: {},
    ecological_model: {}
  });
  const [parameters, setParameters] = useState({});

  useEffect(() => {
    fetchModelParameters();
  }, [activeModule]);

  const fetchModelParameters = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/model-parameters/${activeModule}`);
      setParameters(response.data);
    } catch (error) {
      console.error('Error fetching parameters:', error);
    }
  };

  const modules = [
    {
      id: 'hydrodynamics',
      name: 'Hydrodynamics',
      icon: Layers,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'Configure flow patterns, currents, and water levels'
    },
    {
      id: 'water_quality',
      name: 'Water Quality',
      icon: Droplets,
      color: 'text-cyan-600',
      bgColor: 'bg-cyan-100',
      description: 'Set up temperature, salinity, and chemical processes'
    },
    {
      id: 'sediment_transport',
      name: 'Sediment Transport',
      icon: Wind,
      color: 'text-amber-600',
      bgColor: 'bg-amber-100',
      description: 'Configure erosion, deposition, and sediment dynamics'
    },
    {
      id: 'ecological_model',
      name: 'Ecological Model',
      icon: Fish,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'Configure biological processes and ecosystem dynamics'
    }
  ];

  const updateParameter = (paramName, value) => {
    setConfig(prev => ({
      ...prev,
      [activeModule]: {
        ...prev[activeModule],
        [paramName]: value
      }
    }));
  };

  const saveConfiguration = async () => {
    try {
      await axios.post(`${process.env.REACT_APP_BACKEND_URL}/api/simulations/config`, {
        project_id: projectId,
        ...config
      });
      toast.success('Configuration saved successfully');
    } catch (error) {
      console.error('Error saving configuration:', error);
      toast.error('Failed to save configuration');
    }
  };

  const renderParameterInput = (paramName, paramConfig) => {
    const value = config[activeModule][paramName] || paramConfig.default;

    if (paramConfig.type === 'boolean') {
      return (
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id={paramName}
            checked={value}
            onChange={(e) => updateParameter(paramName, e.target.checked)}
            className="w-4 h-4 text-ocean-600 bg-gray-100 border-gray-300 rounded focus:ring-ocean-500"
          />
          <label htmlFor={paramName} className="text-sm font-medium text-gray-900 capitalize">
            {paramName.replace(/_/g, ' ')}
          </label>
        </div>
      );
    }

    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
          {paramName.replace(/_/g, ' ')}
          {paramConfig.unit && <span className="text-gray-500 ml-1">({paramConfig.unit})</span>}
        </label>
        <input
          type="number"
          value={value}
          onChange={(e) => updateParameter(paramName, parseFloat(e.target.value))}
          step={paramConfig.type === 'float' ? '0.001' : '1'}
          className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
          placeholder={paramConfig.default?.toString()}
        />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Model Configuration</h1>
          <p className="text-gray-600">Configure MOHID modules for your simulation</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={saveConfiguration}
            className="bg-ocean-600 text-white px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors flex items-center space-x-2"
          >
            <Save className="w-4 h-4" />
            <span>Save Config</span>
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Play className="w-4 h-4" />
            <span>Run Simulation</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Module Selection */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">MOHID Modules</h2>
          <div className="space-y-2">
            {modules.map((module) => (
              <button
                key={module.id}
                onClick={() => setActiveModule(module.id)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  activeModule === module.id
                    ? `${module.bgColor} ${module.color} border-2 border-current`
                    : 'hover:bg-gray-50 border-2 border-transparent'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <module.icon className={`w-5 h-5 ${activeModule === module.id ? module.color : 'text-gray-400'}`} />
                  <div className="flex-1">
                    <div className={`font-medium ${activeModule === module.id ? module.color : 'text-gray-700'}`}>
                      {module.name}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {module.description}
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Configuration Panel */}
        <div className="lg:col-span-3 space-y-6">
          {/* Module Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            {modules.find(m => m.id === activeModule) && (
              <div className="flex items-center space-x-4">
                {React.createElement(modules.find(m => m.id === activeModule).icon, {
                  className: `w-8 h-8 ${modules.find(m => m.id === activeModule).color}`
                })}
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {modules.find(m => m.id === activeModule).name}
                  </h2>
                  <p className="text-gray-600">
                    {modules.find(m => m.id === activeModule).description}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Parameters Configuration */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Parameters</h3>
              <button className="text-ocean-600 hover:text-ocean-700 flex items-center space-x-1 text-sm">
                <Settings className="w-4 h-4" />
                <span>Advanced Settings</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {Object.entries(parameters).map(([paramName, paramConfig]) => (
                <div key={paramName} className="space-y-2">
                  {renderParameterInput(paramName, paramConfig)}
                </div>
              ))}
            </div>

            {Object.keys(parameters).length === 0 && (
              <div className="text-center py-8">
                <Settings className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">Loading parameters...</p>
              </div>
            )}
          </div>

          {/* Boundary Conditions */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Boundary Conditions</h3>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-2">Upload boundary condition files</p>
              <p className="text-sm text-gray-500">Supported formats: HDF5, NetCDF, CSV</p>
              <button className="mt-4 bg-ocean-600 text-white px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors">
                Select Files
              </button>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Configuration Preview</h3>
              <button className="text-ocean-600 hover:text-ocean-700 flex items-center space-x-1 text-sm">
                <Eye className="w-4 h-4" />
                <span>View Full Config</span>
              </button>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm">
              <pre className="text-gray-700 overflow-x-auto">
                {JSON.stringify(config, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelConfiguration;