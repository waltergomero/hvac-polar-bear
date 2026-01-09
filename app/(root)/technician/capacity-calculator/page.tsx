'use client';

import { useState } from 'react';
import Link from 'next/link';

type CalculatorType = 'manual-j' | 'quick-size' | 'btu-tonnage' | 'cfm' | 'duct-size';

export default function CapacityCalculatorPage() {
  const [calculatorType, setCalculatorType] = useState<CalculatorType>('quick-size');

  // Quick Size Calculator States
  const [squareFeet, setSquareFeet] = useState('');
  const [ceilingHeight, setCeilingHeight] = useState('8');
  const [climate, setClimate] = useState<'hot' | 'moderate' | 'cold'>('moderate');
  const [insulation, setInsulation] = useState<'poor' | 'average' | 'good' | 'excellent'>('average');
  const [sunExposure, setSunExposure] = useState<'low' | 'medium' | 'high'>('medium');
  const [occupants, setOccupants] = useState('4');
  const [quickResult, setQuickResult] = useState<{ btu: number; tons: number; } | null>(null);

  // Manual J Calculator States
  const [rooms, setRooms] = useState([{ name: 'Living Room', sqft: '300', exposure: 'medium' as 'low' | 'medium' | 'high' }]);
  const [totalSqFt, setTotalSqFt] = useState('');
  const [windows, setWindows] = useState('average');
  const [floors, setFloors] = useState('1');
  const [direction, setDirection] = useState('south');
  const [manualJResult, setManualJResult] = useState<{ cooling: number; heating: number; tons: number } | null>(null);

  // BTU/Tonnage Converter States
  const [conversionValue, setConversionValue] = useState('');
  const [conversionMode, setConversionMode] = useState<'btu-to-tons' | 'tons-to-btu'>('btu-to-tons');
  const [conversionResult, setConversionResult] = useState<number | null>(null);

  // CFM Calculator States
  const [systemTonnage, setSystemTonnage] = useState('');
  const [cfmResult, setCfmResult] = useState<number | null>(null);

  // Duct Size Calculator States
  const [ductCFM, setDuctCFM] = useState('');
  const [ductVelocity, setDuctVelocity] = useState('800');
  const [ductShape, setDuctShape] = useState<'round' | 'rectangular'>('round');
  const [ductResult, setDuctResult] = useState<{ round: number; rectangular: string } | null>(null);

  const calculateQuickSize = () => {
    const sqft = parseFloat(squareFeet);
    const height = parseFloat(ceilingHeight);
    const people = parseFloat(occupants);

    if (isNaN(sqft)) {
      alert('Please enter valid square footage');
      return;
    }

    // Base BTU calculation: 20-25 BTU per sq ft depending on climate
    let baseMultiplier = 20;
    if (climate === 'hot') baseMultiplier = 25;
    if (climate === 'cold') baseMultiplier = 18;
    if (climate === 'moderate') baseMultiplier = 22;

    let btus = sqft * baseMultiplier;

    // Ceiling height adjustment
    if (height > 8) {
      btus *= (height / 8);
    }

    // Insulation factor
    const insulationFactors = { poor: 1.25, average: 1.0, good: 0.9, excellent: 0.8 };
    btus *= insulationFactors[insulation];

    // Sun exposure adjustment
    const sunFactors = { low: 0.9, medium: 1.0, high: 1.1 };
    btus *= sunFactors[sunExposure];

    // Add for occupants (600 BTU per person)
    btus += people * 600;

    // Add for kitchen (1200 BTU)
    btus += 1200;

    // Add safety factor (10%)
    btus *= 1.1;

    const tons = btus / 12000;

    setQuickResult({
      btu: Math.round(btus),
      tons: Math.round(tons * 10) / 10,
    });
  };

  const calculateManualJ = () => {
    const sqft = parseFloat(totalSqFt);

    if (isNaN(sqft)) {
      alert('Please enter total square footage');
      return;
    }

    // Simplified Manual J calculation
    let coolingBTU = sqft * 25;
    let heatingBTU = sqft * 30;

    // Window adjustment
    const windowFactors: Record<string, number> = { few: 0.9, average: 1.0, many: 1.15 };
    coolingBTU *= windowFactors[windows] || 1.0;

    // Floor adjustment
    const numFloors = parseInt(floors);
    if (numFloors > 1) {
      coolingBTU *= (1 + ((numFloors - 1) * 0.05));
      heatingBTU *= (1 + ((numFloors - 1) * 0.1));
    }

    // Direction adjustment
    const directionFactors: Record<string, number> = {
      north: 0.95,
      south: 1.1,
      east: 1.0,
      west: 1.05,
    };
    coolingBTU *= directionFactors[direction] || 1.0;

    // Insulation adjustment
    const insulationFactors = { poor: 1.3, average: 1.0, good: 0.85, excellent: 0.75 };
    coolingBTU *= insulationFactors[insulation];
    heatingBTU *= insulationFactors[insulation];

    const tons = coolingBTU / 12000;

    setManualJResult({
      cooling: Math.round(coolingBTU),
      heating: Math.round(heatingBTU),
      tons: Math.round(tons * 10) / 10,
    });
  };

  const convertBTUTonnage = () => {
    const value = parseFloat(conversionValue);

    if (isNaN(value)) {
      alert('Please enter a valid number');
      return;
    }

    if (conversionMode === 'btu-to-tons') {
      setConversionResult(Math.round((value / 12000) * 100) / 100);
    } else {
      setConversionResult(Math.round(value * 12000));
    }
  };

  const calculateCFM = () => {
    const tons = parseFloat(systemTonnage);

    if (isNaN(tons)) {
      alert('Please enter valid tonnage');
      return;
    }

    // Standard: 400 CFM per ton
    const cfm = tons * 400;
    setCfmResult(Math.round(cfm));
  };

  const calculateDuctSize = () => {
    const cfm = parseFloat(ductCFM);
    const velocity = parseFloat(ductVelocity);

    if (isNaN(cfm) || isNaN(velocity)) {
      alert('Please enter valid values');
      return;
    }

    // Round duct diameter: D = √(CFM × 1.6 / V)
    const diameter = Math.sqrt((cfm * 1.6) / velocity);
    const roundedDiameter = Math.round(diameter);

    // Rectangular approximation (1.5:1 aspect ratio)
    const area = cfm / velocity;
    const width = Math.sqrt(area * 1.5);
    const height = area / width;

    setDuctResult({
      round: roundedDiameter,
      rectangular: `${Math.round(width)}" × ${Math.round(height)}"`,
    });
  };

  const getRecommendedSize = (tons: number) => {
    if (tons < 1.5) return '1.5 ton';
    if (tons < 2) return '2 ton';
    if (tons < 2.5) return '2.5 ton';
    if (tons < 3) return '3 ton';
    if (tons < 3.5) return '3.5 ton';
    if (tons < 4) return '4 ton';
    if (tons < 5) return '5 ton';
    return '5+ ton (custom sizing required)';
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
          <h1 className="text-4xl font-bold mb-2">HVAC Capacity Calculator</h1>
          <p className="text-blue-100">Professional load calculation and sizing tools</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Calculator Type Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Calculator Type</h2>
          <div className="grid md:grid-cols-5 gap-3">
            <button
              onClick={() => setCalculatorType('quick-size')}
              className={`p-4 rounded-lg border-2 transition-all ${
                calculatorType === 'quick-size'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🏠</div>
              <div className="text-sm font-medium text-gray-900">Quick Size</div>
            </button>

            <button
              onClick={() => setCalculatorType('manual-j')}
              className={`p-4 rounded-lg border-2 transition-all ${
                calculatorType === 'manual-j'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">📐</div>
              <div className="text-sm font-medium text-gray-900">Manual J</div>
            </button>

            <button
              onClick={() => setCalculatorType('btu-tonnage')}
              className={`p-4 rounded-lg border-2 transition-all ${
                calculatorType === 'btu-tonnage'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🔄</div>
              <div className="text-sm font-medium text-gray-900">BTU/Tons</div>
            </button>

            <button
              onClick={() => setCalculatorType('cfm')}
              className={`p-4 rounded-lg border-2 transition-all ${
                calculatorType === 'cfm'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">💨</div>
              <div className="text-sm font-medium text-gray-900">CFM</div>
            </button>

            <button
              onClick={() => setCalculatorType('duct-size')}
              className={`p-4 rounded-lg border-2 transition-all ${
                calculatorType === 'duct-size'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">📏</div>
              <div className="text-sm font-medium text-gray-900">Duct Size</div>
            </button>
          </div>
        </div>

        {/* Quick Size Calculator */}
        {calculatorType === 'quick-size' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Quick Size Calculator</h2>
              <p className="text-gray-600 mb-6">Fast estimation for residential HVAC sizing</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Square Footage *
                  </label>
                  <input
                    type="number"
                    value={squareFeet}
                    onChange={(e) => setSquareFeet(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 2000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Ceiling Height (feet)
                  </label>
                  <select
                    value={ceilingHeight}
                    onChange={(e) => setCeilingHeight(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="8">8 ft (Standard)</option>
                    <option value="9">9 ft</option>
                    <option value="10">10 ft</option>
                    <option value="12">12 ft (Vaulted)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Climate Zone
                  </label>
                  <select
                    value={climate}
                    onChange={(e) => setClimate(e.target.value as 'hot' | 'moderate' | 'cold')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="hot">Hot (Southern states)</option>
                    <option value="moderate">Moderate (Mid-states)</option>
                    <option value="cold">Cold (Northern states)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insulation Quality
                  </label>
                  <select
                    value={insulation}
                    onChange={(e) => setInsulation(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="poor">Poor (Older home, minimal)</option>
                    <option value="average">Average (Standard)</option>
                    <option value="good">Good (Modern standards)</option>
                    <option value="excellent">Excellent (High efficiency)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Sun Exposure
                  </label>
                  <select
                    value={sunExposure}
                    onChange={(e) => setSunExposure(e.target.value as 'low' | 'medium' | 'high')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="low">Low (Shaded, lots of trees)</option>
                    <option value="medium">Medium (Partial shade)</option>
                    <option value="high">High (Full sun exposure)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Occupants
                  </label>
                  <input
                    type="number"
                    value={occupants}
                    onChange={(e) => setOccupants(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 4"
                  />
                </div>
              </div>

              <button
                onClick={calculateQuickSize}
                className="mt-6 w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Calculate System Size
              </button>
            </div>

            {quickResult && (
              <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-lg shadow-md p-8 border-2 border-green-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Recommended System Size</h3>
                
                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-white rounded-lg p-6 text-center">
                    <p className="text-sm text-gray-600 mb-2">Total BTU Required</p>
                    <p className="text-4xl font-bold text-blue-600">{quickResult.btu.toLocaleString()}</p>
                    <p className="text-xs text-gray-500 mt-1">BTU/hour</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 text-center">
                    <p className="text-sm text-gray-600 mb-2">Calculated Tonnage</p>
                    <p className="text-4xl font-bold text-green-600">{quickResult.tons}</p>
                    <p className="text-xs text-gray-500 mt-1">tons</p>
                  </div>

                  <div className="bg-white rounded-lg p-6 text-center">
                    <p className="text-sm text-gray-600 mb-2">Recommended Unit</p>
                    <p className="text-3xl font-bold text-purple-600">{getRecommendedSize(quickResult.tons)}</p>
                    <p className="text-xs text-gray-500 mt-1">standard size</p>
                  </div>
                </div>

                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Note:</strong> This is a quick estimate. For accurate sizing, perform a complete Manual J load calculation or consult with an HVAC engineer.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Manual J Calculator */}
        {calculatorType === 'manual-j' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Simplified Manual J Calculator</h2>
              <p className="text-gray-600 mb-6">More detailed load calculation following Manual J principles</p>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Total Living Area (sq ft) *
                  </label>
                  <input
                    type="number"
                    value={totalSqFt}
                    onChange={(e) => setTotalSqFt(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 2500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Stories
                  </label>
                  <select
                    value={floors}
                    onChange={(e) => setFloors(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="1">1 Story</option>
                    <option value="2">2 Stories</option>
                    <option value="3">3 Stories</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Window Coverage
                  </label>
                  <select
                    value={windows}
                    onChange={(e) => setWindows(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="few">Few Windows (&lt;10% of wall)</option>
                    <option value="average">Average Windows (10-20%)</option>
                    <option value="many">Many Windows (&gt;20%)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Primary Direction Facing
                  </label>
                  <select
                    value={direction}
                    onChange={(e) => setDirection(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="north">North</option>
                    <option value="south">South</option>
                    <option value="east">East</option>
                    <option value="west">West</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Insulation Quality
                  </label>
                  <select
                    value={insulation}
                    onChange={(e) => setInsulation(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="poor">Poor (R-11 or less)</option>
                    <option value="average">Average (R-13 to R-19)</option>
                    <option value="good">Good (R-20 to R-30)</option>
                    <option value="excellent">Excellent (R-30+)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Climate Zone
                  </label>
                  <select
                    value={climate}
                    onChange={(e) => setClimate(e.target.value as any)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="hot">Hot Climate (Zone 1-2)</option>
                    <option value="moderate">Moderate (Zone 3-4)</option>
                    <option value="cold">Cold Climate (Zone 5-7)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={calculateManualJ}
                className="mt-6 w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Calculate Load
              </button>
            </div>

            {manualJResult && (
              <div className="bg-white rounded-lg shadow-md p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Load Calculation Results</h3>
                
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-blue-50 rounded-lg p-6 border-2 border-blue-200">
                    <p className="text-sm text-blue-700 font-medium mb-2">Cooling Load</p>
                    <p className="text-3xl font-bold text-blue-600">{manualJResult.cooling.toLocaleString()}</p>
                    <p className="text-xs text-blue-600 mt-1">BTU/hour</p>
                  </div>

                  <div className="bg-orange-50 rounded-lg p-6 border-2 border-orange-200">
                    <p className="text-sm text-orange-700 font-medium mb-2">Heating Load</p>
                    <p className="text-3xl font-bold text-orange-600">{manualJResult.heating.toLocaleString()}</p>
                    <p className="text-xs text-orange-600 mt-1">BTU/hour</p>
                  </div>

                  <div className="bg-green-50 rounded-lg p-6 border-2 border-green-200">
                    <p className="text-sm text-green-700 font-medium mb-2">Recommended AC</p>
                    <p className="text-3xl font-bold text-green-600">{getRecommendedSize(manualJResult.tons)}</p>
                    <p className="text-xs text-green-600 mt-1">{manualJResult.tons} tons calculated</p>
                  </div>
                </div>

                <div className="mt-6 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Professional Note:</strong> This is a simplified calculation. A complete Manual J should include: room-by-room analysis, duct losses, infiltration rates, internal gains, and local climate data. Consider using ACCA-approved software for final sizing.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* BTU/Tonnage Converter */}
        {calculatorType === 'btu-tonnage' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">BTU / Tonnage Converter</h2>
            <p className="text-gray-600 mb-6">Convert between BTU and tonnage (1 ton = 12,000 BTU/hour)</p>

            <div className="max-w-xl">
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Conversion Direction
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setConversionMode('btu-to-tons')}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      conversionMode === 'btu-to-tons'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    BTU → Tons
                  </button>
                  <button
                    onClick={() => setConversionMode('tons-to-btu')}
                    className={`py-3 px-4 rounded-lg font-medium transition-all ${
                      conversionMode === 'tons-to-btu'
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Tons → BTU
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {conversionMode === 'btu-to-tons' ? 'BTU/hour' : 'Tonnage'}
                </label>
                <input
                  type="number"
                  value={conversionValue}
                  onChange={(e) => setConversionValue(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder={conversionMode === 'btu-to-tons' ? 'e.g., 36000' : 'e.g., 3.5'}
                />
              </div>

              <button
                onClick={convertBTUTonnage}
                className="w-full px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Convert
              </button>

              {conversionResult !== null && (
                <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">
                    {conversionMode === 'btu-to-tons' ? 'Tonnage' : 'BTU/hour'}
                  </h4>
                  <p className="text-4xl font-bold text-blue-600">
                    {conversionResult.toLocaleString()} {conversionMode === 'btu-to-tons' ? 'tons' : 'BTU/hr'}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Common Conversions</h4>
              <div className="grid md:grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">1.5 tons</span>
                  <span className="font-medium">18,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">2 tons</span>
                  <span className="font-medium">24,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">2.5 tons</span>
                  <span className="font-medium">30,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">3 tons</span>
                  <span className="font-medium">36,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">3.5 tons</span>
                  <span className="font-medium">42,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">4 tons</span>
                  <span className="font-medium">48,000 BTU</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">5 tons</span>
                  <span className="font-medium">60,000 BTU</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CFM Calculator */}
        {calculatorType === 'cfm' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">CFM (Airflow) Calculator</h2>
            <p className="text-gray-600 mb-6">Calculate required airflow based on system tonnage</p>

            <div className="max-w-xl">
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  System Tonnage
                </label>
                <input
                  type="number"
                  step="0.5"
                  value={systemTonnage}
                  onChange={(e) => setSystemTonnage(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  placeholder="e.g., 3.5"
                />
                <p className="text-xs text-gray-500 mt-1">Standard: 400 CFM per ton</p>
              </div>

              <button
                onClick={calculateCFM}
                className="w-full px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Calculate CFM
              </button>

              {cfmResult !== null && (
                <div className="mt-6 p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border-2 border-green-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">Required Airflow</h4>
                  <p className="text-4xl font-bold text-green-600">{cfmResult.toLocaleString()} CFM</p>
                  <p className="text-sm text-gray-600 mt-2">Cubic Feet per Minute</p>
                </div>
              )}
            </div>

            <div className="mt-8 bg-blue-50 border-l-4 border-blue-400 p-4 rounded-r-lg">
              <p className="text-sm text-blue-800">
                <strong>Note:</strong> Standard residential systems require 400 CFM per ton. High-efficiency or special applications may require 350-450 CFM per ton. Always verify with manufacturer specifications.
              </p>
            </div>
          </div>
        )}

        {/* Duct Size Calculator */}
        {calculatorType === 'duct-size' && (
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Duct Size Calculator</h2>
            <p className="text-gray-600 mb-6">Calculate proper duct diameter based on CFM and velocity</p>

            <div className="max-w-2xl">
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Airflow (CFM)
                  </label>
                  <input
                    type="number"
                    value={ductCFM}
                    onChange={(e) => setDuctCFM(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder="e.g., 800"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Air Velocity (FPM)
                  </label>
                  <select
                    value={ductVelocity}
                    onChange={(e) => setDuctVelocity(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="600">600 FPM (Quiet - Bedroom)</option>
                    <option value="700">700 FPM (Residential)</option>
                    <option value="800">800 FPM (Standard)</option>
                    <option value="900">900 FPM (Commercial)</option>
                    <option value="1000">1000 FPM (High velocity)</option>
                  </select>
                </div>
              </div>

              <button
                onClick={calculateDuctSize}
                className="w-full px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                Calculate Duct Size
              </button>

              {ductResult && (
                <div className="mt-6 grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg border-2 border-purple-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Round Duct</h4>
                    <p className="text-4xl font-bold text-purple-600">{ductResult.round}"</p>
                    <p className="text-sm text-gray-600 mt-2">Diameter</p>
                  </div>

                  <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Rectangular Duct</h4>
                    <p className="text-3xl font-bold text-blue-600">{ductResult.rectangular}</p>
                    <p className="text-sm text-gray-600 mt-2">Width × Height (approx)</p>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 bg-gray-50 rounded-lg p-6">
              <h4 className="font-semibold text-gray-900 mb-3">Recommended Air Velocities</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Main Trunk (Supply)</span>
                  <span className="font-medium">700-900 FPM</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Branch Ducts</span>
                  <span className="font-medium">500-700 FPM</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Return Air</span>
                  <span className="font-medium">600-800 FPM</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700">Quiet Zones (Bedrooms)</span>
                  <span className="font-medium">400-600 FPM</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* General Tips */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Sizing Guidelines</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>Rule of Thumb:</strong> 20-25 BTU per square foot</p>
              <p><strong>Climate Adjustment:</strong> Add 10% for hot climates, subtract 10% for cold</p>
              <p><strong>Ceiling Height:</strong> Add 10% for every foot above 8 feet</p>
              <p><strong>Kitchen:</strong> Add 1,200 BTU for kitchen area</p>
            </div>
            <div className="space-y-3 text-sm text-gray-700">
              <p><strong>Occupants:</strong> Add 600 BTU per person above 2</p>
              <p><strong>Windows:</strong> Add 1,000 BTU per large window facing south/west</p>
              <p><strong>Safety Factor:</strong> Add 10% for uncertainties</p>
              <p><strong>Don&apos;t Oversize:</strong> Bigger is not always better - causes short cycling</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
