'use client';

import { useState } from 'react';
import Link from 'next/link';

type MeteringDevice = 'Piston/Orifice' | 'TXV' | 'EEV' | 'Varies';

type SystemData = {
  brand: string;
  model: string;
  tonnage: string;
  seer: string;
  meteringDevice: MeteringDevice;
  notes?: string;
};

export default function MeteringDeviceLookupPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBrand, setFilterBrand] = useState('All');
  const [filterDevice, setFilterDevice] = useState<MeteringDevice | 'All'>('All');

  const systemsData: SystemData[] = [
    // Carrier Systems
    { brand: 'Carrier', model: 'Comfort 13 (24ACC3)', tonnage: '2-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Carrier', model: 'Comfort 14 (24ACC4)', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Carrier', model: 'Performance 16 (24ACC6)', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Carrier', model: 'Infinity 18 (24VNA8)', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    { brand: 'Carrier', model: 'Infinity 20 (24VNA0)', tonnage: '2-5', seer: '20', meteringDevice: 'TXV' },
    { brand: 'Carrier', model: 'Infinity 24 (24VNA4)', tonnage: '2-5', seer: '24', meteringDevice: 'EEV' },
    
    // Trane Systems
    { brand: 'Trane', model: 'XR13 (4TTR3)', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Trane', model: 'XR14 (4TTR4)', tonnage: '1.5-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Trane', model: 'XR16 (4TTR6)', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Trane', model: 'XL16i (4TTV6)', tonnage: '2-5', seer: '17', meteringDevice: 'TXV' },
    { brand: 'Trane', model: 'XL18i (4TTV8)', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    { brand: 'Trane', model: 'XV20i (4TTV0)', tonnage: '2-5', seer: '20', meteringDevice: 'EEV' },
    
    // Lennox Systems
    { brand: 'Lennox', model: 'Merit 13ACX', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Lennox', model: 'Elite 14ACX', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Lennox', model: 'Elite 16ACX', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Lennox', model: 'Signature XC16', tonnage: '2-5', seer: '17', meteringDevice: 'TXV' },
    { brand: 'Lennox', model: 'Signature XC20', tonnage: '2-5', seer: '20', meteringDevice: 'TXV' },
    { brand: 'Lennox', model: 'SL28XCV', tonnage: '2-5', seer: '28', meteringDevice: 'EEV', notes: 'Variable capacity' },
    
    // Goodman Systems
    { brand: 'Goodman', model: 'GSX13', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Goodman', model: 'GSX14', tonnage: '1.5-5', seer: '14-15', meteringDevice: 'Piston/Orifice' },
    { brand: 'Goodman', model: 'GSX16', tonnage: '2-5', seer: '16-17', meteringDevice: 'TXV' },
    { brand: 'Goodman', model: 'GSXC16', tonnage: '2-5', seer: '16', meteringDevice: 'TXV', notes: 'ComfortBridge compatible' },
    { brand: 'Goodman', model: 'GSXC18', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    
    // Rheem/Ruud Systems
    { brand: 'Rheem', model: 'Classic RA13', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Rheem', model: 'Classic Plus RA14', tonnage: '2-5', seer: '14', meteringDevice: 'Piston/Orifice' },
    { brand: 'Rheem', model: 'Classic RA16', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Rheem', model: 'Prestige RA17', tonnage: '2-5', seer: '17', meteringDevice: 'TXV' },
    { brand: 'Rheem', model: 'Prestige RA20', tonnage: '2-5', seer: '20', meteringDevice: 'TXV' },
    { brand: 'Ruud', model: 'Achiever RA13', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Ruud', model: 'Ultra RA16', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Ruud', model: 'Ultra RA20', tonnage: '2-5', seer: '20', meteringDevice: 'TXV' },
    
    // York/Coleman Systems
    { brand: 'York', model: 'Affinity YZT', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'York', model: 'Affinity YXT', tonnage: '2-5', seer: '14-16', meteringDevice: 'TXV' },
    { brand: 'York', model: 'Affinity YXV', tonnage: '2-5', seer: '17-20', meteringDevice: 'TXV' },
    { brand: 'Coleman', model: 'Echelon', tonnage: '2-5', seer: '13-14', meteringDevice: 'Piston/Orifice' },
    { brand: 'Coleman', model: 'LX Series', tonnage: '2-5', seer: '16-18', meteringDevice: 'TXV' },
    
    // American Standard Systems
    { brand: 'American Standard', model: 'Silver 13', tonnage: '2-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'American Standard', model: 'Silver 14', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'American Standard', model: 'Gold 16', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'American Standard', model: 'Platinum 18', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    { brand: 'American Standard', model: 'Platinum 20', tonnage: '2-5', seer: '20', meteringDevice: 'TXV' },
    
    // Bryant Systems
    { brand: 'Bryant', model: 'Legacy 113A', tonnage: '2-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Bryant', model: 'Preferred 124A', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Bryant', model: 'Evolution 180B', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    { brand: 'Bryant', model: 'Evolution 288B', tonnage: '2-5', seer: '20', meteringDevice: 'EEV' },
    
    // Daikin Systems
    { brand: 'Daikin', model: 'DX13SA', tonnage: '2-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Daikin', model: 'DX14SA', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Daikin', model: 'DX16SA', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Daikin', model: 'DX18TC', tonnage: '2-5', seer: '18', meteringDevice: 'TXV' },
    { brand: 'Daikin', model: 'DX20VC', tonnage: '2-5', seer: '20', meteringDevice: 'EEV', notes: 'Variable capacity' },
    
    // Mitsubishi Systems
    { brand: 'Mitsubishi', model: 'M-Series (MSZ)', tonnage: '0.75-3', seer: '20-30', meteringDevice: 'EEV', notes: 'Mini-split system' },
    { brand: 'Mitsubishi', model: 'P-Series (MXZ)', tonnage: '1.5-4', seer: '18-22', meteringDevice: 'EEV', notes: 'Multi-zone' },
    
    // Amana Systems
    { brand: 'Amana', model: 'ASX13', tonnage: '1.5-5', seer: '13', meteringDevice: 'Piston/Orifice' },
    { brand: 'Amana', model: 'ASX14', tonnage: '2-5', seer: '14', meteringDevice: 'TXV' },
    { brand: 'Amana', model: 'ASX16', tonnage: '2-5', seer: '16', meteringDevice: 'TXV' },
    { brand: 'Amana', model: 'AVXC20', tonnage: '2-5', seer: '20', meteringDevice: 'EEV' },
  ];

  const brands = ['All', ...Array.from(new Set(systemsData.map(s => s.brand))).sort()];
  
  const filteredSystems = systemsData.filter(system => {
    const matchesSearch = searchTerm === '' || 
      system.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      system.model.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBrand = filterBrand === 'All' || system.brand === filterBrand;
    const matchesDevice = filterDevice === 'All' || system.meteringDevice === filterDevice;
    
    return matchesSearch && matchesBrand && matchesDevice;
  });

  const getMeteringDeviceColor = (device: MeteringDevice) => {
    switch (device) {
      case 'Piston/Orifice': return 'bg-blue-100 text-blue-800 border-blue-300';
      case 'TXV': return 'bg-green-100 text-green-800 border-green-300';
      case 'EEV': return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'Varies': return 'bg-gray-100 text-gray-800 border-gray-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getSuperheatRange = (device: MeteringDevice) => {
    switch (device) {
      case 'Piston/Orifice': return '10-15°F';
      case 'TXV': return '8-12°F';
      case 'EEV': return '5-8°F';
      default: return 'Varies';
    }
  };

  const getSubcoolingRange = (device: MeteringDevice) => {
    switch (device) {
      case 'Piston/Orifice': return '5-10°F';
      case 'TXV': return '8-12°F';
      case 'EEV': return '10-15°F';
      default: return 'Varies';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/technician" className="inline-flex items-center text-blue-100 hover:text-white mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Technician Portal
          </Link>
          <h1 className="text-4xl font-bold mb-2">Metering Device Lookup</h1>
          <p className="text-blue-100">Brand/Model → Piston vs TXV vs EEV Reference</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick Reference Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <span className="w-3 h-3 bg-blue-500 rounded-full mr-2"></span>
              Piston/Fixed Orifice
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Superheat:</strong> 10-15°F</p>
              <p><strong>Subcooling:</strong> 5-10°F</p>
              <p><strong>Charge By:</strong> Superheat method</p>
              <p className="text-xs text-gray-600 mt-2">Common in budget systems (13-14 SEER)</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
              TXV (Thermostatic Expansion Valve)
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Superheat:</strong> 8-12°F</p>
              <p><strong>Subcooling:</strong> 8-12°F</p>
              <p><strong>Charge By:</strong> Subcooling method</p>
              <p className="text-xs text-gray-600 mt-2">Standard in mid to high-efficiency (14-20 SEER)</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center">
              <span className="w-3 h-3 bg-purple-500 rounded-full mr-2"></span>
              EEV (Electronic Expansion Valve)
            </h3>
            <div className="space-y-2 text-sm text-gray-700">
              <p><strong>Superheat:</strong> 5-8°F</p>
              <p><strong>Subcooling:</strong> 10-15°F</p>
              <p><strong>Charge By:</strong> Manufacturer specs/weigh-in</p>
              <p className="text-xs text-gray-600 mt-2">Premium variable capacity systems (20+ SEER)</p>
            </div>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Model/Brand
              </label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="e.g., Carrier, XR16, GSX14..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Brand
              </label>
              <select
                value={filterBrand}
                onChange={(e) => setFilterBrand(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                {brands.map(brand => (
                  <option key={brand} value={brand}>{brand}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filter by Device Type
              </label>
              <select
                value={filterDevice}
                onChange={(e) => setFilterDevice(e.target.value as MeteringDevice | 'All')}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                <option value="All">All Types</option>
                <option value="Piston/Orifice">Piston/Orifice</option>
                <option value="TXV">TXV</option>
                <option value="EEV">EEV</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800">
            <strong>{filteredSystems.length}</strong> system{filteredSystems.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Results Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Brand
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Model
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Tonnage
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    SEER
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Metering Device
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Target Superheat
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Target Subcooling
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Notes
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredSystems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="px-6 py-8 text-center text-gray-500">
                      No systems found matching your search criteria
                    </td>
                  </tr>
                ) : (
                  filteredSystems.map((system, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="font-medium text-gray-900">{system.brand}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="text-gray-700">{system.model}</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {system.tonnage} ton
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="px-2 py-1 bg-gray-100 text-gray-800 rounded text-sm font-medium">
                          {system.seer}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getMeteringDeviceColor(system.meteringDevice)}`}>
                          {system.meteringDevice}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                        {getSuperheatRange(system.meteringDevice)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                        {getSubcoolingRange(system.meteringDevice)}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">
                        {system.notes || '-'}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Important Notes */}
        <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center">
            <svg className="w-5 h-5 text-yellow-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            Important Notes
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Always verify metering device type visually on the actual unit - some models may vary</li>
            <li>• Some manufacturers offer field-installed TXV kits for piston systems</li>
            <li>• Target superheat/subcooling values may vary based on ambient conditions</li>
            <li>• Consult manufacturer specifications for exact charging procedures</li>
            <li>• EEV systems often require special diagnostics and may need manufacturer tools</li>
            <li>• Some systems can have both indoor and outdoor metering devices</li>
          </ul>
        </div>

        {/* Quick Tips */}
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="font-bold text-gray-900 mb-3">How to Identify Metering Device</h3>
            <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
              <li>Check the evaporator coil - look for brass valve with sensing bulb (TXV)</li>
              <li>Look for small brass fitting with removable orifice (Piston)</li>
              <li>Check for stepper motor or electronic valve (EEV)</li>
              <li>Consult the unit model number and this lookup table</li>
              <li>Review installation manual or submittal sheets</li>
            </ol>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="font-bold text-gray-900 mb-3">Charging Method Quick Guide</h3>
            <div className="space-y-3 text-sm text-gray-700">
              <div className="flex items-start">
                <span className="w-24 font-medium flex-shrink-0">Piston:</span>
                <span>Charge to proper superheat (10-15°F typically)</span>
              </div>
              <div className="flex items-start">
                <span className="w-24 font-medium flex-shrink-0">TXV:</span>
                <span>Charge to proper subcooling (8-12°F typically)</span>
              </div>
              <div className="flex items-start">
                <span className="w-24 font-medium flex-shrink-0">EEV:</span>
                <span>Follow manufacturer specs, often weigh-in method</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
