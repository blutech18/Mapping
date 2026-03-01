import React, { useState } from 'react';
import { getStats, cemeterySections, feedbackEntries } from '../data/mockData';
import { PieChart, BarChart2, Users, MapPin, MessageSquare, FileText, Trash2, Edit, Plus } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const stats = getStats();
  const [activeTab, setActiveTab] = useState<'overview' | 'plots' | 'feedback'>('overview');
  const [editMode, setEditMode] = useState(false);
  
  return (
    <div className="page-container">
      <div className="mb-6">
        <h1 className="font-heading text-3xl font-semibold mb-2">Admin Dashboard</h1>
        <p className="text-gray-600">
          Manage cemetery records, view statistics, and handle feedback.
        </p>
        <div className="text-xs inline-block bg-gray-100 text-gray-500 px-2 py-1 rounded mt-2">
          Prototype Mode: Data changes are not saved
        </div>
      </div>
      
      {/* Tab Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex -mb-px">
          <button
            onClick={() => setActiveTab('overview')}
            className={`mr-8 py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <BarChart2 className="h-4 w-4 mr-2 inline" />
            Overview
          </button>
          
          <button
            onClick={() => setActiveTab('plots')}
            className={`mr-8 py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'plots'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <MapPin className="h-4 w-4 mr-2 inline" />
            Cemetery Management
          </button>
          
          <button
            onClick={() => setActiveTab('feedback')}
            className={`mr-8 py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'feedback'
                ? 'border-primary text-primary'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            <MessageSquare className="h-4 w-4 mr-2 inline" />
            Feedback & Reports
          </button>
        </nav>
      </div>
      
      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div>
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div className="card bg-blue-50 border border-blue-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-600 text-sm font-medium">Total Plots</p>
                  <p className="text-2xl font-bold mt-1">{stats.totalPlots}</p>
                </div>
                <div className="p-2 bg-blue-100 rounded">
                  <MapPin className="h-5 w-5 text-blue-600" />
                </div>
              </div>
              <div className="mt-2 text-sm text-blue-600">
                Across {stats.totalSections} sections
              </div>
            </div>
            
            <div className="card bg-green-50 border border-green-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-green-600 text-sm font-medium">Available</p>
                  <p className="text-2xl font-bold mt-1">{stats.availablePlots}</p>
                </div>
                <div className="p-2 bg-green-100 rounded">
                  <MapPin className="h-5 w-5 text-green-600" />
                </div>
              </div>
              <div className="mt-2 text-sm text-green-600">
                {stats.availabilityRate}% of total plots
              </div>
            </div>
            
            <div className="card bg-yellow-50 border border-yellow-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-yellow-600 text-sm font-medium">Reserved</p>
                  <p className="text-2xl font-bold mt-1">{stats.reservedPlots}</p>
                </div>
                <div className="p-2 bg-yellow-100 rounded">
                  <MapPin className="h-5 w-5 text-yellow-600" />
                </div>
              </div>
              <div className="mt-2 text-sm text-yellow-600">
                {stats.reservationRate}% of total plots
              </div>
            </div>
            
            <div className="card bg-red-50 border border-red-100">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-red-600 text-sm font-medium">Occupied</p>
                  <p className="text-2xl font-bold mt-1">{stats.occupiedPlots}</p>
                </div>
                <div className="p-2 bg-red-100 rounded">
                  <MapPin className="h-5 w-5 text-red-600" />
                </div>
              </div>
              <div className="mt-2 text-sm text-red-600">
                {stats.occupancyRate}% of total plots
              </div>
            </div>
          </div>
          
          {/* Activity Feed */}
          <div className="card mb-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-heading font-semibold">Recent Activity</h2>
              <button className="text-primary text-sm">View All</button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="p-2 bg-primary bg-opacity-10 rounded-full mr-3">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">New user registration</p>
                  <p className="text-sm text-gray-500">john.doe@example.com registered 2 hours ago</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="p-2 bg-blue-100 rounded-full mr-3">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="font-medium">New feedback received</p>
                  <p className="text-sm text-gray-500">Subject: "Map Accuracy" - 1 day ago</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="p-2 bg-green-100 rounded-full mr-3">
                  <MapPin className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Plot status updated</p>
                  <p className="text-sm text-gray-500">Plot 2-005 changed from "available" to "reserved" - 3 days ago</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* System Status */}
          <div className="card">
            <h2 className="text-xl font-heading font-semibold mb-4">System Status</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="font-medium">Authentication</p>
                </div>
                <p className="text-sm text-gray-600">Supabase Auth working normally</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <div className="h-3 w-3 rounded-full bg-green-500 mr-2"></div>
                  <p className="font-medium">Map Services</p>
                </div>
                <p className="text-sm text-gray-600">Leaflet maps loading correctly</p>
              </div>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center mb-2">
                  <div className="h-3 w-3 rounded-full bg-yellow-500 mr-2"></div>
                  <p className="font-medium">GPS Simulation</p>
                </div>
                <p className="text-sm text-gray-600">Using mock data (prototype)</p>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Cemetery Management Tab */}
      {activeTab === 'plots' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-heading font-semibold">Sections & Plots</h2>
            <div className="flex space-x-2">
              <button 
                onClick={() => setEditMode(!editMode)}
                className={`btn ${editMode ? 'btn-secondary' : 'btn-outline'}`}
              >
                <Edit className="h-4 w-4 mr-2" />
                {editMode ? 'Finish Editing' : 'Edit Mode'}
              </button>
              
              <button className="btn btn-primary">
                <Plus className="h-4 w-4 mr-2" />
                Add Section
              </button>
            </div>
          </div>
          
          <div className="overflow-hidden border border-gray-200 rounded-lg mb-6">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Section Name
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Plots
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Available
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Reserved
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Occupied
                  </th>
                  {editMode && (
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {cemeterySections.map((section) => {
                  const totalPlots = section.plots.length;
                  const availablePlots = section.plots.filter(p => p.status === 'available').length;
                  const reservedPlots = section.plots.filter(p => p.status === 'reserved').length;
                  const occupiedPlots = section.plots.filter(p => p.status === 'occupied').length;
                  
                  return (
                    <tr key={section.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{section.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{totalPlots}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{availablePlots}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{reservedPlots}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{occupiedPlots}</div>
                      </td>
                      {editMode && (
                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                          <button className="text-primary-light hover:text-primary mr-3">
                            Edit
                          </button>
                          <button className="text-red-500 hover:text-red-700">
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div className="card">
            <h2 className="text-xl font-heading font-semibold mb-4">Bulk Operations</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Import Data</h3>
                <p className="text-sm text-gray-600 mb-3">Upload a CSV file to import cemetery records</p>
                <button className="btn btn-outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Import CSV
                </button>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Export Data</h3>
                <p className="text-sm text-gray-600 mb-3">Download all cemetery records as CSV</p>
                <button className="btn btn-outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Export CSV
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Feedback Tab */}
      {activeTab === 'feedback' && (
        <div>
          <div className="card mb-6">
            <h2 className="text-xl font-heading font-semibold mb-4">User Feedback</h2>
            
            {feedbackEntries.length === 0 ? (
              <p className="text-gray-500">No feedback entries yet.</p>
            ) : (
              <div className="space-y-4">
                {feedbackEntries.map((entry) => (
                  <div key={entry.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between">
                      <h3 className="font-medium">{entry.subject}</h3>
                      <div className="text-xs text-gray-500">
                        {new Date(entry.created_at).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-gray-600 mt-2">{entry.message}</p>
                    <div className="flex justify-between mt-4">
                      <div className="text-sm text-gray-500">
                        User ID: {entry.user_id}
                      </div>
                      <div>
                        <button className="text-primary-light hover:text-primary text-sm mr-3">
                          Mark as Resolved
                        </button>
                        <button className="text-red-500 hover:text-red-700 text-sm">
                          <Trash2 className="h-4 w-4 inline" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          <div className="card">
            <h2 className="text-xl font-heading font-semibold mb-4">Analytics (Prototype)</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Search Trends</h3>
                <p className="text-sm text-gray-600">Most common search terms</p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex justify-between">
                    <span>Smith</span>
                    <span className="font-medium">24%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Memorial Garden</span>
                    <span className="font-medium">18%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Johnson</span>
                    <span className="font-medium">12%</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">User Activity</h3>
                <p className="text-sm text-gray-600">Top features used</p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex justify-between">
                    <span>Search</span>
                    <span className="font-medium">42%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Map Navigation</span>
                    <span className="font-medium">35%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Plot Information</span>
                    <span className="font-medium">23%</span>
                  </li>
                </ul>
              </div>
              
              <div className="p-4 bg-gray-50 rounded-lg">
                <h3 className="font-medium mb-2">Application Health</h3>
                <p className="text-sm text-gray-600">System metrics</p>
                <ul className="mt-2 space-y-1 text-sm">
                  <li className="flex justify-between">
                    <span>Uptime</span>
                    <span className="font-medium">99.8%</span>
                  </li>
                  <li className="flex justify-between">
                    <span>Avg. Load Time</span>
                    <span className="font-medium">1.2s</span>
                  </li>
                  <li className="flex justify-between">
                    <span>API Requests</span>
                    <span className="font-medium">512/day</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;