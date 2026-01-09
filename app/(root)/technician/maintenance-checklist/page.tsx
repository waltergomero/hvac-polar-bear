'use client';

import { useState } from 'react';
import Link from 'next/link';

type ChecklistType = 'spring' | 'fall' | 'monthly' | 'annual' | 'startup' | 'preventive';
type SeasonType = 'cooling' | 'heating';

interface ChecklistItem {
  id: string;
  task: string;
  category: string;
  details: string;
  tools?: string[];
  safetyNote?: string;
  frequency?: string;
}

export default function MaintenanceChecklistPage() {
  const [checklistType, setChecklistType] = useState<ChecklistType>('spring');
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());
  const [showDetails, setShowDetails] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    const newCompleted = new Set(completedItems);
    if (newCompleted.has(id)) {
      newCompleted.delete(id);
    } else {
      newCompleted.add(id);
    }
    setCompletedItems(newCompleted);
  };

  const resetChecklist = () => {
    setCompletedItems(new Set());
  };

  const springCoolingChecklist: ChecklistItem[] = [
    {
      id: 'spring-1',
      task: 'Turn off power at disconnect and breaker',
      category: 'Safety',
      details: 'Always de-energize the system before performing maintenance. Lockout/tagout procedures should be followed.',
      safetyNote: 'Verify power is off with voltage tester before proceeding',
    },
    {
      id: 'spring-2',
      task: 'Replace or clean air filter',
      category: 'Indoor Unit',
      details: 'Check filter type and MERV rating. Replace disposable filters or clean washable filters with mild soap and water.',
      tools: ['Screwdriver (if needed)'],
      frequency: 'Every 1-3 months during operation',
    },
    {
      id: 'spring-3',
      task: 'Clean indoor evaporator coil',
      category: 'Indoor Unit',
      details: 'Use coil cleaner spray and soft brush. Spray no-rinse coil cleaner, let sit 10 minutes, brush gently, and let drain.',
      tools: ['Coil cleaner', 'Soft brush', 'Shop vacuum'],
    },
    {
      id: 'spring-4',
      task: 'Check evaporator coil drain pan',
      category: 'Indoor Unit',
      details: 'Inspect for standing water, rust, or biological growth. Clean with bleach solution (1 cup bleach to 1 gallon water).',
      tools: ['Flashlight', 'Wet/dry vacuum'],
    },
    {
      id: 'spring-5',
      task: 'Clear condensate drain line',
      category: 'Indoor Unit',
      details: 'Pour 1 cup of bleach/vinegar solution down drain. Use wet/dry vacuum on drain outlet to ensure flow. Check for clogs.',
      tools: ['Wet/dry vacuum', 'Bleach or vinegar', 'Drain snake (if needed)'],
    },
    {
      id: 'spring-6',
      task: 'Inspect blower motor and wheel',
      category: 'Indoor Unit',
      details: 'Check for dust buildup on blower wheel. Clean if necessary. Verify motor rotates freely. Check belt tension if applicable.',
      tools: ['Soft brush', 'Vacuum', 'Belt tension gauge'],
    },
    {
      id: 'spring-7',
      task: 'Test blower amp draw',
      category: 'Indoor Unit',
      details: 'Use clamp meter to measure current draw. Compare to nameplate rating. Should be within 10% of rated FLA.',
      tools: ['Clamp ammeter'],
    },
    {
      id: 'spring-8',
      task: 'Clean outdoor condenser coil',
      category: 'Outdoor Unit',
      details: 'Remove debris from unit. Straighten bent fins. Spray coil from inside out with garden hose or coil cleaner. Avoid high pressure.',
      tools: ['Garden hose', 'Coil cleaner', 'Fin comb', 'Soft brush'],
    },
    {
      id: 'spring-9',
      task: 'Clear area around outdoor unit',
      category: 'Outdoor Unit',
      details: 'Remove vegetation, leaves, debris within 2 feet of unit. Trim grass and shrubs. Ensure 2-3 feet clearance on all sides.',
    },
    {
      id: 'spring-10',
      task: 'Check outdoor fan motor operation',
      category: 'Outdoor Unit',
      details: 'Verify fan spins freely when off. Check for noise or wobble during operation. Lubricate if motor has oil ports (rare on new units).',
      tools: ['Flashlight', 'Motor oil (if applicable)'],
    },
    {
      id: 'spring-11',
      task: 'Inspect compressor',
      category: 'Outdoor Unit',
      details: 'Listen for unusual noises. Check for oil residue indicating leak. Verify compressor starts smoothly without hard starting.',
      safetyNote: 'Do not touch compressor - can be very hot during operation',
    },
    {
      id: 'spring-12',
      task: 'Test capacitors',
      category: 'Electrical',
      details: 'Use capacitor tester to check run and start capacitor values. Replace if reading is more than 10% off rated microfarads.',
      tools: ['Capacitor tester', 'Discharge tool'],
      safetyNote: 'Discharge capacitors before testing - can store lethal voltage',
    },
    {
      id: 'spring-13',
      task: 'Inspect electrical connections',
      category: 'Electrical',
      details: 'Check all wire connections for tightness. Look for discoloration, corrosion, or burning. Tighten loose connections to spec.',
      tools: ['Screwdriver', 'Torque wrench (optional)'],
    },
    {
      id: 'spring-14',
      task: 'Test contactor operation',
      category: 'Electrical',
      details: 'Inspect contacts for pitting or burning. Verify contactor pulls in and releases properly. Check for 24V at coil.',
      tools: ['Multimeter'],
    },
    {
      id: 'spring-15',
      task: 'Measure supply/return temperatures',
      category: 'Performance',
      details: 'Measure supply air temp at register and return air temp. Delta-T should be 15-20°F for cooling mode.',
      tools: ['Thermometer or thermocouple'],
    },
    {
      id: 'spring-16',
      task: 'Check refrigerant pressures',
      category: 'Performance',
      details: 'Connect gauges. Record suction and discharge pressures. Compare to pressure/temp chart for refrigerant type.',
      tools: ['Manifold gauge set', 'Thermometer', 'P-T chart'],
    },
    {
      id: 'spring-17',
      task: 'Calculate superheat',
      category: 'Performance',
      details: 'Measure suction line temp and suction pressure. Convert pressure to saturation temp. Superheat = Line Temp - Sat Temp. Should be 8-12°F for TXV, 20-25°F for fixed orifice.',
      tools: ['Thermometer', 'Manifold gauges', 'P-T chart'],
    },
    {
      id: 'spring-18',
      task: 'Calculate subcooling',
      category: 'Performance',
      details: 'Measure liquid line temp and discharge pressure. Convert pressure to saturation temp. Subcooling = Sat Temp - Line Temp. Should be 10-15°F typically.',
      tools: ['Thermometer', 'Manifold gauges', 'P-T chart'],
    },
    {
      id: 'spring-19',
      task: 'Test thermostat operation',
      category: 'Controls',
      details: 'Verify thermostat controls heating and cooling. Check temperature calibration. Test fan auto/on modes. Verify setpoint accuracy.',
      tools: ['Thermometer'],
    },
    {
      id: 'spring-20',
      task: 'Document findings and recommendations',
      category: 'Documentation',
      details: 'Record all measurements, observations, and repairs. Note any items needing future attention. Provide customer with service report.',
    },
  ];

  const fallHeatingChecklist: ChecklistItem[] = [
    {
      id: 'fall-1',
      task: 'Turn off power at disconnect and breaker',
      category: 'Safety',
      details: 'De-energize system completely. For gas furnaces, also turn off gas supply during inspection.',
      safetyNote: 'Verify power is off with voltage tester',
    },
    {
      id: 'fall-2',
      task: 'Replace or clean air filter',
      category: 'Air Handler',
      details: 'Install new filter before heating season. Check filter slot for air leaks and seal if necessary.',
      tools: ['Screwdriver'],
      frequency: 'Every 1-3 months',
    },
    {
      id: 'fall-3',
      task: 'Inspect heat exchanger (gas furnace)',
      category: 'Furnace',
      details: 'Use flashlight and mirror to inspect for cracks, holes, or corrosion. Look for soot buildup. Check for flame impingement.',
      tools: ['Flashlight', 'Inspection mirror', 'Camera (optional)'],
      safetyNote: 'Cracked heat exchanger = carbon monoxide hazard - tag out immediately',
    },
    {
      id: 'fall-4',
      task: 'Clean burner assembly',
      category: 'Furnace',
      details: 'Remove burners if accessible. Vacuum debris. Check burner ports for blockage. Clean with soft brush or compressed air.',
      tools: ['Vacuum', 'Soft brush', 'Compressed air'],
    },
    {
      id: 'fall-5',
      task: 'Check flame sensor',
      category: 'Furnace',
      details: 'Remove flame sensor rod. Clean with fine emery cloth or steel wool until shiny. Reinstall and verify proper gap (varies by model).',
      tools: ['Emery cloth or steel wool', 'Screwdriver'],
    },
    {
      id: 'fall-6',
      task: 'Inspect igniter or pilot',
      category: 'Furnace',
      details: 'For hot surface igniters: check for cracks (replace if cracked). For pilot lights: verify flame is blue and steady. Clean pilot orifice if needed.',
      tools: ['Flashlight'],
      safetyNote: 'Hot surface igniters are fragile - handle carefully',
    },
    {
      id: 'fall-7',
      task: 'Test gas pressure',
      category: 'Furnace',
      details: 'Connect manometer to gas valve. Check inlet pressure (typically 7" W.C. for natural gas). Check manifold pressure with burners running (typically 3.5" W.C.).',
      tools: ['Manometer', 'Small screwdriver'],
    },
    {
      id: 'fall-8',
      task: 'Verify proper flame characteristics',
      category: 'Furnace',
      details: 'Flames should be blue with minimal yellow tips. Should be steady, not lifting or rolling. Check all burners ignite within 4 seconds.',
      safetyNote: 'Yellow flames indicate incomplete combustion - adjust air shutter or call for service',
    },
    {
      id: 'fall-9',
      task: 'Check venting system',
      category: 'Furnace',
      details: 'Inspect flue pipe for proper pitch, corrosion, or separation. Verify proper clearances to combustibles. Check for blockages.',
      tools: ['Flashlight', 'Mirror'],
    },
    {
      id: 'fall-10',
      task: 'Test induced draft motor',
      category: 'Furnace',
      details: 'Check for proper startup and CFM. Listen for bearing noise. Verify pressure switch operation. Clean blower wheel if necessary.',
      tools: ['Manometer', 'Vacuum'],
    },
    {
      id: 'fall-11',
      task: 'Test safety controls',
      category: 'Safety',
      details: 'Test limit switches, pressure switches, and rollout switches. Verify proper operation and cutoff temperatures/pressures.',
      tools: ['Multimeter'],
    },
    {
      id: 'fall-12',
      task: 'Inspect and clean blower assembly',
      category: 'Air Handler',
      details: 'Remove blower assembly. Clean blower wheel thoroughly. Check motor bearings. Lubricate if oil ports present. Check belt tension.',
      tools: ['Vacuum', 'Brush', 'Motor oil', 'Belt tension gauge'],
    },
    {
      id: 'fall-13',
      task: 'Check electrical connections',
      category: 'Electrical',
      details: 'Inspect all wire connections for tightness and corrosion. Check for signs of overheating. Tighten as needed.',
      tools: ['Screwdriver', 'Multimeter'],
    },
    {
      id: 'fall-14',
      task: 'Test amp draw on blower motor',
      category: 'Electrical',
      details: 'Measure current on all speeds if multi-speed. Compare to nameplate. Should be within 10% of FLA.',
      tools: ['Clamp ammeter'],
    },
    {
      id: 'fall-15',
      task: 'Verify proper airflow',
      category: 'Performance',
      details: 'Measure temperature rise across heat exchanger. Should be within manufacturer specs (typically 40-70°F). Calculate CFM if needed.',
      tools: ['Thermometer', 'Anemometer (optional)'],
    },
    {
      id: 'fall-16',
      task: 'Test for gas leaks',
      category: 'Safety',
      details: 'Use leak detector or soap bubbles to check all gas connections. Check at valve, union, and manifold connections.',
      tools: ['Gas leak detector or soap solution'],
      safetyNote: 'Any gas leak must be repaired immediately',
    },
    {
      id: 'fall-17',
      task: 'Perform combustion analysis',
      category: 'Performance',
      details: 'Use combustion analyzer to measure O2, CO, CO2, and efficiency. Verify safe CO levels (under 100 ppm air-free). Adjust if necessary.',
      tools: ['Combustion analyzer'],
    },
    {
      id: 'fall-18',
      task: 'Check thermostat operation',
      category: 'Controls',
      details: 'Test heat mode, fan operation, and temperature calibration. Verify proper anticipator setting on mechanical stats.',
      tools: ['Thermometer'],
    },
    {
      id: 'fall-19',
      task: 'Inspect condensate drain (90%+ furnaces)',
      category: 'Drainage',
      details: 'Check condensate trap for blockage. Clean or replace if needed. Ensure proper pitch on drain lines. Test condensate pump if equipped.',
      tools: ['Vacuum', 'Vinegar'],
    },
    {
      id: 'fall-20',
      task: 'Document all findings',
      category: 'Documentation',
      details: 'Record all measurements, observations, and repairs performed. Note any safety concerns or future maintenance needs.',
    },
  ];

  const monthlyChecklist: ChecklistItem[] = [
    {
      id: 'monthly-1',
      task: 'Check and replace air filter if needed',
      category: 'Routine',
      details: 'Inspect filter monthly. Replace when visibly dirty or every 1-3 months depending on conditions.',
      frequency: 'Monthly',
    },
    {
      id: 'monthly-2',
      task: 'Clear outdoor unit of debris',
      category: 'Routine',
      details: 'Remove leaves, grass clippings, and other debris from around and on top of outdoor unit.',
      frequency: 'Monthly during operation',
    },
    {
      id: 'monthly-3',
      task: 'Check thermostat operation',
      category: 'Routine',
      details: 'Verify system responds to thermostat commands. Check battery if applicable.',
      frequency: 'Monthly',
    },
    {
      id: 'monthly-4',
      task: 'Listen for unusual noises',
      category: 'Routine',
      details: 'Note any new or unusual sounds from indoor or outdoor units. Investigate grinding, squealing, or rattling.',
      frequency: 'Monthly',
    },
    {
      id: 'monthly-5',
      task: 'Check for water leaks',
      category: 'Routine',
      details: 'Inspect around indoor unit and condensate drain for standing water or moisture.',
      frequency: 'Monthly during cooling season',
    },
    {
      id: 'monthly-6',
      task: 'Verify proper airflow at registers',
      category: 'Routine',
      details: 'Check that all registers have adequate airflow. Ensure none are blocked by furniture.',
      frequency: 'Monthly',
    },
  ];

  const annualChecklist: ChecklistItem[] = [
    {
      id: 'annual-1',
      task: 'Professional system inspection',
      category: 'Professional Service',
      details: 'Schedule certified HVAC technician for comprehensive system inspection and tune-up.',
      frequency: 'Annually (spring for cooling, fall for heating)',
    },
    {
      id: 'annual-2',
      task: 'Complete electrical testing',
      category: 'Professional Service',
      details: 'Test all electrical components including capacitors, contactors, relays, and transformers.',
      frequency: 'Annually',
    },
    {
      id: 'annual-3',
      task: 'Refrigerant charge verification',
      category: 'Professional Service',
      details: 'Check refrigerant pressures, superheat, and subcooling. Add refrigerant if needed and find/repair leaks.',
      frequency: 'Annually',
    },
    {
      id: 'annual-4',
      task: 'Ductwork inspection',
      category: 'Professional Service',
      details: 'Inspect accessible ductwork for leaks, damage, or disconnections. Seal leaks with mastic.',
      frequency: 'Every 2-3 years',
    },
    {
      id: 'annual-5',
      task: 'Deep clean coils',
      category: 'Professional Service',
      details: 'Professionally clean indoor and outdoor coils with appropriate cleaners and techniques.',
      frequency: 'Annually',
    },
    {
      id: 'annual-6',
      task: 'Calibrate thermostat',
      category: 'Professional Service',
      details: 'Verify thermostat accuracy and calibrate or replace if inaccurate.',
      frequency: 'Every 2-3 years',
    },
  ];

  const startupChecklist: ChecklistItem[] = [
    {
      id: 'startup-1',
      task: 'Verify power supply',
      category: 'Initial',
      details: 'Check that correct voltage is present at disconnect. Verify breaker is properly sized.',
      tools: ['Multimeter'],
    },
    {
      id: 'startup-2',
      task: 'Check refrigerant charge',
      category: 'Refrigeration',
      details: 'System should be factory charged or field charged per specifications. Verify proper superheat/subcooling.',
      tools: ['Manifold gauges', 'Thermometer'],
    },
    {
      id: 'startup-3',
      task: 'Verify proper airflow',
      category: 'Airflow',
      details: 'Calculate required CFM (400 per ton). Measure temperature split. Adjust fan speed if needed.',
      tools: ['Anemometer', 'Thermometer'],
    },
    {
      id: 'startup-4',
      task: 'Test all operating modes',
      category: 'Testing',
      details: 'Run system through all modes: heating, cooling, fan only, auto changeover (if applicable).',
    },
    {
      id: 'startup-5',
      task: 'Program thermostat',
      category: 'Controls',
      details: 'Set up thermostat schedule, preferences, and configuration settings per customer requirements.',
    },
    {
      id: 'startup-6',
      task: 'Check drainage',
      category: 'Testing',
      details: 'Pour water in drain pan to verify proper drainage. Check for leaks in condensate piping.',
      tools: ['Water pitcher'],
    },
    {
      id: 'startup-7',
      task: 'Customer orientation',
      category: 'Final',
      details: 'Explain system operation, thermostat use, filter changes, and maintenance requirements to customer.',
    },
    {
      id: 'startup-8',
      task: 'Complete startup paperwork',
      category: 'Final',
      details: 'Fill out manufacturer startup forms, warranty registration, and customer service agreement.',
    },
  ];

  const preventiveChecklist: ChecklistItem[] = [
    {
      id: 'preventive-1',
      task: 'System inspection and cleaning',
      category: 'Comprehensive PM',
      details: 'Complete visual inspection of all components. Clean as necessary. Document condition.',
      frequency: 'Bi-annually',
    },
    {
      id: 'preventive-2',
      task: 'Filter replacement',
      category: 'Comprehensive PM',
      details: 'Replace air filter with correct size and MERV rating. Check filter rack for air leaks.',
      frequency: 'Quarterly or as needed',
    },
    {
      id: 'preventive-3',
      task: 'Coil cleaning',
      category: 'Comprehensive PM',
      details: 'Clean indoor evaporator and outdoor condenser coils. Use appropriate cleaners and techniques.',
      frequency: 'Annually',
    },
    {
      id: 'preventive-4',
      task: 'Electrical testing',
      category: 'Comprehensive PM',
      details: 'Test voltage, amperage, and resistance on all major components. Compare to specifications.',
      tools: ['Multimeter', 'Clamp ammeter', 'Megohmmeter'],
      frequency: 'Bi-annually',
    },
    {
      id: 'preventive-5',
      task: 'Lubrication',
      category: 'Comprehensive PM',
      details: 'Lubricate all motors with oil ports. Check belt tension and alignment. Lubricate bearings if accessible.',
      tools: ['Motor oil', 'Belt tension gauge'],
      frequency: 'Annually',
    },
    {
      id: 'preventive-6',
      task: 'Refrigerant analysis',
      category: 'Comprehensive PM',
      details: 'Check operating pressures, superheat, subcooling. Verify proper charge. Check for leaks.',
      tools: ['Manifold gauges', 'Leak detector', 'Thermometer'],
      frequency: 'Annually',
    },
    {
      id: 'preventive-7',
      task: 'Control verification',
      category: 'Comprehensive PM',
      details: 'Test all safety and operating controls. Verify proper sequence of operation.',
      frequency: 'Bi-annually',
    },
    {
      id: 'preventive-8',
      task: 'Combustion analysis (gas systems)',
      category: 'Comprehensive PM',
      details: 'Perform complete combustion test. Verify safe CO levels and proper efficiency.',
      tools: ['Combustion analyzer'],
      frequency: 'Annually',
    },
  ];

  const getCurrentChecklist = (): ChecklistItem[] => {
    switch (checklistType) {
      case 'spring': return springCoolingChecklist;
      case 'fall': return fallHeatingChecklist;
      case 'monthly': return monthlyChecklist;
      case 'annual': return annualChecklist;
      case 'startup': return startupChecklist;
      case 'preventive': return preventiveChecklist;
      default: return springCoolingChecklist;
    }
  };

  const currentChecklist = getCurrentChecklist();
  const completedCount = Array.from(completedItems).filter(id => 
    currentChecklist.some(item => item.id === id)
  ).length;
  const progressPercentage = currentChecklist.length > 0 
    ? Math.round((completedCount / currentChecklist.length) * 100) 
    : 0;

  // Group by category
  const groupedChecklist = currentChecklist.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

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
          <h1 className="text-4xl font-bold mb-2">HVAC Maintenance Checklists</h1>
          <p className="text-blue-100">Professional step-by-step maintenance procedures</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Checklist Type Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Checklist Type</h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-3">
            <button
              onClick={() => { setChecklistType('spring'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'spring'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🌸</div>
              <div className="text-sm font-medium text-gray-900">Spring Cooling</div>
              <div className="text-xs text-gray-500 mt-1">20 steps</div>
            </button>

            <button
              onClick={() => { setChecklistType('fall'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'fall'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🍂</div>
              <div className="text-sm font-medium text-gray-900">Fall Heating</div>
              <div className="text-xs text-gray-500 mt-1">20 steps</div>
            </button>

            <button
              onClick={() => { setChecklistType('monthly'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'monthly'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">📅</div>
              <div className="text-sm font-medium text-gray-900">Monthly</div>
              <div className="text-xs text-gray-500 mt-1">6 steps</div>
            </button>

            <button
              onClick={() => { setChecklistType('annual'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'annual'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">⭐</div>
              <div className="text-sm font-medium text-gray-900">Annual</div>
              <div className="text-xs text-gray-500 mt-1">6 steps</div>
            </button>

            <button
              onClick={() => { setChecklistType('startup'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'startup'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🚀</div>
              <div className="text-sm font-medium text-gray-900">Startup</div>
              <div className="text-xs text-gray-500 mt-1">8 steps</div>
            </button>

            <button
              onClick={() => { setChecklistType('preventive'); resetChecklist(); }}
              className={`p-4 rounded-lg border-2 transition-all ${
                checklistType === 'preventive'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-2xl mb-2">🔧</div>
              <div className="text-sm font-medium text-gray-900">Preventive PM</div>
              <div className="text-xs text-gray-500 mt-1">8 steps</div>
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-900">Progress</h3>
            <span className="text-sm text-gray-600">
              {completedCount} of {currentChecklist.length} completed ({progressPercentage}%)
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-green-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          <div className="flex justify-end mt-3">
            <button
              onClick={resetChecklist}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Reset Checklist
            </button>
          </div>
        </div>

        {/* Checklist Items */}
        <div className="space-y-6">
          {Object.entries(groupedChecklist).map(([category, items]) => (
            <div key={category} className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3">
                <h3 className="text-lg font-bold text-white">{category}</h3>
              </div>
              <div className="divide-y divide-gray-200">
                {items.map((item, index) => (
                  <div
                    key={item.id}
                    className={`p-6 transition-all ${
                      completedItems.has(item.id) ? 'bg-green-50' : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mt-1">
                        <input
                          type="checkbox"
                          checked={completedItems.has(item.id)}
                          onChange={() => toggleItem(item.id)}
                          className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500 cursor-pointer"
                        />
                      </div>
                      <div className="ml-4 flex-grow">
                        <div className="flex items-start justify-between">
                          <div className="flex-grow">
                            <h4 className={`text-base font-semibold ${
                              completedItems.has(item.id) ? 'text-green-700 line-through' : 'text-gray-900'
                            }`}>
                              Step {index + 1}: {item.task}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">{item.details}</p>
                            
                            {item.tools && item.tools.length > 0 && (
                              <div className="mt-2">
                                <p className="text-xs font-medium text-gray-700">Tools Required:</p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {item.tools.map((tool, idx) => (
                                    <span
                                      key={idx}
                                      className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-700"
                                    >
                                      🔧 {tool}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {item.frequency && (
                              <div className="mt-2">
                                <span className="inline-flex items-center px-2 py-1 rounded-md text-xs bg-purple-100 text-purple-700">
                                  📅 {item.frequency}
                                </span>
                              </div>
                            )}

                            {item.safetyNote && (
                              <div className="mt-3 bg-red-50 border-l-4 border-red-400 p-3 rounded-r-md">
                                <p className="text-sm text-red-800">
                                  <strong>⚠️ Safety:</strong> {item.safetyNote}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Safety Notes */}
        <div className="mt-8 bg-red-50 border-2 border-red-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-red-900 mb-4">⚠️ Safety Guidelines</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-red-800">
            <div>
              <p className="font-semibold mb-2">Electrical Safety:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Always turn off power before servicing</li>
                <li>Use voltage tester to verify power is off</li>
                <li>Discharge capacitors before touching</li>
                <li>Use insulated tools when working with live circuits</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">Gas System Safety:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Test for gas leaks after any connection work</li>
                <li>Verify proper combustion and CO levels</li>
                <li>Inspect heat exchangers for cracks</li>
                <li>Never bypass safety controls</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">Refrigerant Safety:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Wear safety glasses when handling refrigerant</li>
                <li>Never vent refrigerant to atmosphere</li>
                <li>Use proper recovery equipment</li>
                <li>Follow EPA regulations (Section 608)</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold mb-2">General Safety:</p>
              <ul className="list-disc list-inside space-y-1">
                <li>Wear appropriate PPE (gloves, glasses)</li>
                <li>Use proper ladder safety techniques</li>
                <li>Be aware of hot surfaces during operation</li>
                <li>Keep work area clean and organized</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Reference Guide */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">📋 Maintenance Schedule Reference</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Task</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Frequency</th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-900">Who</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr>
                  <td className="px-4 py-3">Filter Replacement</td>
                  <td className="px-4 py-3">1-3 months</td>
                  <td className="px-4 py-3">Homeowner</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Visual Inspection</td>
                  <td className="px-4 py-3">Monthly</td>
                  <td className="px-4 py-3">Homeowner</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Outdoor Unit Cleaning</td>
                  <td className="px-4 py-3">Monthly (in season)</td>
                  <td className="px-4 py-3">Homeowner</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Cooling System Tune-up</td>
                  <td className="px-4 py-3">Spring (Annually)</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Heating System Tune-up</td>
                  <td className="px-4 py-3">Fall (Annually)</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Coil Cleaning (Deep)</td>
                  <td className="px-4 py-3">Annually</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Electrical Testing</td>
                  <td className="px-4 py-3">Annually</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Refrigerant Check</td>
                  <td className="px-4 py-3">Annually</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Duct Inspection</td>
                  <td className="px-4 py-3">2-3 years</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
                <tr>
                  <td className="px-4 py-3">Thermostat Calibration</td>
                  <td className="px-4 py-3">2-3 years</td>
                  <td className="px-4 py-3">Professional</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
