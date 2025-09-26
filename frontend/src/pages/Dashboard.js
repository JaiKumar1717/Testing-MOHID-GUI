import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Activity, 
  Clock, 
  CheckCircle,
  AlertCircle,
  Layers,
  Droplets,
  Wind,
  Fish
} from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL}/api/projects`);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    {
      title: 'Total Projects',
      value: projects.length,
      icon: TrendingUp,
      color: 'bg-blue-500',
      trend: '+12%'
    },
    {
      title: 'Active Simulations',
      value: '3',
      icon: Activity,
      color: 'bg-green-500',
      trend: '+5%'
    },
    {
      title: 'Completed Runs',
      value: '28',
      icon: CheckCircle,
      color: 'bg-purple-500',
      trend: '+18%'
    },
    {
      title: 'System Status',
      value: 'Online',
      icon: AlertCircle,
      color: 'bg-green-500',
      trend: 'Healthy'
    }
  ];

  const mohidModules = [
    {
      name: 'Hydrodynamics',
      description: 'Flow patterns, currents, and water levels',
      icon: Layers,
      color: 'bg-blue-500',
      status: 'Active',
      projects: 8
    },
    {
      name: 'Water Quality',
      description: 'Temperature, salinity, and chemical processes',
      icon: Droplets,
      color: 'bg-cyan-500',
      status: 'Active',
      projects: 5
    },
    {
      name: 'Sediment Transport',
      description: 'Erosion, deposition, and sediment dynamics',
      icon: Wind,
      color: 'bg-amber-500',
      status: 'Active',
      projects: 3
    },
    {
      name: 'Ecological Model',
      description: 'Biological processes and ecosystem dynamics',
      icon: Fish,
      color: 'bg-green-500',
      status: 'Active',
      projects: 2
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600">Welcome to MOHID Water Modelling System</p>
        </div>
        <div className="text-sm text-gray-500">
          <Clock className="inline w-4 h-4 mr-1" />
          Last updated: {new Date().toLocaleString()}
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.title} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center">
              <div className={`${stat.color} p-3 rounded-lg`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <div className="flex items-center">
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                  <span className="ml-2 text-sm text-green-600">{stat.trend}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MOHID Modules Overview */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">MOHID Modules Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {mohidModules.map((module) => (
            <div key={module.name} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-center mb-3">
                <div className={`${module.color} p-2 rounded-lg`}>
                  <module.icon className="w-5 h-5 text-white" />
                </div>
                <div className="ml-3">
                  <h3 className="font-semibold text-gray-900">{module.name}</h3>
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                    {module.status}
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-600 mb-3">{module.description}</p>
              <div className="text-sm text-gray-500">
                {module.projects} projects using this module
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Projects */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Projects</h2>
        {loading ? (
          <div className="animate-pulse space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-4 bg-gray-200 rounded w-3/4"></div>
            ))}
          </div>
        ) : projects.length > 0 ? (
          <div className="space-y-3">
            {projects.slice(0, 5).map((project) => (
              <div key={project.id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50">
                <div>
                  <h4 className="font-medium text-gray-900">{project.name}</h4>
                  <p className="text-sm text-gray-600">{project.description}</p>
                </div>
                <div className="text-sm text-gray-500">
                  {new Date(project.created_at).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-500">No projects yet. Create your first project to get started!</p>
          </div>
        )}
      </div>

      {/* System Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Performance</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>CPU Usage</span>
                <span>45%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Memory Usage</span>
                <span>62%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Storage</span>
                <span>28%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-purple-600 h-2 rounded-full" style={{ width: '28%' }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Create New Project</div>
              <div className="text-sm text-gray-600">Start a new MOHID simulation project</div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">Import Data</div>
              <div className="text-sm text-gray-600">Upload bathymetry or forcing data</div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="font-medium text-gray-900">View Results</div>
              <div className="text-sm text-gray-600">Analyze simulation results</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;