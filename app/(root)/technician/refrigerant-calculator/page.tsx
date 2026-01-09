'use client';

import { useState } from 'react';
import Link from 'next/link';

type RefrigerantType = 'R-410A' | 'R-22' | 'R-134a' | 'R-407C' | 'R-32';
type CalculationType = 'charge' | 'superheat' | 'subcooling' | 'pressure';

export default function RefrigerantCalculatorPage() {
  const [calculationType, setCalculationType] = useState<CalculationType>('charge');
  const [refrigerantType, setRefrigerantType] = useState<RefrigerantType>('R-410A');
  
  // Charge Calculator States
  const [systemTonnage, setSystemTonnage] = useState<string>('');
  const [lineSetLength, setLineSetLength] = useState<string>('');
  const [lineSizeLiquid, setLineSizeLiquid] = useState<string>('3/8');
  const [lineSizeSuction, setLineSizeSuction] = useState<string>('3/4');
  const [chargeResult, setChargeResult] = useState<number | null>(null);
  
  // Superheat Calculator States
  const [suctionTemp, setSuctionTemp] = useState<string>('');
  const [suctionPressure, setSuctionPressure] = useState<string>('');
  const [superheatResult, setSuperheatResult] = useState<number | null>(null);
  const [evaporationTemp, setEvaporationTemp] = useState<number | null>(null);
  
  // Subcooling Calculator States
  const [liquidLineTemp, setLiquidLineTemp] = useState<string>('');
  const [liquidPressure, setLiquidPressure] = useState<string>('');
  const [subcoolingResult, setSubcoolingResult] = useState<number | null>(null);
  const [condensingTemp, setCondensingTemp] = useState<number | null>(null);
  
  // Pressure-Temperature Conversion States
  const [inputValue, setInputValue] = useState<string>('');
  const [conversionMode, setConversionMode] = useState<'temp-to-pressure' | 'pressure-to-temp'>('temp-to-pressure');
  const [conversionResult, setConversionResult] = useState<number | null>(null);

  // Temperature-Pressure tables for different refrigerants
  const tempPressureTables: Record<RefrigerantType, { temp: number; pressure: number }[]> = {
    'R-410A': [
      { temp: 40, pressure: 143 },
      { temp: 45, pressure: 156 },
      { temp: 50, pressure: 170 },
      { temp: 55, pressure: 185 },
      { temp: 60, pressure: 201 },
      { temp: 65, pressure: 217 },
      { temp: 70, pressure: 235 },
      { temp: 75, pressure: 253 },
      { temp: 80, pressure: 273 },
      { temp: 85, pressure: 293 },
      { temp: 90, pressure: 315 },
      { temp: 95, pressure: 337 },
      { temp: 100, pressure: 361 },
      { temp: 105, pressure: 386 },
      { temp: 110, pressure: 412 },
      { temp: 115, pressure: 439 },
      { temp: 120, pressure: 468 },
    ],
    'R-22': [
      { temp: 40, pressure: 68 },
      { temp: 45, pressure: 76 },
      { temp: 50, pressure: 84 },
      { temp: 55, pressure: 92 },
      { temp: 60, pressure: 102 },
      { temp: 65, pressure: 111 },
      { temp: 70, pressure: 122 },
      { temp: 75, pressure: 132 },
      { temp: 80, pressure: 144 },
      { temp: 85, pressure: 156 },
      { temp: 90, pressure: 169 },
      { temp: 95, pressure: 183 },
      { temp: 100, pressure: 197 },
      { temp: 105, pressure: 212 },
      { temp: 110, pressure: 227 },
      { temp: 115, pressure: 244 },
      { temp: 120, pressure: 261 },
    ],
    'R-134a': [
      { temp: 40, pressure: 51 },
      { temp: 45, pressure: 57 },
      { temp: 50, pressure: 64 },
      { temp: 55, pressure: 71 },
      { temp: 60, pressure: 79 },
      { temp: 65, pressure: 87 },
      { temp: 70, pressure: 96 },
      { temp: 75, pressure: 105 },
      { temp: 80, pressure: 114 },
      { temp: 85, pressure: 125 },
      { temp: 90, pressure: 135 },
      { temp: 95, pressure: 147 },
      { temp: 100, pressure: 159 },
      { temp: 105, pressure: 172 },
      { temp: 110, pressure: 185 },
      { temp: 115, pressure: 199 },
      { temp: 120, pressure: 214 },
    ],
    'R-407C': [
      { temp: 40, pressure: 70 },
      { temp: 45, pressure: 78 },
      { temp: 50, pressure: 87 },
      { temp: 55, pressure: 96 },
      { temp: 60, pressure: 106 },
      { temp: 65, pressure: 117 },
      { temp: 70, pressure: 128 },
      { temp: 75, pressure: 140 },
      { temp: 80, pressure: 153 },
      { temp: 85, pressure: 166 },
      { temp: 90, pressure: 181 },
      { temp: 95, pressure: 196 },
      { temp: 100, pressure: 212 },
      { temp: 105, pressure: 229 },
      { temp: 110, pressure: 247 },
      { temp: 115, pressure: 265 },
      { temp: 120, pressure: 285 },
    ],
    'R-32': [
      { temp: 40, pressure: 107 },
      { temp: 45, pressure: 118 },
      { temp: 50, pressure: 130 },
      { temp: 55, pressure: 143 },
      { temp: 60, pressure: 157 },
      { temp: 65, pressure: 172 },
      { temp: 70, pressure: 188 },
      { temp: 75, pressure: 205 },
      { temp: 80, pressure: 223 },
      { temp: 85, pressure: 242 },
      { temp: 90, pressure: 262 },
      { temp: 95, pressure: 283 },
      { temp: 100, pressure: 306 },
      { temp: 105, pressure: 329 },
      { temp: 110, pressure: 354 },
      { temp: 115, pressure: 380 },
      { temp: 120, pressure: 407 },
    ],
  };

  // Interpolate pressure from temperature
  const getPressureFromTemp = (temp: number, refrigerant: RefrigerantType): number => {
    const table = tempPressureTables[refrigerant];
    
    // Find surrounding points
    for (let i = 0; i < table.length - 1; i++) {
      if (temp >= table[i].temp && temp <= table[i + 1].temp) {
        // Linear interpolation
        const ratio = (temp - table[i].temp) / (table[i + 1].temp - table[i].temp);
        return table[i].pressure + ratio * (table[i + 1].pressure - table[i].pressure);
      }
    }
    
    // Extrapolate if outside range
    if (temp < table[0].temp) return table[0].pressure;
    return table[table.length - 1].pressure;
  };

  // Interpolate temperature from pressure
  const getTempFromPressure = (pressure: number, refrigerant: RefrigerantType): number => {
    const table = tempPressureTables[refrigerant];
    
    // Find surrounding points
    for (let i = 0; i < table.length - 1; i++) {
      if (pressure >= table[i].pressure && pressure <= table[i + 1].pressure) {
        // Linear interpolation
        const ratio = (pressure - table[i].pressure) / (table[i + 1].pressure - table[i].pressure);
        return table[i].temp + ratio * (table[i + 1].temp - table[i].temp);
      }
    }
    
    // Extrapolate if outside range
    if (pressure < table[0].pressure) return table[0].temp;
    return table[table.length - 1].temp;
  };

  const calculateCharge = () => {
    const tonnage = parseFloat(systemTonnage);
    const length = parseFloat(lineSetLength);
    
    if (isNaN(tonnage) || isNaN(length)) {
      alert('Please enter valid numbers');
      return;
    }

    // Base charge per ton (varies by refrigerant)
    const baseChargePerTon: Record<RefrigerantType, number> = {
      'R-410A': 2.5, // lbs per ton
      'R-22': 2.25,
      'R-134a': 2.0,
      'R-407C': 2.4,
      'R-32': 2.3,
    };

    // Additional charge per foot of line set
    const additionalChargePerFoot: Record<string, number> = {
      '1/4-1/2': 0.02,
      '3/8-3/4': 0.06,
      '1/2-7/8': 0.10,
      '5/8-1-1/8': 0.15,
    };

    const lineSetKey = `${lineSizeLiquid}-${lineSizeSuction}`;
    const baseCharge = tonnage * baseChargePerTon[refrigerantType];
    const lineSetCharge = length * (additionalChargePerFoot[lineSetKey] || 0.06);
    
    setChargeResult(Math.round((baseCharge + lineSetCharge) * 100) / 100);
  };

  const calculateSuperheat = () => {
    const suctionT = parseFloat(suctionTemp);
    const suctionP = parseFloat(suctionPressure);
    
    if (isNaN(suctionT) || isNaN(suctionP)) {
      alert('Please enter valid numbers');
      return;
    }

    const evapTemp = getTempFromPressure(suctionP, refrigerantType);
    const superheat = suctionT - evapTemp;
    
    setEvaporationTemp(Math.round(evapTemp * 10) / 10);
    setSuperheatResult(Math.round(superheat * 10) / 10);
  };

  const calculateSubcooling = () => {
    const liquidT = parseFloat(liquidLineTemp);
    const liquidP = parseFloat(liquidPressure);
    
    if (isNaN(liquidT) || isNaN(liquidP)) {
      alert('Please enter valid numbers');
      return;
    }

    const condTemp = getTempFromPressure(liquidP, refrigerantType);
    const subcooling = condTemp - liquidT;
    
    setCondensingTemp(Math.round(condTemp * 10) / 10);
    setSubcoolingResult(Math.round(subcooling * 10) / 10);
  };

  const convertPressureTemp = () => {
    const value = parseFloat(inputValue);
    
    if (isNaN(value)) {
      alert('Please enter a valid number');
      return;
    }

    if (conversionMode === 'temp-to-pressure') {
      const pressure = getPressureFromTemp(value, refrigerantType);
      setConversionResult(Math.round(pressure * 10) / 10);
    } else {
      const temp = getTempFromPressure(value, refrigerantType);
      setConversionResult(Math.round(temp * 10) / 10);
    }
  };

  const getSuperheatStatus = (superheat: number | null) => {
    if (superheat === null) return null;
    
    if (superheat < 5) return { status: 'Low', color: 'text-blue-600', bg: 'bg-blue-100', message: 'System may be overcharged or TXV issue' };
    if (superheat <= 15) return { status: 'Normal', color: 'text-green-600', bg: 'bg-green-100', message: 'Superheat is within normal range' };
    if (superheat <= 25) return { status: 'High', color: 'text-orange-600', bg: 'bg-orange-100', message: 'System may be undercharged' };
    return { status: 'Critical', color: 'text-red-600', bg: 'bg-red-100', message: 'System is severely undercharged' };
  };

  const getSubcoolingStatus = (subcooling: number | null) => {
    if (subcooling === null) return null;
    
    if (subcooling < 5) return { status: 'Low', color: 'text-blue-600', bg: 'bg-blue-100', message: 'System may be undercharged' };
    if (subcooling <= 15) return { status: 'Normal', color: 'text-green-600', bg: 'bg-green-100', message: 'Subcooling is within normal range' };
    if (subcooling <= 20) return { status: 'High', color: 'text-orange-600', bg: 'bg-orange-100', message: 'System may be overcharged' };
    return { status: 'Critical', color: 'text-red-600', bg: 'bg-red-100', message: 'System is severely overcharged' };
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
          <h1 className="text-4xl font-bold mb-2">Refrigerant Calculator</h1>
          <p className="text-blue-100">Professional HVAC refrigerant calculation tools</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Refrigerant Type Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select Refrigerant Type
          </label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {(['R-410A', 'R-22', 'R-134a', 'R-407C', 'R-32'] as RefrigerantType[]).map((type) => (
              <button
                key={type}
                onClick={() => setRefrigerantType(type)}
                className={`py-3 px-4 rounded-lg font-medium transition-all ${
                  refrigerantType === type
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Calculator Type Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              <button
                onClick={() => setCalculationType('charge')}
                className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  calculationType === 'charge'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                System Charge
              </button>
              <button
                onClick={() => setCalculationType('superheat')}
                className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  calculationType === 'superheat'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Superheat
              </button>
              <button
                onClick={() => setCalculationType('subcooling')}
                className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  calculationType === 'subcooling'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Subcooling
              </button>
              <button
                onClick={() => setCalculationType('pressure')}
                className={`px-6 py-4 font-medium whitespace-nowrap border-b-2 transition-colors ${
                  calculationType === 'pressure'
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Pressure/Temp Conversion
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* System Charge Calculator */}
            {calculationType === 'charge' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Calculate System Refrigerant Charge</h3>
                <p className="text-gray-600">Estimate the total refrigerant charge needed for your system</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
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
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Line Set Length (feet)
                    </label>
                    <input
                      type="number"
                      value={lineSetLength}
                      onChange={(e) => setLineSetLength(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 25"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Liquid Line Size (inches)
                    </label>
                    <select
                      value={lineSizeLiquid}
                      onChange={(e) => setLineSizeLiquid(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="1/4">1/4"</option>
                      <option value="3/8">3/8"</option>
                      <option value="1/2">1/2"</option>
                      <option value="5/8">5/8"</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Suction Line Size (inches)
                    </label>
                    <select
                      value={lineSizeSuction}
                      onChange={(e) => setLineSizeSuction(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="1/2">1/2"</option>
                      <option value="3/4">3/4"</option>
                      <option value="7/8">7/8"</option>
                      <option value="1-1/8">1-1/8"</option>
                    </select>
                  </div>
                </div>

                <button
                  onClick={calculateCharge}
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Calculate Charge
                </button>

                {chargeResult !== null && (
                  <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">Estimated Refrigerant Charge</h4>
                    <p className="text-4xl font-bold text-blue-600 mb-2">{chargeResult} lbs</p>
                    <p className="text-sm text-gray-600">
                      This is an estimate. Always verify with manufacturer specifications and adjust based on actual system performance.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Superheat Calculator */}
            {calculationType === 'superheat' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Calculate Superheat</h3>
                <p className="text-gray-600">Measure suction line temperature and pressure to determine superheat</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Suction Line Temperature (°F)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={suctionTemp}
                      onChange={(e) => setSuctionTemp(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 55.5"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Suction Pressure (PSIG)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={suctionPressure}
                      onChange={(e) => setSuctionPressure(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 118"
                    />
                  </div>
                </div>

                <button
                  onClick={calculateSuperheat}
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Calculate Superheat
                </button>

                {superheatResult !== null && (
                  <div className="mt-6 space-y-4">
                    <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Evaporation Temperature</p>
                          <p className="text-2xl font-bold text-gray-900">{evaporationTemp}°F</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Superheat</p>
                          <p className="text-4xl font-bold text-blue-600">{superheatResult}°F</p>
                        </div>
                      </div>
                    </div>

                    {getSuperheatStatus(superheatResult) && (
                      <div className={`p-6 rounded-lg border-2 ${getSuperheatStatus(superheatResult)!.bg} border-current`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">Status</h4>
                          <span className={`px-4 py-1 rounded-full text-sm font-bold ${getSuperheatStatus(superheatResult)!.color} bg-white`}>
                            {getSuperheatStatus(superheatResult)!.status}
                          </span>
                        </div>
                        <p className={`${getSuperheatStatus(superheatResult)!.color} font-medium`}>
                          {getSuperheatStatus(superheatResult)!.message}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          Normal superheat range: 8-15°F for fixed orifice, 5-10°F for TXV systems
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Subcooling Calculator */}
            {calculationType === 'subcooling' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Calculate Subcooling</h3>
                <p className="text-gray-600">Measure liquid line temperature and pressure to determine subcooling</p>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Liquid Line Temperature (°F)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={liquidLineTemp}
                      onChange={(e) => setLiquidLineTemp(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 95.5"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Liquid Line Pressure (PSIG)
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      value={liquidPressure}
                      onChange={(e) => setLiquidPressure(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                      placeholder="e.g., 315"
                    />
                  </div>
                </div>

                <button
                  onClick={calculateSubcooling}
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Calculate Subcooling
                </button>

                {subcoolingResult !== null && (
                  <div className="mt-6 space-y-4">
                    <div className="p-6 bg-gray-50 rounded-lg border border-gray-200">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Condensing Temperature</p>
                          <p className="text-2xl font-bold text-gray-900">{condensingTemp}°F</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">Subcooling</p>
                          <p className="text-4xl font-bold text-blue-600">{subcoolingResult}°F</p>
                        </div>
                      </div>
                    </div>

                    {getSubcoolingStatus(subcoolingResult) && (
                      <div className={`p-6 rounded-lg border-2 ${getSubcoolingStatus(subcoolingResult)!.bg} border-current`}>
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">Status</h4>
                          <span className={`px-4 py-1 rounded-full text-sm font-bold ${getSubcoolingStatus(subcoolingResult)!.color} bg-white`}>
                            {getSubcoolingStatus(subcoolingResult)!.status}
                          </span>
                        </div>
                        <p className={`${getSubcoolingStatus(subcoolingResult)!.color} font-medium`}>
                          {getSubcoolingStatus(subcoolingResult)!.message}
                        </p>
                        <p className="text-sm text-gray-600 mt-2">
                          Normal subcooling range: 8-12°F for most systems
                        </p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* Pressure-Temperature Conversion */}
            {calculationType === 'pressure' && (
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900">Pressure/Temperature Conversion</h3>
                <p className="text-gray-600">Convert between saturation temperature and pressure</p>
                
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Conversion Mode
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setConversionMode('temp-to-pressure')}
                      className={`py-3 px-4 rounded-lg font-medium transition-all ${
                        conversionMode === 'temp-to-pressure'
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Temperature → Pressure
                    </button>
                    <button
                      onClick={() => setConversionMode('pressure-to-temp')}
                      className={`py-3 px-4 rounded-lg font-medium transition-all ${
                        conversionMode === 'pressure-to-temp'
                          ? 'bg-blue-600 text-white shadow-lg'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      Pressure → Temperature
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    {conversionMode === 'temp-to-pressure' ? 'Temperature (°F)' : 'Pressure (PSIG)'}
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    placeholder={conversionMode === 'temp-to-pressure' ? 'e.g., 85' : 'e.g., 293'}
                  />
                </div>

                <button
                  onClick={convertPressureTemp}
                  className="w-full md:w-auto px-8 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Convert
                </button>

                {conversionResult !== null && (
                  <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
                    <h4 className="text-lg font-semibold text-gray-900 mb-2">
                      {conversionMode === 'temp-to-pressure' ? 'Saturation Pressure' : 'Saturation Temperature'}
                    </h4>
                    <p className="text-4xl font-bold text-blue-600">
                      {conversionResult} {conversionMode === 'temp-to-pressure' ? 'PSIG' : '°F'}
                    </p>
                  </div>
                )}

                {/* Quick Reference Table */}
                <div className="mt-8 p-6 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Quick Reference: {refrigerantType}</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-2 px-3">Temp (°F)</th>
                          <th className="text-right py-2 px-3">Pressure (PSIG)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tempPressureTables[refrigerantType].map((row, index) => (
                          <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="py-2 px-3">{row.temp}°F</td>
                            <td className="text-right py-2 px-3 font-medium">{row.pressure} PSI</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">💡 Pro Tips</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>• Always allow the system to run for at least 15 minutes before taking measurements</p>
            <p>• Ensure ambient conditions are stable (outdoor temp above 65°F for accurate readings)</p>
            <p>• Use calibrated gauges and thermometers for accurate measurements</p>
            <p>• Check manufacturer specifications for target superheat and subcooling values</p>
            <p>• Both superheat and subcooling should be checked together for accurate diagnosis</p>
            <p>• Low superheat + high subcooling = overcharged system</p>
            <p>• High superheat + low subcooling = undercharged system</p>
          </div>
        </div>
      </div>
    </div>
  );
}
