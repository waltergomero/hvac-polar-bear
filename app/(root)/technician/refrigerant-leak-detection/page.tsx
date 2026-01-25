'use client';

import { useState } from 'react';
import Link from 'next/link';

type DetectionMethod = {
  name: string;
  description: string;
  accuracy: 'Low' | 'Medium' | 'High' | 'Very High';
  cost: 'Low' | 'Medium' | 'High';
  steps: string[];
  pros: string[];
  cons: string[];
};

export default function RefrigerantLeakDetectionPage() {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const detectionMethods: DetectionMethod[] = [
    {
      name: 'Electronic Leak Detector',
      description: 'Handheld device that detects refrigerant molecules in the air',
      accuracy: 'Very High',
      cost: 'High',
      steps: [
        'Calibrate detector according to manufacturer instructions',
        'Set sensitivity to appropriate level for refrigerant type',
        'Move probe slowly (1 inch per second) around suspected areas',
        'Listen for audible alerts or watch visual indicators',
        'When leak is detected, narrow down exact location',
        'Verify leak location with secondary method'
      ],
      pros: [
        'Detects very small leaks (0.1 oz/year)',
        'Works in hard-to-reach areas',
        'Fast and efficient',
        'Works with all refrigerant types'
      ],
      cons: [
        'Expensive equipment ($200-$1000)',
        'Requires calibration',
        'Can give false positives in windy conditions',
        'Battery dependent'
      ]
    },
    {
      name: 'UV Dye Method',
      description: 'Fluorescent dye injected into system that glows under UV light',
      accuracy: 'High',
      cost: 'Medium',
      steps: [
        'Inject appropriate amount of UV dye into system',
        'Run system for 15-30 minutes to circulate dye',
        'Turn off all lights in work area',
        'Use UV flashlight to scan all components',
        'Look for bright yellow-green fluorescence',
        'Mark leak locations for repair',
        'Clean up any dye residue'
      ],
      pros: [
        'Pinpoints exact leak location',
        'Works for slow leaks',
        'Dye remains in system for future detection',
        'Visual confirmation of leak'
      ],
      cons: [
        'Requires system to run',
        'Takes time for dye to reach leak',
        'UV light needed',
        'May not work on certain surfaces'
      ]
    },
    {
      name: 'Soap Bubble Test',
      description: 'Apply soap solution to suspected areas and look for bubbles',
      accuracy: 'Medium',
      cost: 'Low',
      steps: [
        'Mix dish soap with water (or use commercial leak detector)',
        'Apply solution to suspected leak areas with spray bottle or brush',
        'Watch for bubble formation',
        'Large leaks show immediate bubbling',
        'Small leaks may take 30-60 seconds',
        'Mark confirmed leak locations'
      ],
      pros: [
        'Very inexpensive',
        'No special equipment needed',
        'Good for accessible joints and fittings',
        'Immediate visual confirmation'
      ],
      cons: [
        'Only works on accessible areas',
        'Not effective for very small leaks',
        'Can be messy',
        'Doesn\'t work on vertical surfaces well'
      ]
    },
    {
      name: 'Ultrasonic Leak Detector',
      description: 'Detects high-frequency sound of escaping refrigerant',
      accuracy: 'High',
      cost: 'High',
      steps: [
        'Turn on ultrasonic detector and adjust sensitivity',
        'Use headphones for better sound detection',
        'Scan around system components',
        'Listen for high-pitched hissing sound',
        'Use directional probe to pinpoint leak',
        'Verify with secondary method'
      ],
      pros: [
        'Works in noisy environments',
        'Finds larger leaks quickly',
        'Can detect leaks through insulation',
        'No consumables needed'
      ],
      cons: [
        'Expensive ($500-$2000)',
        'Less effective for very small leaks',
        'Requires training to use effectively',
        'Background ultrasonic noise can interfere'
      ]
    },
    {
      name: 'Nitrogen Pressure Test',
      description: 'Pressurize system with nitrogen and monitor pressure drop',
      accuracy: 'High',
      cost: 'Low',
      steps: [
        'Recover all refrigerant from system',
        'Connect nitrogen tank with regulator',
        'Pressurize system to 150-250 PSI (follow manufacturer specs)',
        'Isolate system and monitor pressure gauge',
        'If pressure drops, leak exists',
        'Use soap bubbles or electronic detector to locate',
        'Never exceed maximum test pressure'
      ],
      pros: [
        'Confirms presence of leak definitively',
        'Safe for system testing',
        'Inexpensive nitrogen',
        'Industry standard practice'
      ],
      cons: [
        'Requires refrigerant recovery first',
        'Time consuming',
        'Doesn\'t pinpoint leak location alone',
        'System must be isolated'
      ]
    },
    {
      name: 'Visual Inspection',
      description: 'Look for physical signs of refrigerant leaks',
      accuracy: 'Low',
      cost: 'Low',
      steps: [
        'Inspect all joints, fittings, and connections',
        'Look for oil residue or stains (refrigerant carries oil)',
        'Check for frost or ice buildup on lines',
        'Examine coils for corrosion or damage',
        'Look for discoloration around leak areas',
        'Check service valves and caps'
      ],
      pros: [
        'No equipment needed',
        'Can identify obvious leaks quickly',
        'Good first step in diagnosis',
        'May reveal other system issues'
      ],
      cons: [
        'Cannot detect all leaks',
        'Not accurate for small leaks',
        'Easy to miss hidden leaks',
        'Requires experience to interpret signs'
      ]
    }
  ];

  const commonLeakLocations = [
    {
      location: 'Schrader Valve Cores',
      likelihood: 'Very Common',
      description: 'Service port valves can wear out or become loose',
      checkMethod: 'Soap bubbles or electronic detector around valve stems'
    },
    {
      location: 'Flare Fittings',
      likelihood: 'Very Common',
      description: 'Improper installation or vibration can cause leaks',
      checkMethod: 'Inspect all flare connections, especially at condensing unit'
    },
    {
      location: 'Brazed Joints',
      likelihood: 'Common',
      description: 'Poor brazing or stress cracks over time',
      checkMethod: 'Check all brazed connections, especially at coil connections'
    },
    {
      location: 'Evaporator Coil',
      likelihood: 'Common',
      description: 'Corrosion from condensate or physical damage',
      checkMethod: 'UV dye or electronic detector, check drain pan for oil'
    },
    {
      location: 'Condenser Coil',
      likelihood: 'Common',
      description: 'Physical damage, corrosion, or manufacturing defects',
      checkMethod: 'Visual inspection and electronic detector on outdoor unit'
    },
    {
      location: 'Service Valves',
      likelihood: 'Moderate',
      description: 'Valve stems, packing, or cores can fail',
      checkMethod: 'Soap bubbles around valve body and stem'
    },
    {
      location: 'Line Set Connections',
      likelihood: 'Moderate',
      description: 'Connections at air handler and condensing unit',
      checkMethod: 'Electronic detector and soap bubbles at all connections'
    },
    {
      location: 'Accumulator/Receiver',
      likelihood: 'Low',
      description: 'Welds or physical damage',
      checkMethod: 'Visual inspection and electronic detector'
    }
  ];

  const safetyPrecautions = [
    'Always wear safety glasses when working with pressurized systems',
    'Work in well-ventilated areas - refrigerant displaces oxygen',
    'Never exceed manufacturer maximum test pressures',
    'Use proper refrigerant recovery equipment - never vent to atmosphere',
    'Be aware of refrigerant toxicity and regulations (EPA Section 608)',
    'Keep UV dye away from eyes - wear protective eyewear',
    'Ensure nitrogen regulator is properly set - over-pressurization can damage system',
    'Have proper ventilation when using electronic leak detectors'
  ];

  const getLikelihoodColor = (likelihood: string) => {
    switch (likelihood) {
      case 'Very Common': return 'bg-red-100 text-red-800 border-red-300';
      case 'Common': return 'bg-orange-100 text-orange-800 border-orange-300';
      case 'Moderate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'Low': return 'bg-green-100 text-green-800 border-green-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const getAccuracyColor = (accuracy: string) => {
    switch (accuracy) {
      case 'Very High': return 'text-green-600';
      case 'High': return 'text-blue-600';
      case 'Medium': return 'text-yellow-600';
      case 'Low': return 'text-orange-600';
      default: return 'text-gray-600';
    }
  };

  const selectedMethodData = selectedMethod 
    ? detectionMethods.find(m => m.name === selectedMethod)
    : null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-600 text-white py-8">
        <div className="container mx-auto px-4">
          <Link href="/technician" className="text-blue-100 hover:text-white mb-2 inline-flex items-center">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Technician Portal
          </Link>
          <h1 className="text-4xl font-bold mb-2">Refrigerant Leak Detection</h1>
          <p className="text-blue-100">Professional methods and procedures for identifying refrigerant leaks</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Safety Warning */}
        <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg mb-8">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="text-lg font-bold text-red-900 mb-2">Safety First</h3>
              <ul className="text-red-800 text-sm space-y-1">
                {safetyPrecautions.map((precaution, index) => (
                  <li key={index}>• {precaution}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Detection Methods */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Leak Detection Methods</h2>
          <p className="text-gray-600 mb-6">Select a method to view detailed procedures and information.</p>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {detectionMethods.map((method, index) => (
              <button
                key={index}
                onClick={() => setSelectedMethod(method.name)}
                className={`border-2 rounded-lg p-6 text-left transition-all hover:shadow-lg ${
                  selectedMethod === method.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-blue-300'
                }`}
              >
                <h3 className="font-bold text-gray-900 mb-2">{method.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{method.description}</p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <span className={`px-2 py-1 rounded font-medium ${getAccuracyColor(method.accuracy)}`}>
                    {method.accuracy} Accuracy
                  </span>
                  <span className="px-2 py-1 rounded bg-gray-100 text-gray-700 font-medium">
                    {method.cost} Cost
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Method Details */}
        {selectedMethodData && (
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">{selectedMethodData.name} - Detailed Guide</h2>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-bold text-gray-900 mb-3">Step-by-Step Procedure</h3>
                <ol className="space-y-2">
                  {selectedMethodData.steps.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3">
                        {index + 1}
                      </span>
                      <span className="text-gray-700 pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Advantages</h3>
                  <ul className="space-y-2">
                    {selectedMethodData.pros.map((pro, index) => (
                      <li key={index} className="flex items-start text-green-700">
                        <svg className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {pro}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-gray-900 mb-3">Limitations</h3>
                  <ul className="space-y-2">
                    {selectedMethodData.cons.map((con, index) => (
                      <li key={index} className="flex items-start text-orange-700">
                        <svg className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {con}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Common Leak Locations */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Common Leak Locations</h2>
          <p className="text-gray-600 mb-6">Check these areas first when searching for refrigerant leaks.</p>
          
          <div className="grid md:grid-cols-2 gap-4">
            {commonLeakLocations.map((location, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-900">{location.location}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium border ${getLikelihoodColor(location.likelihood)}`}>
                    {location.likelihood}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{location.description}</p>
                <p className="text-sm text-blue-600 font-medium">
                  <svg className="w-4 h-4 inline mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  {location.checkMethod}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Best Practices */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Best Practices</h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border-l-4 border-blue-600 bg-blue-50 p-4 rounded-r-lg">
              <h3 className="font-bold text-gray-900 mb-3">Recommended Approach</h3>
              <ol className="space-y-2 text-gray-700 text-sm">
                <li>1. Start with visual inspection for obvious leaks</li>
                <li>2. Use electronic detector for comprehensive scan</li>
                <li>3. Confirm suspected leaks with soap bubble test</li>
                <li>4. Consider UV dye for difficult-to-find leaks</li>
                <li>5. Use nitrogen pressure test to verify repair</li>
              </ol>
            </div>

            <div className="border-l-4 border-green-600 bg-green-50 p-4 rounded-r-lg">
              <h3 className="font-bold text-gray-900 mb-3">EPA Compliance</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li>• Must have EPA 608 certification to handle refrigerants</li>
                <li>• Always use approved recovery equipment</li>
                <li>• Never intentionally vent refrigerant to atmosphere</li>
                <li>• Document all refrigerant additions and recovery</li>
                <li>• Follow proper disposal procedures for contaminated refrigerant</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
