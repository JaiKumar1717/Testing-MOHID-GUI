import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  Square, 
  RefreshCw, 
  Clock, 
  Activity,
  CheckCircle,
  AlertCircle,
  TrendingUp
} from 'lucide-react';

const SimulationControl = () => {
  const [simulations, setSimulations] = useState([
    {
      id: 'sim-001',
      name: 'Coastal Hydrodynamics Test',
      project: 'Baltic Sea Model',
      status: 'running',
      progress: 65,
      startTime: '2024-01-15 10:30:00',
      estimatedCompletion: '2024-01-15 14:20:00',
      modules: ['hydrodynamics', 'water_quality'],
      currentStep: 'Computing water levels',
      timeStep: 1250,
      totalSteps: 2000
    },
    {
      id: 'sim-002', 
      name: 'Sediment Transport Analysis',
      project: 'River Delta Study',
      status: 'completed',
      progress: 100,
      startTime: '2024-01-15 08:00:00',
      estimatedCompletion: '2024-01-15 12:00:00',
      modules: ['hydrodynamics', 'sediment_transport'],
      currentStep: 'Simulation completed',
      timeStep: 2000,
      totalSteps: 2000
    },
    {
      id: 'sim-003',
      name: 'Ecological Impact Assessment', 
      project: 'Marine Protected Area',
      status: 'queued',
      progress: 0,
      startTime: null,
      estimatedCompletion: null,
      modules: ['hydrodynamics', 'water_quality', 'ecological_model'],
      currentStep: 'Waiting in queue',
      timeStep: 0,
      totalSteps: 1500
    }
  ]);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'running':
        return <Activity className="w-5 h-5 text-blue-500 animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'paused':
        return <Pause className="w-5 h-5 text-yellow-500" />;
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
      default:
        return <Clock className="w-5 h-5 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'paused':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatTime = (timeString) => {
    if (!timeString) return 'N/A';
    return new Date(timeString).toLocaleString();
  };

  const calculateRemainingTime = (current, total, startTime) => {
    if (!startTime || current === 0) return 'Calculating...';
    
    const elapsed = Date.now() - new Date(startTime).getTime();
    const remaining = (elapsed / current) * (total - current);
    
    const hours = Math.floor(remaining / (1000 * 60 * 60));
    const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Simulation Control</h1>
          <p className="text-gray-600">Monitor and control your MOHID simulations</p>
        </div>
        <button className="bg-ocean-600 text-white px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors flex items-center space-x-2">
          <Play className="w-4 h-4" />
          <span>New Simulation</span>
        </button>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Simulations', value: simulations.length, icon: TrendingUp, color: 'bg-blue-500' },
          { label: 'Running', value: simulations.filter(s => s.status === 'running').length, icon: Activity, color: 'bg-green-500' },
          { label: 'Completed', value: simulations.filter(s => s.status === 'completed').length, icon: CheckCircle, color: 'bg-purple-500' },
          { label: 'Queued', value: simulations.filter(s => s.status === 'queued').length, icon: Clock, color: 'bg-yellow-500' }
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Simulations List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Active Simulations</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {simulations.map((sim) => (
            <div key={sim.id} className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(sim.status)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{sim.name}</h3>
                    <p className="text-gray-600">{sim.project}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(sim.status)}`}>
                    {sim.status.charAt(0).toUpperCase() + sim.status.slice(1)}
                  </span>
                  <div className="flex space-x-2">
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Play className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Pause className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Square className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-gray-600 mb-2">
                  <span>Progress: {sim.timeStep}/{sim.totalSteps} steps</span>
                  <span>{sim.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-300 ${
                      sim.status === 'running' ? 'bg-blue-600' :
                      sim.status === 'completed' ? 'bg-green-600' :
                      sim.status === 'paused' ? 'bg-yellow-600' :
                      'bg-gray-400'
                    }`}
                    style={{ width: `${sim.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Timeline</h4>
                  <div className="space-y-1 text-sm text-gray-600">
                    <div>Started: {formatTime(sim.startTime)}</div>
                    <div>Estimated: {formatTime(sim.estimatedCompletion)}</div>
                    <div>Remaining: {calculateRemainingTime(sim.timeStep, sim.totalSteps, sim.startTime)}</div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Modules</h4>
                  <div className="flex flex-wrap gap-1">
                    {sim.modules.map((module) => (
                      <span key={module} className="text-xs bg-ocean-100 text-ocean-800 px-2 py-1 rounded-full">
                        {module.replace('_', ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-700 mb-2">Current Status</h4>
                  <div className="text-sm text-gray-600">
                    <div className="font-medium">{sim.currentStep}</div>
                    {sim.status === 'running' && (
                      <div className="text-xs text-gray-500 mt-1">
                        Processing time step {sim.timeStep}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Real-time Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Resources</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>CPU Usage</span>
                <span>72%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Memory Usage</span>
                <span>58%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '58%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Disk I/O</span>
                <span>34%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '34%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {[
              { time: '14:32', message: 'Simulation sim-001 reached 65% completion', type: 'success' },
              { time: '14:28', message: 'Started computing sediment transport', type: 'info' },
              { time: '14:15', message: 'Boundary conditions updated', type: 'info' },
              { time: '13:45', message: 'Simulation sim-002 completed successfully', type: 'success' },
              { time: '13:30', message: 'New simulation queued: sim-003', type: 'info' }
            ].map((activity, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'success' ? 'bg-green-500' : 'bg-blue-500'
                }`}></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-600">{activity.message}</p>
                  <p className="text-xs text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationControl;