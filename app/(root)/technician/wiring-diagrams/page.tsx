'use client';

import { useState } from 'react';
import Link from 'next/link';

type DiagramCategory = 'all' | 'thermostat' | 'air-handler' | 'heat-pump' | 'furnace' | 'package-unit' | 'mini-split';

interface WiringDiagram {
  id: string;
  title: string;
  category: DiagramCategory;
  voltage: string;
  description: string;
  brands?: string[];
  components: string[];
  complexity: 'basic' | 'intermediate' | 'advanced';
  wireColors: { color: string; label: string; purpose: string }[];
  connections: { from: string; to: string; wire: string; voltage?: string }[];
  notes?: string[];
  safetyWarnings?: string[];
}

export default function WiringDiagramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<DiagramCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDiagram, setSelectedDiagram] = useState<WiringDiagram | null>(null);

  const wiringDiagrams: WiringDiagram[] = [
    {
      id: 'basic-thermostat',
      title: 'Basic 24V Thermostat Wiring',
      category: 'thermostat',
      voltage: '24V AC',
      description: 'Standard single-stage heat/cool thermostat wiring for most residential systems',
      components: ['Thermostat', 'Air Handler', 'Condenser', 'Transformer'],
      complexity: 'basic',
      wireColors: [
        { color: 'Red', label: 'R or Rc', purpose: '24V power from transformer' },
        { color: 'Yellow', label: 'Y', purpose: 'Compressor/cooling call' },
        { color: 'Green', label: 'G', purpose: 'Fan relay' },
        { color: 'White', label: 'W', purpose: 'Heating call' },
        { color: 'Blue', label: 'C', purpose: 'Common wire (return)' },
      ],
      connections: [
        { from: 'Transformer (24V)', to: 'Thermostat R', wire: 'Red', voltage: '24V AC' },
        { from: 'Thermostat Y', to: 'Contactor Coil', wire: 'Yellow', voltage: '24V AC' },
        { from: 'Thermostat G', to: 'Fan Relay', wire: 'Green', voltage: '24V AC' },
        { from: 'Thermostat W', to: 'Heat Relay/Sequencer', wire: 'White', voltage: '24V AC' },
        { from: 'Transformer Common', to: 'Thermostat C', wire: 'Blue', voltage: 'Common' },
      ],
      notes: [
        'Always turn off power before wiring',
        'C-wire required for smart thermostats',
        'Rc and Rh may be separate on dual-transformer systems',
      ],
      safetyWarnings: [
        'Turn off power at breaker and furnace/air handler disconnect',
        'Verify voltage with multimeter before touching wires',
      ],
    },
    {
      id: 'heat-pump-thermostat',
      title: 'Heat Pump Thermostat Wiring',
      category: 'thermostat',
      voltage: '24V AC',
      description: 'Heat pump system with reversing valve and auxiliary heat',
      components: ['Thermostat', 'Heat Pump', 'Reversing Valve', 'Aux Heat', 'Transformer'],
      complexity: 'intermediate',
      wireColors: [
        { color: 'Red', label: 'R', purpose: '24V power' },
        { color: 'Yellow', label: 'Y/Y1', purpose: 'Compressor stage 1' },
        { color: 'Blue', label: 'Y2', purpose: 'Compressor stage 2 (if equipped)' },
        { color: 'Green', label: 'G', purpose: 'Fan relay' },
        { color: 'White', label: 'W/W1', purpose: 'Auxiliary heat stage 1' },
        { color: 'Brown', label: 'W2', purpose: 'Auxiliary heat stage 2' },
        { color: 'Orange', label: 'O/B', purpose: 'Reversing valve (cooling/heating)' },
        { color: 'Blue', label: 'C', purpose: 'Common wire' },
      ],
      connections: [
        { from: 'Transformer', to: 'Thermostat R', wire: 'Red', voltage: '24V AC' },
        { from: 'Thermostat Y1', to: 'Compressor Contactor', wire: 'Yellow', voltage: '24V AC' },
        { from: 'Thermostat G', to: 'Fan Relay', wire: 'Green', voltage: '24V AC' },
        { from: 'Thermostat O/B', to: 'Reversing Valve Solenoid', wire: 'Orange', voltage: '24V AC' },
        { from: 'Thermostat W1', to: 'Aux Heat Relay', wire: 'White', voltage: '24V AC' },
        { from: 'Transformer Common', to: 'Thermostat C', wire: 'Blue', voltage: 'Common' },
      ],
      notes: [
        'O terminal = cooling mode (Trane, Ruud, Rheem)',
        'B terminal = heating mode (Carrier, Bryant, Payne)',
        'Aux heat only runs when compressor can\'t meet demand',
        'Emergency heat bypasses compressor and runs aux only',
      ],
      safetyWarnings: [
        'Verify O vs B terminal orientation for your brand',
        'Never energize both O and B simultaneously',
      ],
    },
    {
      id: 'gas-furnace',
      title: 'Gas Furnace Control Board Wiring',
      category: 'furnace',
      voltage: '120V AC / 24V AC',
      description: 'Modern furnace with integrated control board, hot surface igniter, and inducer motor',
      components: ['Control Board', 'Transformer', 'Hot Surface Igniter', 'Flame Sensor', 'Inducer Motor', 'Gas Valve', 'Blower Motor', 'Limit Switches'],
      complexity: 'advanced',
      wireColors: [
        { color: 'Black', label: 'L1', purpose: '120V hot from power supply' },
        { color: 'White', label: 'N', purpose: '120V neutral' },
        { color: 'Green', label: 'Ground', purpose: 'Safety ground' },
        { color: 'Red', label: 'R', purpose: '24V to thermostat' },
        { color: 'White', label: 'W', purpose: 'Heat call from thermostat' },
        { color: 'Green', label: 'G', purpose: 'Fan call from thermostat' },
        { color: 'Blue', label: 'C', purpose: 'Common to thermostat' },
      ],
      connections: [
        { from: 'Power Supply L1', to: 'Control Board L1', wire: 'Black', voltage: '120V' },
        { from: 'Power Supply Neutral', to: 'Control Board N', wire: 'White', voltage: '120V' },
        { from: 'Control Board 24V', to: 'Thermostat R', wire: 'Red', voltage: '24V' },
        { from: 'Thermostat W', to: 'Control Board W', wire: 'White', voltage: '24V' },
        { from: 'Thermostat G', to: 'Control Board G', wire: 'Green', voltage: '24V' },
        { from: 'Control Board HSI', to: 'Hot Surface Igniter', wire: 'White (igniter)', voltage: '120V' },
        { from: 'Control Board SENS', to: 'Flame Sensor', wire: 'White (sensor)', voltage: 'Low voltage DC' },
        { from: 'Control Board IND', to: 'Inducer Motor', wire: 'Black/White', voltage: '120V' },
        { from: 'Control Board GAS', to: 'Gas Valve', wire: 'Red/White', voltage: '24V' },
        { from: 'Control Board BLOWER', to: 'Blower Motor', wire: 'Various speeds', voltage: '120V' },
      ],
      notes: [
        'LED on control board indicates fault codes',
        'Inducer must prove with pressure switch before ignition',
        'Flame sensor must detect flame within 5-7 seconds',
        'Limit switches are safety devices - do not bypass',
        'Blower may have multiple speed taps (heat, cool, continuous)',
      ],
      safetyWarnings: [
        'Turn off gas supply before servicing',
        'Never bypass safety switches or flame rollout switches',
        'Hot surface igniters are fragile - handle with care',
        'Check for proper venting before operation',
      ],
    },
    {
      id: 'single-phase-compressor',
      title: 'Single Phase Compressor & Contactor',
      category: 'air-handler',
      voltage: '240V AC',
      description: 'Compressor wiring with run capacitor and contactor for residential AC',
      components: ['Compressor', 'Contactor', 'Run Capacitor', 'Dual Capacitor', 'Condenser Fan'],
      complexity: 'intermediate',
      wireColors: [
        { color: 'Black', label: 'L1', purpose: 'Line voltage hot 1' },
        { color: 'Red', label: 'L2', purpose: 'Line voltage hot 2' },
        { color: 'Brown', label: 'C', purpose: 'Compressor common' },
        { color: 'Purple', label: 'S', purpose: 'Compressor start' },
        { color: 'Red', label: 'R', purpose: 'Compressor run' },
      ],
      connections: [
        { from: 'Contactor L1', to: 'Compressor C', wire: 'Brown', voltage: '240V' },
        { from: 'Contactor L2', to: 'Run Capacitor HERM', wire: 'Black', voltage: '240V' },
        { from: 'Run Capacitor HERM', to: 'Compressor R', wire: 'Red', voltage: 'Through cap' },
        { from: 'Compressor S', to: 'Run Capacitor HERM', wire: 'Purple', voltage: 'Start winding' },
        { from: 'Run Capacitor FAN', to: 'Fan Motor', wire: 'Brown', voltage: 'Through cap' },
      ],
      notes: [
        'CSR terminal identification: C=Common, S=Start, R=Run',
        'Dual capacitor: HERM for compressor, FAN for condenser fan',
        'Always discharge capacitor before touching terminals',
        'Use ohmmeter to verify compressor windings before power-up',
        'Check amp draw - should be within 10% of RLA nameplate',
      ],
      safetyWarnings: [
        'Capacitors can hold lethal charge - always discharge first',
        'Never energize compressor with shorted windings',
        'Verify correct capacitor microfarad rating before replacement',
      ],
    },
    {
      id: 'variable-speed-blower',
      title: 'Variable Speed ECM Blower Motor',
      category: 'air-handler',
      voltage: '120V AC / Variable',
      description: 'ECM (Electronically Commutated Motor) blower wiring with speed control',
      components: ['ECM Motor', 'Control Module', 'Thermostat', 'Airflow Sensor'],
      complexity: 'advanced',
      wireColors: [
        { color: 'Black', label: 'L', purpose: '120V hot input' },
        { color: 'White', label: 'N', purpose: '120V neutral' },
        { color: 'Green', label: 'Ground', purpose: 'Safety ground' },
        { color: 'Blue', label: 'Y1', purpose: 'Cooling call 1' },
        { color: 'Yellow', label: 'Y2', purpose: 'Cooling call 2' },
        { color: 'White', label: 'W1', purpose: 'Heating call 1' },
        { color: 'Brown', label: 'W2', purpose: 'Heating call 2' },
        { color: 'Green', label: 'G', purpose: 'Continuous fan' },
      ],
      connections: [
        { from: 'Power L1', to: 'ECM Module L', wire: 'Black', voltage: '120V' },
        { from: 'Power Neutral', to: 'ECM Module N', wire: 'White', voltage: '120V' },
        { from: 'Control Board Y1', to: 'ECM Module Y1', wire: 'Blue', voltage: 'Signal' },
        { from: 'Control Board W1', to: 'ECM Module W1', wire: 'White', voltage: 'Signal' },
        { from: 'Control Board G', to: 'ECM Module G', wire: 'Green', voltage: 'Signal' },
      ],
      notes: [
        'ECM motors are more efficient than PSC motors',
        'Speed is automatically adjusted based on static pressure',
        'DIP switches or software set CFM for heat/cool modes',
        'Motors have built-in protection and diagnostics',
        'Check LED flash codes for troubleshooting',
      ],
      safetyWarnings: [
        'Never exceed voltage ratings on control inputs',
        'Follow manufacturer wiring diagrams - varies by brand',
      ],
    },
    {
      id: 'mini-split-basic',
      title: 'Ductless Mini-Split Basic Wiring',
      category: 'mini-split',
      voltage: '240V AC',
      description: 'Basic mini-split indoor and outdoor unit interconnection wiring',
      components: ['Indoor Unit', 'Outdoor Unit', 'Power Supply', 'Communication Cable'],
      complexity: 'intermediate',
      wireColors: [
        { color: 'Black', label: 'L1', purpose: 'Line 1 to outdoor unit' },
        { color: 'Red', label: 'L2', purpose: 'Line 2 to outdoor unit' },
        { color: 'Green', label: 'Ground', purpose: 'Safety ground' },
        { color: 'Various', label: 'Comm', purpose: 'Low voltage communication (3-5 wires)' },
      ],
      connections: [
        { from: 'Breaker L1', to: 'Outdoor Unit L1', wire: 'Black', voltage: '240V' },
        { from: 'Breaker L2', to: 'Outdoor Unit L2', wire: 'Red', voltage: '240V' },
        { from: 'Outdoor Unit 1', to: 'Indoor Unit 1', wire: 'Comm wire 1', voltage: 'Low V' },
        { from: 'Outdoor Unit 2', to: 'Indoor Unit 2', wire: 'Comm wire 2', voltage: 'Low V' },
        { from: 'Outdoor Unit 3', to: 'Indoor Unit 3', wire: 'Comm wire 3', voltage: 'Low V' },
      ],
      notes: [
        'Power typically connects to outdoor unit only',
        'Indoor unit powered through communication cable',
        'Communication cable is brand-specific (3, 4, or 5 wires)',
        'Use shielded cable for communication lines',
        'Maximum wire run length varies by brand (typically 50-150 ft)',
        'Check voltage at indoor unit during operation',
      ],
      safetyWarnings: [
        'Follow manufacturer wiring diagram exactly',
        'Do not interchange power and communication wires',
        'Verify correct voltage before connecting units',
      ],
    },
    {
      id: 'package-unit',
      title: 'Rooftop Package Unit Wiring',
      category: 'package-unit',
      voltage: '240V AC / 24V AC',
      description: 'Self-contained package unit with integrated controls for commercial/residential',
      components: ['Package Unit', 'Thermostat', 'Disconnect', 'Power Supply'],
      complexity: 'intermediate',
      wireColors: [
        { color: 'Black', label: 'L1', purpose: '240V Line 1' },
        { color: 'Red', label: 'L2', purpose: '240V Line 2' },
        { color: 'Green', label: 'Ground', purpose: 'Equipment ground' },
        { color: 'Red', label: 'R', purpose: '24V to thermostat' },
        { color: 'Yellow', label: 'Y', purpose: 'Cooling call' },
        { color: 'Green', label: 'G', purpose: 'Fan call' },
        { color: 'White', label: 'W', purpose: 'Heating call' },
        { color: 'Blue', label: 'C', purpose: 'Common' },
      ],
      connections: [
        { from: 'Disconnect L1', to: 'Package Unit L1', wire: 'Black', voltage: '240V' },
        { from: 'Disconnect L2', to: 'Package Unit L2', wire: 'Red', voltage: '240V' },
        { from: 'Package Unit R', to: 'Thermostat R', wire: 'Red', voltage: '24V' },
        { from: 'Thermostat Y', to: 'Package Unit Y', wire: 'Yellow', voltage: '24V' },
        { from: 'Thermostat G', to: 'Package Unit G', wire: 'Green', voltage: '24V' },
        { from: 'Thermostat W', to: 'Package Unit W', wire: 'White', voltage: '24V' },
      ],
      notes: [
        'All components integrated in single cabinet',
        'Low voltage thermostat wiring typically 18/8 or 18/5',
        'Unit may require 208V or 240V - verify nameplate',
        'Some units have economizer for free cooling',
      ],
      safetyWarnings: [
        'Verify voltage matches unit requirements',
        'Ensure adequate clearance for rooftop access',
      ],
    },
    {
      id: 'dual-fuel-system',
      title: 'Dual Fuel Heat Pump + Gas Furnace',
      category: 'heat-pump',
      voltage: '24V AC',
      description: 'Combined heat pump and gas furnace system with switchover control',
      components: ['Heat Pump', 'Gas Furnace', 'Dual Fuel Thermostat', 'Outdoor Temp Sensor'],
      complexity: 'advanced',
      wireColors: [
        { color: 'Red', label: 'R', purpose: '24V power' },
        { color: 'Yellow', label: 'Y1', purpose: 'Compressor call' },
        { color: 'Green', label: 'G', purpose: 'Fan call' },
        { color: 'Orange', label: 'O/B', purpose: 'Reversing valve' },
        { color: 'White', label: 'W1', purpose: 'Furnace heat call' },
        { color: 'Brown', label: 'W2', purpose: 'Furnace stage 2' },
        { color: 'Blue', label: 'C', purpose: 'Common' },
        { color: 'Black', label: 'L', purpose: 'Lockout/switchover' },
      ],
      connections: [
        { from: 'Transformer', to: 'Thermostat R', wire: 'Red', voltage: '24V' },
        { from: 'Thermostat Y1', to: 'Heat Pump Contactor', wire: 'Yellow', voltage: '24V' },
        { from: 'Thermostat W1', to: 'Furnace Control', wire: 'White', voltage: '24V' },
        { from: 'Thermostat O/B', to: 'Reversing Valve', wire: 'Orange', voltage: '24V' },
        { from: 'Thermostat L', to: 'Lockout Relay', wire: 'Black', voltage: '24V' },
      ],
      notes: [
        'System automatically switches between heat pump and furnace',
        'Switchover based on outdoor temperature or efficiency',
        'Prevents simultaneous operation of both heat sources',
        'Outdoor sensor determines balance point (typically 25-40°F)',
        'Thermostat must support dual fuel operation',
      ],
      safetyWarnings: [
        'Ensure proper lockout control to prevent simultaneous operation',
        'Verify outdoor sensor is properly located and calibrated',
      ],
    },
  ];

  const filteredDiagrams = wiringDiagrams.filter(diagram => {
    const matchesCategory = selectedCategory === 'all' || diagram.category === selectedCategory;
    const matchesSearch = searchTerm === '' || 
      diagram.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      diagram.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      diagram.components.some(comp => comp.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const getComplexityColor = (complexity: string) => {
    switch (complexity) {
      case 'basic': return 'bg-green-100 text-green-700';
      case 'intermediate': return 'bg-yellow-100 text-yellow-700';
      case 'advanced': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getWireColor = (colorName: string) => {
    const colorMap: Record<string, string> = {
      'Red': 'bg-red-500',
      'Yellow': 'bg-yellow-400',
      'Green': 'bg-green-500',
      'White': 'bg-gray-100 border border-gray-400',
      'Blue': 'bg-blue-500',
      'Black': 'bg-black',
      'Orange': 'bg-orange-500',
      'Brown': 'bg-amber-700',
      'Purple': 'bg-purple-500',
      'Pink': 'bg-pink-400',
      'Gray': 'bg-gray-400',
      'Various': 'bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400',
    };
    return colorMap[colorName] || 'bg-gray-400';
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
          <h1 className="text-4xl font-bold mb-2">HVAC Wiring Diagrams Library</h1>
          <p className="text-blue-100">Professional wiring references for common HVAC systems</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filter */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search Diagrams</label>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title, component, or description..."
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category Filter</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as DiagramCategory)}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">All Categories</option>
                <option value="thermostat">Thermostat Wiring</option>
                <option value="air-handler">Air Handler / Blower</option>
                <option value="heat-pump">Heat Pump Systems</option>
                <option value="furnace">Furnace Control</option>
                <option value="package-unit">Package Units</option>
                <option value="mini-split">Mini-Split Systems</option>
              </select>
            </div>
          </div>

          <div className="text-sm text-gray-600">
            Showing {filteredDiagrams.length} of {wiringDiagrams.length} diagrams
          </div>
        </div>

        {/* Diagram Grid */}
        {!selectedDiagram && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDiagrams.map((diagram) => (
              <div
                key={diagram.id}
                onClick={() => setSelectedDiagram(diagram)}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all cursor-pointer overflow-hidden"
              >
                <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
                  <h3 className="text-lg font-bold text-white">{diagram.title}</h3>
                  <p className="text-blue-100 text-sm mt-1">{diagram.voltage}</p>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 text-sm mb-4">{diagram.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Complexity:</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getComplexityColor(diagram.complexity)}`}>
                        {diagram.complexity}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Components:</span>
                      <span className="text-gray-900 font-medium">{diagram.components.length}</span>
                    </div>
                  </div>

                  <button className="w-full py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors font-medium">
                    View Diagram
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Detailed Diagram View */}
        {selectedDiagram && (
          <div className="space-y-6">
            <button
              onClick={() => setSelectedDiagram(null)}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Diagram List
            </button>

            {/* Header Info */}
            <div className="bg-white rounded-lg shadow-md p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedDiagram.title}</h2>
                  <p className="text-gray-600">{selectedDiagram.description}</p>
                </div>
                <span className={`px-4 py-2 rounded-full text-sm font-medium ${getComplexityColor(selectedDiagram.complexity)}`}>
                  {selectedDiagram.complexity}
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mt-6 p-4 bg-blue-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-700">Voltage:</p>
                  <p className="text-lg font-bold text-blue-600">{selectedDiagram.voltage}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Components:</p>
                  <p className="text-lg font-bold text-blue-600">{selectedDiagram.components.length}</p>
                </div>
              </div>
            </div>

            {/* Safety Warnings */}
            {selectedDiagram.safetyWarnings && selectedDiagram.safetyWarnings.length > 0 && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6">
                <h3 className="text-xl font-bold text-red-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  Safety Warnings
                </h3>
                <ul className="space-y-2">
                  {selectedDiagram.safetyWarnings.map((warning, idx) => (
                    <li key={idx} className="flex items-start text-red-800">
                      <span className="mr-2">⚠️</span>
                      <span>{warning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Wire Color Legend */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Wire Color Legend</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {selectedDiagram.wireColors.map((wire, idx) => (
                  <div key={idx} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                    <div className={`w-8 h-8 rounded-full ${getWireColor(wire.color)} flex-shrink-0`} />
                    <div className="flex-grow">
                      <p className="font-semibold text-gray-900">{wire.label}</p>
                      <p className="text-xs text-gray-600 mt-1">{wire.purpose}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Connection Details */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Wiring Connections</h3>
              <div className="space-y-3">
                {selectedDiagram.connections.map((conn, idx) => (
                  <div key={idx} className="border-l-4 border-blue-500 bg-blue-50 p-4 rounded-r-lg">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-gray-900">{conn.from}</span>
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        <span className="font-semibold text-gray-900">{conn.to}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="text-sm font-medium text-gray-700">Wire: {conn.wire}</span>
                        {conn.voltage && (
                          <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
                            {conn.voltage}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Components List */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Components Involved</h3>
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-3">
                {selectedDiagram.components.map((component, idx) => (
                  <div key={idx} className="px-4 py-2 bg-gradient-to-r from-blue-50 to-blue-100 border border-blue-200 rounded-lg text-center">
                    <p className="text-sm font-medium text-gray-900">{component}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes */}
            {selectedDiagram.notes && selectedDiagram.notes.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Important Notes</h3>
                <ul className="space-y-2">
                  {selectedDiagram.notes.map((note, idx) => (
                    <li key={idx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 mr-2 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* General Reference */}
        {!selectedDiagram && (
          <div className="mt-8 bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">📘 Wiring Best Practices</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">General Safety</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Always turn off power at breaker and disconnect</li>
                  <li>• Verify voltage with multimeter before touching wires</li>
                  <li>• Use appropriate wire gauge for amperage</li>
                  <li>• Follow NEC (National Electrical Code) requirements</li>
                  <li>• Discharge capacitors before servicing</li>
                  <li>• Never bypass safety controls</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Low Voltage (24V)</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Use 18 AWG thermostat wire (minimum)</li>
                  <li>• Keep low voltage separate from line voltage</li>
                  <li>• Common wire (C) required for smart thermostats</li>
                  <li>• Maximum recommended run: 100-150 feet</li>
                  <li>• Check transformer output under load</li>
                  <li>• Label all wires at both ends</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Line Voltage (120/240V)</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Use proper wire gauge per amp draw</li>
                  <li>• Ensure tight connections at all terminals</li>
                  <li>• Check for overheating or discoloration</li>
                  <li>• Ground all equipment properly</li>
                  <li>• Use approved wire connectors (wire nuts, crimps)</li>
                  <li>• Follow manufacturer torque specifications</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-3">Documentation</h4>
                <ul className="space-y-2 text-sm text-gray-700">
                  <li>• Take photos before disconnecting wires</li>
                  <li>• Label wires during disassembly</li>
                  <li>• Keep manufacturer wiring diagrams on file</li>
                  <li>• Note any deviations from standard wiring</li>
                  <li>• Document wire colors and terminal connections</li>
                  <li>• Update as-built drawings after modifications</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
