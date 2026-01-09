'use client';

import { useState } from 'react';
import Link from 'next/link';

type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

interface Invoice {
  id: string;
  invoiceNumber: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
  };
  date: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  tax: number;
  total: number;
  status: InvoiceStatus;
  notes?: string;
  technician: string;
}

export default function InvoicingPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [filterStatus, setFilterStatus] = useState<InvoiceStatus | 'all'>('all');
  const [showNewInvoice, setShowNewInvoice] = useState(false);

  // Sample invoice data
  const invoices: Invoice[] = [
    {
      id: 'INV-001',
      invoiceNumber: 'INV-2026-001',
      customer: {
        name: 'John Smith',
        email: 'john.smith@email.com',
        phone: '(555) 123-4567',
        address: '123 Main St, Springfield, IL 62701',
      },
      date: '2026-01-05',
      dueDate: '2026-02-04',
      items: [
        { id: '1', description: 'AC System Maintenance - Spring Tune-up', quantity: 1, rate: 149.00, amount: 149.00 },
        { id: '2', description: 'Replace Air Filter (16x25x1 MERV-8)', quantity: 1, rate: 24.99, amount: 24.99 },
        { id: '3', description: 'Refrigerant R-410A Top-off (2 lbs)', quantity: 2, rate: 45.00, amount: 90.00 },
      ],
      subtotal: 263.99,
      tax: 23.76,
      total: 287.75,
      status: 'sent',
      technician: 'Robert Martinez',
      notes: 'System running efficiently. Recommended next service in 6 months.',
    },
    {
      id: 'INV-002',
      invoiceNumber: 'INV-2026-002',
      customer: {
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        phone: '(555) 234-5678',
        address: '456 Oak Ave, Springfield, IL 62702',
      },
      date: '2026-01-06',
      dueDate: '2026-02-05',
      items: [
        { id: '1', description: 'Emergency Heat Pump Repair - Compressor Replacement', quantity: 1, rate: 1850.00, amount: 1850.00 },
        { id: '2', description: 'Run Capacitor 40/5 MFD', quantity: 1, rate: 42.00, amount: 42.00 },
        { id: '3', description: 'After-hours Emergency Service Fee', quantity: 1, rate: 125.00, amount: 125.00 },
      ],
      subtotal: 2017.00,
      tax: 181.53,
      total: 2198.53,
      status: 'paid',
      technician: 'Jennifer Lee',
    },
    {
      id: 'INV-003',
      invoiceNumber: 'INV-2026-003',
      customer: {
        name: 'Michael Brown',
        email: 'mbrown@email.com',
        phone: '(555) 345-6789',
        address: '789 Elm St, Springfield, IL 62703',
      },
      date: '2025-12-15',
      dueDate: '2026-01-14',
      items: [
        { id: '1', description: 'Furnace Annual Maintenance', quantity: 1, rate: 129.00, amount: 129.00 },
        { id: '2', description: 'Clean and inspect burners', quantity: 1, rate: 0, amount: 0 },
        { id: '3', description: 'Test safety controls', quantity: 1, rate: 0, amount: 0 },
      ],
      subtotal: 129.00,
      tax: 11.61,
      total: 140.61,
      status: 'overdue',
      technician: 'David Chen',
    },
    {
      id: 'INV-004',
      invoiceNumber: 'INV-2026-004',
      customer: {
        name: 'Emily Davis',
        email: 'emily.d@email.com',
        phone: '(555) 456-7890',
        address: '321 Pine Rd, Springfield, IL 62704',
      },
      date: '2026-01-07',
      dueDate: '2026-02-06',
      items: [
        { id: '1', description: '3-Ton AC Unit Installation', quantity: 1, rate: 3500.00, amount: 3500.00 },
        { id: '2', description: 'Thermostat - Programmable WiFi', quantity: 1, rate: 189.00, amount: 189.00 },
        { id: '3', description: 'Labor - Installation (8 hours)', quantity: 8, rate: 95.00, amount: 760.00 },
        { id: '4', description: 'Electrical work and permits', quantity: 1, rate: 350.00, amount: 350.00 },
      ],
      subtotal: 4799.00,
      tax: 431.91,
      total: 5230.91,
      status: 'draft',
      technician: 'Robert Martinez',
    },
  ];

  const getStatusColor = (status: InvoiceStatus) => {
    const colors: Record<InvoiceStatus, string> = {
      draft: 'bg-gray-100 text-gray-800 border-gray-300',
      sent: 'bg-blue-100 text-blue-800 border-blue-300',
      paid: 'bg-green-100 text-green-800 border-green-300',
      overdue: 'bg-red-100 text-red-800 border-red-300',
      cancelled: 'bg-gray-100 text-gray-800 border-gray-300',
    };
    return colors[status];
  };

  const filteredInvoices = filterStatus === 'all' 
    ? invoices 
    : invoices.filter(inv => inv.status === filterStatus);

  const totalRevenue = invoices.filter(inv => inv.status === 'paid').reduce((sum, inv) => sum + inv.total, 0);
  const pendingRevenue = invoices.filter(inv => inv.status === 'sent').reduce((sum, inv) => sum + inv.total, 0);
  const overdueRevenue = invoices.filter(inv => inv.status === 'overdue').reduce((sum, inv) => sum + inv.total, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-purple-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-700 to-indigo-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/admin" className="inline-flex items-center text-indigo-100 hover:text-white mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Admin Dashboard
          </Link>
          <h1 className="text-4xl font-bold mb-2">Invoicing System</h1>
          <p className="text-indigo-100">Create, manage, and track customer invoices</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Summary Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Total Invoices</p>
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{invoices.length}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Paid Revenue</p>
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-green-600">${totalRevenue.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Pending</p>
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-yellow-600">${pendingRevenue.toFixed(2)}</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-600">Overdue</p>
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            <p className="text-3xl font-bold text-red-600">${overdueRevenue.toFixed(2)}</p>
          </div>
        </div>

        {/* Invoice List View */}
        {!selectedInvoice && !showNewInvoice && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900">All Invoices</h2>
                <button
                  onClick={() => setShowNewInvoice(true)}
                  className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium"
                >
                  + Create Invoice
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="flex space-x-2 mb-6">
                <button
                  onClick={() => setFilterStatus('all')}
                  className={`px-4 py-2 rounded-md font-medium ${
                    filterStatus === 'all'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  All ({invoices.length})
                </button>
                <button
                  onClick={() => setFilterStatus('draft')}
                  className={`px-4 py-2 rounded-md font-medium ${
                    filterStatus === 'draft'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Draft ({invoices.filter(i => i.status === 'draft').length})
                </button>
                <button
                  onClick={() => setFilterStatus('sent')}
                  className={`px-4 py-2 rounded-md font-medium ${
                    filterStatus === 'sent'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Sent ({invoices.filter(i => i.status === 'sent').length})
                </button>
                <button
                  onClick={() => setFilterStatus('paid')}
                  className={`px-4 py-2 rounded-md font-medium ${
                    filterStatus === 'paid'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Paid ({invoices.filter(i => i.status === 'paid').length})
                </button>
                <button
                  onClick={() => setFilterStatus('overdue')}
                  className={`px-4 py-2 rounded-md font-medium ${
                    filterStatus === 'overdue'
                      ? 'bg-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  Overdue ({invoices.filter(i => i.status === 'overdue').length})
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Invoice #</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {filteredInvoices.map((invoice) => (
                      <tr key={invoice.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{invoice.invoiceNumber}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{invoice.customer.name}</div>
                          <div className="text-sm text-gray-500">{invoice.customer.email}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {invoice.date}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {invoice.dueDate}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-bold text-gray-900">${invoice.total.toFixed(2)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full border ${getStatusColor(invoice.status)}`}>
                            {invoice.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button
                            onClick={() => setSelectedInvoice(invoice)}
                            className="text-indigo-600 hover:text-indigo-900 mr-3"
                          >
                            View
                          </button>
                          <button className="text-blue-600 hover:text-blue-900 mr-3">Edit</button>
                          <button className="text-green-600 hover:text-green-900">Send</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Invoice Detail View */}
        {selectedInvoice && !showNewInvoice && (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedInvoice(null)}
              className="inline-flex items-center text-indigo-600 hover:text-indigo-700 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Invoice List
            </button>

            <div className="bg-white rounded-lg shadow-md p-8">
              {/* Invoice Header */}
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">INVOICE</h1>
                  <p className="text-lg text-gray-600">{selectedInvoice.invoiceNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Status</p>
                  <span className={`mt-1 px-4 py-2 inline-flex text-sm font-semibold rounded-full border ${getStatusColor(selectedInvoice.status)}`}>
                    {selectedInvoice.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Company & Customer Info */}
              <div className="grid md:grid-cols-2 gap-8 mb-8 pb-8 border-b">
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">From</h3>
                  <p className="text-lg font-bold text-gray-900">HVAC Polar Bear</p>
                  <p className="text-gray-600">123 Service Drive</p>
                  <p className="text-gray-600">Springfield, IL 62701</p>
                  <p className="text-gray-600">Phone: (555) 000-1234</p>
                  <p className="text-gray-600">Email: billing@hvacpolarbear.com</p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Bill To</h3>
                  <p className="text-lg font-bold text-gray-900">{selectedInvoice.customer.name}</p>
                  <p className="text-gray-600">{selectedInvoice.customer.address}</p>
                  <p className="text-gray-600">Phone: {selectedInvoice.customer.phone}</p>
                  <p className="text-gray-600">Email: {selectedInvoice.customer.email}</p>
                </div>
              </div>

              {/* Dates */}
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase">Invoice Date</p>
                  <p className="text-lg text-gray-900">{selectedInvoice.date}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase">Due Date</p>
                  <p className="text-lg text-gray-900">{selectedInvoice.dueDate}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase">Technician</p>
                  <p className="text-lg text-gray-900">{selectedInvoice.technician}</p>
                </div>
              </div>

              {/* Line Items */}
              <div className="mb-8">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-gray-900">Description</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Qty</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Rate</th>
                      <th className="px-4 py-3 text-right text-sm font-semibold text-gray-900">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {selectedInvoice.items.map((item) => (
                      <tr key={item.id}>
                        <td className="px-4 py-4 text-sm text-gray-900">{item.description}</td>
                        <td className="px-4 py-4 text-sm text-gray-900 text-right">{item.quantity}</td>
                        <td className="px-4 py-4 text-sm text-gray-900 text-right">${item.rate.toFixed(2)}</td>
                        <td className="px-4 py-4 text-sm font-medium text-gray-900 text-right">${item.amount.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Totals */}
              <div className="flex justify-end mb-8">
                <div className="w-64">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="font-medium text-gray-900">${selectedInvoice.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-gray-600">Tax (9%):</span>
                    <span className="font-medium text-gray-900">${selectedInvoice.tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between py-3 border-t-2 border-gray-300">
                    <span className="text-lg font-bold text-gray-900">Total:</span>
                    <span className="text-lg font-bold text-indigo-600">${selectedInvoice.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Notes */}
              {selectedInvoice.notes && (
                <div className="mb-8 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Notes:</p>
                  <p className="text-sm text-gray-600">{selectedInvoice.notes}</p>
                </div>
              )}

              {/* Payment Terms */}
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-2">Payment Terms</h4>
                <p className="text-sm text-gray-600">Payment is due within 30 days of invoice date.</p>
                <p className="text-sm text-gray-600">Please include invoice number with payment.</p>
                <p className="text-sm text-gray-600 mt-2">
                  <strong>Payment Methods:</strong> Check, Credit Card, ACH Transfer
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 mt-8 pt-6 border-t">
                <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium">
                  Download PDF
                </button>
                <button className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium">
                  Print
                </button>
                <button className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 font-medium">
                  Send to Customer
                </button>
                {selectedInvoice.status === 'sent' && (
                  <button className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 font-medium">
                    Mark as Paid
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* New Invoice Form */}
        {showNewInvoice && (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Create New Invoice</h2>
              <button
                onClick={() => setShowNewInvoice(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="space-y-6">
              {/* Customer Selection */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Customer *
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
                    <option value="">Choose a customer...</option>
                    <option>John Smith</option>
                    <option>Sarah Johnson</option>
                    <option>Michael Brown</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Technician *
                  </label>
                  <select className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500">
                    <option value="">Select technician...</option>
                    <option>Robert Martinez</option>
                    <option>Jennifer Lee</option>
                    <option>David Chen</option>
                  </select>
                </div>
              </div>

              {/* Dates */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Invoice Date *
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-01-07"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Due Date *
                  </label>
                  <input
                    type="date"
                    defaultValue="2026-02-06"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Line Items */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Line Items
                </label>
                <div className="border border-gray-300 rounded-md overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Description</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Qty</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Rate</th>
                        <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">Amount</th>
                        <th className="px-4 py-2"></th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t">
                        <td className="px-4 py-2">
                          <input
                            type="text"
                            placeholder="Service description..."
                            className="w-full px-2 py-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            defaultValue="1"
                            className="w-20 px-2 py-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <input
                            type="number"
                            placeholder="0.00"
                            className="w-24 px-2 py-1 border border-gray-300 rounded"
                          />
                        </td>
                        <td className="px-4 py-2">
                          <span className="font-medium">$0.00</span>
                        </td>
                        <td className="px-4 py-2">
                          <button className="text-red-600 hover:text-red-700">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button className="mt-2 text-indigo-600 hover:text-indigo-700 font-medium text-sm">
                  + Add Line Item
                </button>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Notes (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Add any notes for the customer..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* Summary */}
              <div className="flex justify-end">
                <div className="w-64 space-y-2">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (9%):</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex justify-between text-lg font-bold border-t pt-2">
                    <span>Total:</span>
                    <span className="text-indigo-600">$0.00</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-end space-x-3 pt-6 border-t">
                <button
                  type="button"
                  onClick={() => setShowNewInvoice(false)}
                  className="px-6 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="px-6 py-2 border border-indigo-600 text-indigo-600 rounded-md hover:bg-indigo-50 font-medium"
                >
                  Save as Draft
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 font-medium"
                >
                  Create & Send Invoice
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
