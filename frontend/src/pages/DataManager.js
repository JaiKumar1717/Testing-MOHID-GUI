import React, { useState } from 'react';
import { 
  Upload, 
  Download, 
  Folder, 
  File, 
  Search, 
  Filter,
  MoreVertical,
  Eye,
  Trash2,
  Copy
} from 'lucide-react';
import { useDropzone } from 'react-dropzone';

const DataManager = () => {
  const [files, setFiles] = useState([
    {
      id: 'file-001',
      name: 'bathymetry_baltic.nc',
      type: 'Bathymetry',
      format: 'NetCDF',
      size: '45.2 MB',
      uploadDate: '2024-01-15',
      status: 'ready',
      description: 'Bathymetry data for Baltic Sea region'
    },
    {
      id: 'file-002', 
      name: 'wind_forcing_2023.hdf5',
      type: 'Forcing Data',
      format: 'HDF5',
      size: '128.7 MB',
      uploadDate: '2024-01-14',
      status: 'ready',
      description: 'Wind forcing data for 2023'
    },
    {
      id: 'file-003',
      name: 'boundary_conditions.csv',
      type: 'Boundary Conditions',
      format: 'CSV',
      size: '2.3 MB',
      uploadDate: '2024-01-13',
      status: 'processing',
      description: 'Open boundary conditions'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');

  const onDrop = (acceptedFiles) => {
    // Handle file upload
    acceptedFiles.forEach((file) => {
      console.log('Uploading file:', file.name);
      // Implement upload logic here
    });
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/x-netcdf': ['.nc'],
      'application/x-hdf': ['.hdf5'],
      'text/csv': ['.csv'],
      'text/plain': ['.txt'],
      'application/json': ['.json']
    }
  });

  const dataTypes = [
    { value: 'all', label: 'All Files' },
    { value: 'bathymetry', label: 'Bathymetry' },
    { value: 'forcing', label: 'Forcing Data' },
    { value: 'boundary', label: 'Boundary Conditions' },
    { value: 'initial', label: 'Initial Conditions' },
    { value: 'calibration', label: 'Calibration Data' }
  ];

  const getFileIcon = (format) => {
    return <File className="w-8 h-8 text-blue-500" />;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'ready':
        return 'bg-green-100 text-green-800';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         file.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || file.type.toLowerCase().includes(selectedType);
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Data Manager</h1>
          <p className="text-gray-600">Upload and manage your simulation data files</p>
        </div>
        <button className="bg-ocean-600 text-white px-4 py-2 rounded-lg hover:bg-ocean-700 transition-colors flex items-center space-x-2">
          <Download className="w-4 h-4" />
          <span>Bulk Export</span>
        </button>
      </div>

      {/* File Upload Area */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload Data Files</h2>
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragActive ? 'border-ocean-500 bg-ocean-50' : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          {isDragActive ? (
            <p className="text-ocean-600 font-medium">Drop files here to upload</p>
          ) : (
            <div>
              <p className="text-gray-600 mb-2">
                Drag and drop files here, or <span className="text-ocean-600 font-medium">browse</span>
              </p>
              <p className="text-sm text-gray-500">
                Supported formats: NetCDF (.nc), HDF5 (.hdf5), CSV (.csv), TXT (.txt), JSON (.json)
              </p>
            </div>
          )}
        </div>
        
        {/* Upload Progress (if files are being uploaded) */}
        <div className="mt-4 space-y-2">
          {/* Example upload progress item */}
          <div className="hidden bg-gray-50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">temperature_data.nc</span>
              <span className="text-sm text-gray-500">45%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-ocean-600 h-2 rounded-full" style={{ width: '45%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search files..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-ocean-500 focus:border-transparent"
          >
            {dataTypes.map((type) => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>

      {/* Files List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900">Data Files ({filteredFiles.length})</h2>
        </div>
        
        {filteredFiles.length > 0 ? (
          <div className="divide-y divide-gray-200">
            {filteredFiles.map((file) => (
              <div key={file.id} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    {getFileIcon(file.format)}
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{file.name}</h3>
                      <p className="text-gray-600 text-sm mb-2">{file.description}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                          {file.type}
                        </span>
                        <span>{file.format}</span>
                        <span>{file.size}</span>
                        <span>Uploaded: {file.uploadDate}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(file.status)}`}>
                      {file.status.charAt(0).toUpperCase() + file.status.slice(1)}
                    </span>
                    
                    <div className="flex space-x-2">
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-12 text-center">
            <Folder className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No files found</h3>
            <p className="text-gray-600">Upload your first data file to get started</p>
          </div>
        )}
      </div>

      {/* Data Templates */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Data Templates & Examples</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              name: 'Bathymetry Template',
              format: 'NetCDF',
              description: 'Standard bathymetry data format with depth values',
              size: '1.2 MB'
            },
            {
              name: 'Wind Forcing Template',
              format: 'HDF5',
              description: 'Meteorological forcing data structure',
              size: '856 KB'
            },
            {
              name: 'Boundary Conditions Template',
              format: 'CSV',
              description: 'Open boundary condition data format',
              size: '45 KB'
            }
          ].map((template, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start space-x-3">
                <File className="w-6 h-6 text-ocean-500 mt-1" />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{template.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{template.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {template.format}
                    </span>
                    <button className="text-ocean-600 hover:text-ocean-700 text-sm font-medium">
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DataManager;