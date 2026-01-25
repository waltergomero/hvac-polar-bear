'use client';

import { useState } from 'react';
import Link from 'next/link';

type ServiceCall = {
  id: string;
  customerName: string;
  address: string;
  issue: string;
  priority: 'low' | 'medium' | 'high' | 'emergency';
  status: 'scheduled' | 'in-progress' | 'completed';
  scheduledTime: string;
};

type DiagnosticTool = {
  name: string;
  description: string;
  icon: string;
  link?: string;
};

export default function TechnicianPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'tools' | 'resources'>('dashboard');

  const mockServiceCalls: ServiceCall[] = [
    {
      id: '001',
      customerName: 'John Smith',
      address: '123 Main St, Apt 4B',
      issue: 'AC not cooling, warm air blowing',
      priority: 'high',
      status: 'scheduled',
      scheduledTime: '2:00 PM',
    },
    {
      id: '002',
      customerName: 'Sarah Johnson',
      address: '456 Oak Avenue',
      issue: 'Strange grinding noise from outdoor unit',
      priority: 'medium',
      status: 'in-progress',
      scheduledTime: '10:30 AM',
    },
    {
      id: '003',
      customerName: 'Mike Davis',
      address: '789 Pine Road',
      issue: 'Water leaking from indoor unit',
      priority: 'high',
      status: 'scheduled',
      scheduledTime: '4:30 PM',
    },
  ];

  const diagnosticTools: DiagnosticTool[] = [
    {
      name: 'Refrigerant Calculator',
      description: 'Calculate proper refrigerant charge based on system specifications',
      icon: '🧪',
      link: '/technician/refrigerant-calculator',
    },
    {
      name: 'Refrigerant Leak Detection',
      description: 'Methods and procedures for detecting refrigerant leaks',
      icon: '💨',
      link: '/technician/refrigerant-leak-detection',
    },
    {
      name: 'Metering Device Lookup',
      description: 'Brand/model lookup table for piston vs TXV identification',
      icon: '🔍',
      link: '/technician/metering-device-lookup',
    },
    {
      name: 'Component Replacement',
      description: 'Step-by-step guides for capacitor, contactor, and fan motor',
      icon: '🔧',
      link: '/technician/component-replacement',
    },
    {
      name: 'Electrical Troubleshooting',
      description: 'Step-by-step voltage, amperage, and resistance diagnostics',
      icon: '⚡',
      link: '/technician/electrical-troubleshooting',
    },
    {
      name: 'Capacity Calculator',
      description: 'BTU, tonnage, CFM, and duct sizing calculations',
      icon: '📊',
      link: '/technician/capacity-calculator',
    },
    {
      name: 'Maintenance Checklist',
      description: 'Step-by-step seasonal and routine maintenance guides',
      icon: '✅',
      link: '/technician/maintenance-checklist',
    },
    {
      name: 'Wiring Diagrams',
      description: 'Professional wiring references for common HVAC systems',
      icon: '⚡',
      link: '/technician/wiring-diagrams',
    },
    {
      name: 'Thermostat Testing',
      description: 'Complete testing procedures for all thermostat types',
      icon: '🌡️',
      link: '/technician/thermostat-testing',
    },
    {
      name: 'Manufacturer Manuals',
      description: 'Access technical documentation for all major brands',
      icon: '📚',
      link: '/technician/manufacturer-manuals',
    },
    {
      name: 'Troubleshooting Guides',
      description: 'Step-by-step diagnostic procedures for common problems',
      icon: '🔍',
      link: '/technician/troubleshooting-guides',
    },
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-green-100 text-green-800 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'emergency': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-blue-100 text-blue-800';
      case 'in-progress': return 'bg-purple-100 text-purple-800';
      case 'completed': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">HVAC Technician Portal</h1>
          <p className="text-blue-100">Professional tools and resources for field technicians</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('tools')}
              className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                activeTab === 'tools'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Diagnostic Tools
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`py-4 px-2 font-medium border-b-2 transition-colors ${
                activeTab === 'resources'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Resources
            </button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="grid md:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">Today's Calls</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">3</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">In Progress</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">1</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">High Priority</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">2</p>
                  </div>
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">This Week</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">12</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Calls */}
            <div className="bg-white rounded-lg shadow-md">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-gray-900">Today's Service Calls</h2>
              </div>
              <div className="divide-y divide-gray-200">
                {mockServiceCalls.map((call) => (
                  <div key={call.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">{call.customerName}</h3>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(call.status)}`}>
                            {call.status.replace('-', ' ').toUpperCase()}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getPriorityColor(call.priority)}`}>
                            {call.priority.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-gray-600 mb-1">
                          <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          {call.address}
                        </p>
                        <p className="text-gray-700 font-medium mb-2">Issue: {call.issue}</p>
                        <p className="text-sm text-gray-500">
                          <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          Scheduled: {call.scheduledTime}
                        </p>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium">
                          View Details
                        </button>
                        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors text-sm font-medium">
                          Navigate
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-3 gap-6">
              <Link href="/troubleshoot" className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">AI Diagnostics</h3>
                  <p className="text-sm text-gray-600">Get instant troubleshooting help</p>
                </div>
              </Link>

              <button className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Parts Order</h3>
                  <p className="text-sm text-gray-600">Quick parts ordering system</p>
                </div>
              </button>

              <button className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Knowledge Base</h3>
                  <p className="text-sm text-gray-600">Technical manuals & guides</p>
                </div>
              </button>
            </div>
          </div>
        )}

        {/* Diagnostic Tools Tab */}
        {activeTab === 'tools' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Diagnostic Tools</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {diagnosticTools.map((tool, index) => (
                  tool.link && tool.link !== '#' ? (
                    <Link
                      key={index}
                      href={tool.link}
                      className="bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-400 transition-all text-left block"
                    >
                      <div className="text-4xl mb-3">{tool.icon}</div>
                      <h3 className="font-bold text-gray-900 mb-2">{tool.name}</h3>
                      <p className="text-sm text-gray-600">{tool.description}</p>
                    </Link>
                  ) : (
                    <button
                      key={index}
                      className="bg-gradient-to-br from-white to-blue-50 border-2 border-blue-200 rounded-lg p-6 hover:shadow-lg hover:border-blue-400 transition-all text-left"
                    >
                      <div className="text-4xl mb-3">{tool.icon}</div>
                      <h3 className="font-bold text-gray-900 mb-2">{tool.name}</h3>
                      <p className="text-sm text-gray-600">{tool.description}</p>
                    </button>
                  )
                ))}
              </div>
            </div>

            {/* Quick Reference */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Reference Charts</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Temperature-Pressure Chart</h4>
                  <p className="text-sm text-gray-600 mb-3">R-410A Refrigerant</p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between py-1 border-b">
                      <span className="text-gray-600">60°F</span>
                      <span className="font-medium">195 PSI</span>
                    </div>
                    <div className="flex justify-between py-1 border-b">
                      <span className="text-gray-600">70°F</span>
                      <span className="font-medium">226 PSI</span>
                    </div>
                    <div className="flex justify-between py-1 border-b">
                      <span className="text-gray-600">80°F</span>
                      <span className="font-medium">260 PSI</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-600">90°F</span>
                      <span className="font-medium">297 PSI</span>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Wire Color Codes</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center py-1">
                      <div className="w-4 h-4 bg-red-500 rounded mr-3"></div>
                      <span className="text-gray-600 flex-1">Red (R)</span>
                      <span className="font-medium">24V Power</span>
                    </div>
                    <div className="flex items-center py-1">
                      <div className="w-4 h-4 bg-yellow-400 rounded mr-3"></div>
                      <span className="text-gray-600 flex-1">Yellow (Y)</span>
                      <span className="font-medium">Cooling</span>
                    </div>
                    <div className="flex items-center py-1">
                      <div className="w-4 h-4 bg-green-500 rounded mr-3"></div>
                      <span className="text-gray-600 flex-1">Green (G)</span>
                      <span className="font-medium">Fan</span>
                    </div>
                    <div className="flex items-center py-1">
                      <div className="w-4 h-4 bg-white border-2 border-gray-400 rounded mr-3"></div>
                      <span className="text-gray-600 flex-1">White (W)</span>
                      <span className="font-medium">Heating</span>
                    </div>
                    <div className="flex items-center py-1">
                      <div className="w-4 h-4 bg-blue-500 rounded mr-3"></div>
                      <span className="text-gray-600 flex-1">Blue (C)</span>
                      <span className="font-medium">Common</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Resources Tab */}
        {activeTab === 'resources' && (
          <div className="space-y-6">
            {/* Superheat Chart */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Target Superheat Reference Chart</h2>
              <p className="text-gray-600 mb-4 text-sm">Use for systems with fixed orifice/piston metering devices</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-blue-600 text-white">
                      <th className="p-2 text-left font-semibold">Outdoor Temp (°F)</th>
                      <th className="p-2 text-center font-semibold">50°F</th>
                      <th className="p-2 text-center font-semibold">52°F</th>
                      <th className="p-2 text-center font-semibold">54°F</th>
                      <th className="p-2 text-center font-semibold">56°F</th>
                      <th className="p-2 text-center font-semibold">58°F</th>
                      <th className="p-2 text-center font-semibold">60°F</th>
                      <th className="p-2 text-center font-semibold">62°F</th>
                      <th className="p-2 text-center font-semibold">64°F</th>
                      <th className="p-2 text-center font-semibold">66°F</th>
                      <th className="p-2 text-center font-semibold">68°F</th>
                      <th className="p-2 text-center font-semibold">70°F</th>
                      <th className="p-2 text-center font-semibold">72°F</th>
                      <th className="p-2 text-center font-semibold">74°F</th>
                      <th className="p-2 text-center font-semibold">76°F</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">55°F</td>
                      <td className="p-2 text-center">9°</td>
                      <td className="p-2 text-center">12°</td>
                      <td className="p-2 text-center">14°</td>
                      <td className="p-2 text-center">17°</td>
                      <td className="p-2 text-center">20°</td>
                      <td className="p-2 text-center">23°</td>
                      <td className="p-2 text-center">26°</td>
                      <td className="p-2 text-center">29°</td>
                      <td className="p-2 text-center">32°</td>
                      <td className="p-2 text-center">35°</td>
                      <td className="p-2 text-center">37°</td>
                      <td className="p-2 text-center">40°</td>
                      <td className="p-2 text-center">42°</td>
                      <td className="p-2 text-center">45°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">60°F</td>
                      <td className="p-2 text-center">7°</td>
                      <td className="p-2 text-center">10°</td>
                      <td className="p-2 text-center">12°</td>
                      <td className="p-2 text-center">15°</td>
                      <td className="p-2 text-center">18°</td>
                      <td className="p-2 text-center">21°</td>
                      <td className="p-2 text-center">24°</td>
                      <td className="p-2 text-center">27°</td>
                      <td className="p-2 text-center">30°</td>
                      <td className="p-2 text-center">33°</td>
                      <td className="p-2 text-center">35°</td>
                      <td className="p-2 text-center">38°</td>
                      <td className="p-2 text-center">40°</td>
                      <td className="p-2 text-center">43°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">65°F</td>
                      <td className="p-2 text-center">X°</td>
                      <td className="p-2 text-center">6°</td>
                      <td className="p-2 text-center">10°</td>
                      <td className="p-2 text-center">13°</td>
                      <td className="p-2 text-center">16°</td>
                      <td className="p-2 text-center">19°</td>
                      <td className="p-2 text-center">21°</td>
                      <td className="p-2 text-center">24°</td>
                      <td className="p-2 text-center">27°</td>
                      <td className="p-2 text-center">30°</td>
                      <td className="p-2 text-center">33°</td>
                      <td className="p-2 text-center">36°</td>
                      <td className="p-2 text-center">38°</td>
                      <td className="p-2 text-center">41°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">70°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">7°</td>
                      <td className="p-2 text-center">10°</td>
                      <td className="p-2 text-center">13°</td>
                      <td className="p-2 text-center">16°</td>
                      <td className="p-2 text-center">19°</td>
                      <td className="p-2 text-center">21°</td>
                      <td className="p-2 text-center">24°</td>
                      <td className="p-2 text-center">27°</td>
                      <td className="p-2 text-center">30°</td>
                      <td className="p-2 text-center">33°</td>
                      <td className="p-2 text-center">36°</td>
                      <td className="p-2 text-center">39°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">75°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">6°</td>
                      <td className="p-2 text-center">9°</td>
                      <td className="p-2 text-center">12°</td>
                      <td className="p-2 text-center">15°</td>
                      <td className="p-2 text-center">18°</td>
                      <td className="p-2 text-center">21°</td>
                      <td className="p-2 text-center">24°</td>
                      <td className="p-2 text-center">28°</td>
                      <td className="p-2 text-center">31°</td>
                      <td className="p-2 text-center">34°</td>
                      <td className="p-2 text-center">37°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">80°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">5°</td>
                      <td className="p-2 text-center">8°</td>
                      <td className="p-2 text-center">12°</td>
                      <td className="p-2 text-center">14°</td>
                      <td className="p-2 text-center">18°</td>
                      <td className="p-2 text-center">21°</td>
                      <td className="p-2 text-center">25°</td>
                      <td className="p-2 text-center">28°</td>
                      <td className="p-2 text-center">31°</td>
                      <td className="p-2 text-center">35°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">85°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">8°</td>
                      <td className="p-2 text-center">11°</td>
                      <td className="p-2 text-center">15°</td>
                      <td className="p-2 text-center">19°</td>
                      <td className="p-2 text-center">22°</td>
                      <td className="p-2 text-center">26°</td>
                      <td className="p-2 text-center">30°</td>
                      <td className="p-2 text-center">32°</td>                      
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">90°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">5°</td>
                      <td className="p-2 text-center">9°</td>
                      <td className="p-2 text-center">13°</td>
                      <td className="p-2 text-center">16°</td>
                      <td className="p-2 text-center">20°</td>
                      <td className="p-2 text-center">24°</td>
                      <td className="p-2 text-center">27°</td>
                      <td className="p-2 text-center">30°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">95°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">6°</td>
                      <td className="p-2 text-center">10°</td>
                      <td className="p-2 text-center">14°</td>
                      <td className="p-2 text-center">18°</td>
                      <td className="p-2 text-center">22°</td>
                      <td className="p-2 text-center">25°</td>
                      <td className="p-2 text-center">28°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">100°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">8°</td>
                      <td className="p-2 text-center">12°</td>
                      <td className="p-2 text-center">15°</td>
                      <td className="p-2 text-center">20°</td>
                      <td className="p-2 text-center">23°</td>
                      <td className="p-2 text-center">27°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">105°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">5°</td>
                      <td className="p-2 text-center">9°</td>
                      <td className="p-2 text-center">13°</td>
                      <td className="p-2 text-center">17°</td>
                      <td className="p-2 text-center">22°</td>
                      <td className="p-2 text-center">26°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">110°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">6°</td>
                      <td className="p-2 text-center">11°</td>
                      <td className="p-2 text-center">15°</td>
                      <td className="p-2 text-center">20°</td>
                      <td className="p-2 text-center">25°</td>
                    </tr>
                    <tr className="border-b hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">115°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">8°</td>
                      <td className="p-2 text-center">14°</td>
                      <td className="p-2 text-center">18°</td>
                      <td className="p-2 text-center">23°</td>
                    </tr>
                    <tr className="hover:bg-blue-50">
                      <td className="p-2 font-medium bg-gray-100">120°F</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">X</td>
                      <td className="p-2 text-center">5°</td>
                      <td className="p-2 text-center">11°</td>
                      <td className="p-2 text-center">16°</td>
                      <td className="p-2 text-center">22°</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-green-800 mb-1">✓ Normal Range</p>
                  <p className="text-xs text-green-700">Superheat within ±2° of chart value</p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-yellow-800 mb-1">⚠️ High Superheat</p>
                  <p className="text-xs text-yellow-700">May indicate low refrigerant charge</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-red-800 mb-1">⚠️ Low Superheat</p>
                  <p className="text-xs text-red-700">May indicate overcharge or restriction</p>
                </div>
              </div>
            </div>

            {/* Subcooling Chart */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Subcooling Reference Chart</h2>
              <p className="text-gray-600 mb-4 text-sm">Use for systems with TXV (Thermostatic Expansion Valve)</p>
              <div className="text-gray-600 font-semibold mb-4 text-sm bg-amber-300 p-2 rounded">
                NOTE: Target subcooling is specified by the manufacturer. If unavailable, use 11°F as a safe, general estimate.
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-green-600 text-white">
                      <th className="p-3 text-left font-semibold">Refrigerant Type</th>
                      <th className="p-3 text-center font-semibold">Target Subcooling</th>
                      <th className="p-3 text-left font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b hover:bg-green-50">
                      <td className="p-3 font-medium bg-gray-100">R-410A</td>
                      <td className="p-3 text-center font-bold text-green-700">8-12°F</td>
                      <td className="p-3 text-sm text-gray-600">Most common residential</td>
                    </tr>
                    <tr className="border-b hover:bg-green-50">
                      <td className="p-3 font-medium bg-gray-100">R-22</td>
                      <td className="p-3 text-center font-bold text-green-700">10-15°F</td>
                      <td className="p-3 text-sm text-gray-600">Legacy systems (phased out)</td>
                    </tr>
                    <tr className="border-b hover:bg-green-50">
                      <td className="p-3 font-medium bg-gray-100">R-32</td>
                      <td className="p-3 text-center font-bold text-green-700">8-12°F</td>
                      <td className="p-3 text-sm text-gray-600">Next-gen low GWP</td>
                    </tr>
                     <tr className="hover:bg-green-50">
                      <td className="p-3 font-medium bg-gray-100">R-454B</td>
                      <td className="p-3 text-center font-bold text-green-700">8-12°F</td>
                      <td className="p-3 text-sm text-gray-600">Replacing R‑410A in many 2026+ systems</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-bold text-blue-900 mb-3">📋 How to Measure Subcooling:</h3>
                <ol className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start">
                    <span className="font-bold mr-2">1.</span>
                    <span>Measure liquid line temperature at the condenser outlet (before filter drier)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">2.</span>
                    <span>Measure liquid line pressure and convert to saturation temperature</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">3.</span>
                    <span>Subcooling = Saturation Temperature - Liquid Line Temperature</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">4.</span>
                    <span>Compare result to target range for the refrigerant type</span>
                  </li>
                </ol>
              </div>

              <div className="mt-4 grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-green-800 mb-1">✓ Normal Subcooling</p>
                  <p className="text-xs text-green-700">System properly charged</p>
                </div>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-yellow-800 mb-1">⚠️ High Subcooling</p>
                  <p className="text-xs text-yellow-700">May indicate overcharge</p>
                </div>
                <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                  <p className="text-sm font-semibold text-red-800 mb-1">⚠️ Low Subcooling</p>
                  <p className="text-xs text-red-700">May indicate undercharge or restriction</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Common Issues Quick Guide</h3>
                <div className="space-y-3 text-sm">
                  <div className="border-b pb-2">
                    <p className="font-medium text-gray-900">No Cooling → Check:</p>
                    <p className="text-gray-600">1. Thermostat settings<br/>2. Air filter<br/>3. Circuit breaker<br/>4. Refrigerant levels</p>
                  </div>
                  <div className="border-b pb-2">
                    <p className="font-medium text-gray-900">Short Cycling → Check:</p>
                    <p className="text-gray-600">1. Dirty coils<br/>2. Low refrigerant<br/>3. Oversized unit<br/>4. Thermostat location</p>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Water Leaks → Check:</p>
                    <p className="text-gray-600">1. Drain line clog<br/>2. Drain pan condition<br/>3. Frozen coils<br/>4. Refrigerant levels</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contact Support</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Dispatch</p>
                      <p className="text-sm text-gray-600">1-800-HVAC-911</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Tech Support Chat</p>
                      <p className="text-sm text-gray-600">Available 24/7</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Email Support</p>
                      <p className="text-sm text-gray-600">tech@hvacpolarbear.com</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
