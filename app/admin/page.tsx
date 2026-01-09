'use client';

import { useState } from 'react';
import Link from 'next/link';

type TabType = 'overview' | 'customers' | 'technicians' | 'appointments' | 'inventory' | 'reports';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  systemType: string;
  lastService: string;
  nextService: string;
  status: 'active' | 'inactive';
}

interface Technician {
  id: string;
  name: string;
  email: string;
  phone: string;
  certification: string;
  yearsExperience: number;
  status: 'available' | 'on-call' | 'off-duty';
  rating: number;
  jobsCompleted: number;
}

interface Appointment {
  id: string;
  customer: string;
  technician: string;
  date: string;
  time: string;
  serviceType: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'emergency';
}

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  minStock: number;
  price: number;
  lastOrdered: string;
  supplier: string;
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Sample data
  const customers: Customer[] = [
    {
      id: 'C001',
      name: 'John Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      address: '123 Main St, Springfield',
      systemType: '3-Ton AC + Gas Furnace',
      lastService: '2025-11-15',
      nextService: '2026-05-15',
      status: 'active',
    },
    {
      id: 'C002',
      name: 'Sarah Johnson',
      email: 'sarah.j@email.com',
      phone: '(555) 234-5678',
      address: '456 Oak Ave, Springfield',
      systemType: '2.5-Ton Heat Pump',
      lastService: '2025-12-01',
      nextService: '2026-06-01',
      status: 'active',
    },
    {
      id: 'C003',
      name: 'Michael Brown',
      email: 'mbrown@email.com',
      phone: '(555) 345-6789',
      address: '789 Elm St, Springfield',
      systemType: '4-Ton Package Unit',
      lastService: '2025-10-20',
      nextService: '2026-04-20',
      status: 'active',
    },
  ];

  const technicians: Technician[] = [
    {
      id: 'T001',
      name: 'Robert Martinez',
      email: 'robert.m@hvacpro.com',
      phone: '(555) 111-2222',
      certification: 'EPA Universal, NATE Certified',
      yearsExperience: 12,
      status: 'on-call',
      rating: 4.8,
      jobsCompleted: 487,
    },
    {
      id: 'T002',
      name: 'Jennifer Lee',
      email: 'jennifer.l@hvacpro.com',
      phone: '(555) 222-3333',
      certification: 'EPA Universal, Master Electrician',
      yearsExperience: 8,
      status: 'available',
      rating: 4.9,
      jobsCompleted: 312,
    },
    {
      id: 'T003',
      name: 'David Chen',
      email: 'david.c@hvacpro.com',
      phone: '(555) 333-4444',
      certification: 'EPA 608, Gas Fitter License',
      yearsExperience: 15,
      status: 'on-call',
      rating: 4.7,
      jobsCompleted: 623,
    },
  ];

  const appointments: Appointment[] = [
    {
      id: 'A001',
      customer: 'John Smith',
      technician: 'Robert Martinez',
      date: '2026-01-08',
      time: '09:00 AM',
      serviceType: 'AC Maintenance',
      status: 'scheduled',
      priority: 'medium',
    },
    {
      id: 'A002',
      customer: 'Sarah Johnson',
      technician: 'Jennifer Lee',
      date: '2026-01-08',
      time: '11:00 AM',
      serviceType: 'Heat Pump Repair',
      status: 'in-progress',
      priority: 'high',
    },
    {
      id: 'A003',
      customer: 'Michael Brown',
      technician: 'David Chen',
      date: '2026-01-08',
      time: '02:00 PM',
      serviceType: 'System Installation',
      status: 'scheduled',
      priority: 'low',
    },
    {
      id: 'A004',
      customer: 'Emily Davis',
      technician: 'Robert Martinez',
      date: '2026-01-09',
      time: '10:00 AM',
      serviceType: 'Emergency No Heat',
      status: 'scheduled',
      priority: 'emergency',
    },
  ];

  const inventory: InventoryItem[] = [
    {
      id: 'I001',
      name: 'Run Capacitor 40/5 MFD',
      category: 'Capacitors',
      quantity: 8,
      minStock: 10,
      price: 24.99,
      lastOrdered: '2025-12-15',
      supplier: 'HVAC Supply Co',
    },
    {
      id: 'I002',
      name: 'Contactor 3-Pole 40A',
      category: 'Electrical',
      quantity: 15,
      minStock: 12,
      price: 32.50,
      lastOrdered: '2026-01-02',
      supplier: 'HVAC Supply Co',
    },
    {
      id: 'I003',
      name: 'Refrigerant R-410A (25lb)',
      category: 'Refrigerant',
      quantity: 3,
      minStock: 5,
      price: 285.00,
      lastOrdered: '2025-12-20',
      supplier: 'Refrigerant Depot',
    },
    {
      id: 'I004',
      name: 'Air Filter 16x25x1 MERV-8',
      category: 'Filters',
      quantity: 45,
      minStock: 30,
      price: 8.99,
      lastOrdered: '2026-01-05',
      supplier: 'Filter Wholesale',
    },
    {
      id: 'I005',
      name: 'Thermostat - Programmable',
      category: 'Controls',
      quantity: 6,
      minStock: 8,
      price: 89.99,
      lastOrdered: '2025-12-10',
      supplier: 'HVAC Supply Co',
    },
  ];

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-green-100 text-green-800',
      inactive: 'bg-gray-100 text-gray-800',
      available: 'bg-green-100 text-green-800',
      'on-call': 'bg-blue-100 text-blue-800',
      'off-duty': 'bg-gray-100 text-gray-800',
      scheduled: 'bg-blue-100 text-blue-800',
      'in-progress': 'bg-yellow-100 text-yellow-800',
      completed: 'bg-green-100 text-green-800',
      cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  const getPriorityColor = (priority: string) => {
    const colors: Record<string, string> = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-orange-100 text-orange-800',
      emergency: 'bg-red-100 text-red-800',
    };
    return colors[priority] || 'bg-gray-100 text-gray-800';
  };

  const lowStockItems = inventory.filter(item => item.quantity < item.minStock);
  const todayAppointments = appointments.filter(apt => apt.date === '2026-01-08');
  const emergencyAppointments = appointments.filter(apt => apt.priority === 'emergency');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-700 to-purple-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-purple-100 hover:text-white mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-purple-100">Business management and operations center</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="container mx-auto px-4">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview', icon: '📊' },
              { id: 'customers', label: 'Customers', icon: '👥' },
              { id: 'technicians', label: 'Technicians', icon: '🔧' },
              { id: 'appointments', label: 'Appointments', icon: '📅' },
              { id: 'inventory', label: 'Inventory', icon: '📦' },
              { id: 'reports', label: 'Reports', icon: '📈' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`py-4 px-2 font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Customers</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">247</p>
                    <p className="text-sm text-green-600 mt-1">+12 this month</p>
                  </div>
                  <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Active Technicians</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">8</p>
                    <p className="text-sm text-blue-600 mt-1">3 on calls</p>
                  </div>
                  <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Today&apos;s Appointments</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">{todayAppointments.length}</p>
                    <p className="text-sm text-orange-600 mt-1">{emergencyAppointments.length} emergency</p>
                  </div>
                  <div className="w-14 h-14 bg-yellow-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Monthly Revenue</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">$42,850</p>
                    <p className="text-sm text-green-600 mt-1">+8% vs last month</p>
                  </div>
                  <div className="w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
                    <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            {/* Alerts */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">⚠️ Low Stock Alerts</h3>
                <div className="space-y-3">
                  {lowStockItems.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">
                          Stock: {item.quantity} / Min: {item.minStock}
                        </p>
                      </div>
                      <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm font-medium">
                        Reorder
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">🚨 Emergency Calls</h3>
                <div className="space-y-3">
                  {emergencyAppointments.map((apt) => (
                    <div key={apt.id} className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium text-gray-900">{apt.customer}</p>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(apt.priority)}`}>
                          {apt.priority.toUpperCase()}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{apt.serviceType}</p>
                      <p className="text-sm text-gray-600">{apt.date} at {apt.time}</p>
                      <p className="text-sm text-blue-600 mt-1">Tech: {apt.technician}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">📋 Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-900">
                      <strong>Jennifer Lee</strong> completed service call for <strong>Sarah Johnson</strong>
                    </p>
                    <p className="text-xs text-gray-500">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-900">
                      New customer <strong>Emily Davis</strong> scheduled emergency appointment
                    </p>
                    <p className="text-xs text-gray-500">1 hour ago</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                  <div className="flex-grow">
                    <p className="text-sm text-gray-900">
                      Inventory alert: <strong>Run Capacitor 40/5 MFD</strong> below minimum stock
                    </p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Customers Tab */}
        {activeTab === 'customers' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-blue-600 to-blue-500">
              <h2 className="text-2xl font-bold text-white">Customer Management</h2>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <input
                  type="text"
                  placeholder="Search customers..."
                  className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                  + Add Customer
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">System</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Next Service</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {customers.map((customer) => (
                      <tr key={customer.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{customer.name}</div>
                            <div className="text-sm text-gray-500">{customer.address}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{customer.email}</div>
                          <div className="text-sm text-gray-500">{customer.phone}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {customer.systemType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {customer.lastService}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {customer.nextService}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(customer.status)}`}>
                            {customer.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                          <button className="text-green-600 hover:text-green-900 mr-3">Schedule</button>
                          <button className="text-gray-600 hover:text-gray-900">Edit</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Technicians Tab */}
        {activeTab === 'technicians' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-green-600 to-green-500">
              <h2 className="text-2xl font-bold text-white">Technician Management</h2>
            </div>
            <div className="p-6">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {technicians.map((tech) => (
                  <div key={tech.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-gray-900">{tech.name}</h3>
                        <p className="text-sm text-gray-600">{tech.certification}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(tech.status)}`}>
                        {tech.status}
                      </span>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        {tech.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        {tech.phone}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Experience</p>
                        <p className="text-lg font-bold text-gray-900">{tech.yearsExperience}y</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Rating</p>
                        <p className="text-lg font-bold text-gray-900">⭐ {tech.rating}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-gray-600">Jobs</p>
                        <p className="text-lg font-bold text-gray-900">{tech.jobsCompleted}</p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button className="flex-1 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm font-medium">
                        Schedule
                      </button>
                      <button className="flex-1 px-3 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 text-sm font-medium">
                        View Profile
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-yellow-600 to-yellow-500">
              <h2 className="text-2xl font-bold text-white">Appointment Schedule</h2>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex space-x-3">
                  <select className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500">
                    <option>All Status</option>
                    <option>Scheduled</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  <select className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-yellow-500">
                    <option>All Priorities</option>
                    <option>Emergency</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
                <button className="px-4 py-2 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 font-medium">
                  + New Appointment
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Technician</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date & Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Service Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Priority</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {appointments.map((apt) => (
                      <tr key={apt.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {apt.id}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {apt.customer}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {apt.technician}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          <div>{apt.date}</div>
                          <div className="text-gray-500">{apt.time}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {apt.serviceType}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPriorityColor(apt.priority)}`}>
                            {apt.priority}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(apt.status)}`}>
                            {apt.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">View</button>
                          <button className="text-green-600 hover:text-green-900 mr-3">Reschedule</button>
                          <button className="text-red-600 hover:text-red-900">Cancel</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 bg-gradient-to-r from-purple-600 to-purple-500">
              <h2 className="text-2xl font-bold text-white">Inventory Management</h2>
            </div>
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    placeholder="Search inventory..."
                    className="w-64 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                  />
                  <select className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500">
                    <option>All Categories</option>
                    <option>Capacitors</option>
                    <option>Electrical</option>
                    <option>Refrigerant</option>
                    <option>Filters</option>
                    <option>Controls</option>
                  </select>
                </div>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 font-medium">
                  + Add Item
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Item</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min Stock</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Supplier</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Ordered</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {inventory.map((item) => (
                      <tr key={item.id} className={`hover:bg-gray-50 ${item.quantity < item.minStock ? 'bg-red-50' : ''}`}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{item.name}</div>
                          <div className="text-sm text-gray-500">ID: {item.id}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.category}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-bold text-gray-900">{item.quantity}</div>
                          {item.quantity < item.minStock && (
                            <div className="text-xs text-red-600">Low Stock!</div>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.minStock}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          ${item.price.toFixed(2)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.supplier}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {item.lastOrdered}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                          <button className="text-green-600 hover:text-green-900 mr-3">Order</button>
                          <button className="text-gray-600 hover:text-gray-900">History</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Reports Tab */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Business Analytics & Reports</h2>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Summary</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">This Month</span>
                      <span className="font-bold text-green-600">$42,850</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">Last Month</span>
                      <span className="font-bold text-gray-900">$39,720</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">Year to Date</span>
                      <span className="font-bold text-blue-600">$42,850</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-700">Growth Rate</span>
                      <span className="font-bold text-green-600">+7.9%</span>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Service Breakdown</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">Maintenance</span>
                      <span className="font-bold text-gray-900">45%</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">Repairs</span>
                      <span className="font-bold text-gray-900">30%</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b">
                      <span className="text-gray-700">Installations</span>
                      <span className="font-bold text-gray-900">20%</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-700">Emergency</span>
                      <span className="font-bold text-gray-900">5%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">📊</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Revenue Report</h3>
                  <p className="text-sm text-gray-600">Detailed revenue analysis and trends</p>
                </button>

                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">👥</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Customer Report</h3>
                  <p className="text-sm text-gray-600">Customer acquisition and retention metrics</p>
                </button>

                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">🔧</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Technician Performance</h3>
                  <p className="text-sm text-gray-600">Technician efficiency and quality metrics</p>
                </button>

                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">📦</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Inventory Report</h3>
                  <p className="text-sm text-gray-600">Stock levels and usage patterns</p>
                </button>

                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">📅</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Service History</h3>
                  <p className="text-sm text-gray-600">Complete service call history and patterns</p>
                </button>

                <button className="p-6 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:shadow-lg transition-all text-left">
                  <div className="text-3xl mb-3">💰</div>
                  <h3 className="font-semibold text-gray-900 mb-2">Financial Summary</h3>
                  <p className="text-sm text-gray-600">Profit margins and cost analysis</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
