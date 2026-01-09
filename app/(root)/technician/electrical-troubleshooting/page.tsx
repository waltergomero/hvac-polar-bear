'use client';

import { useState } from 'react';
import Link from 'next/link';

type TroubleshootingCategory = 'no-power' | 'compressor' | 'fan' | 'thermostat' | 'voltage' | 'short-circuit';

type DiagnosticStep = {
  number: number;
  test: string;
  procedure: string;
  expectedResult: string;
  ifPassed: string;
  ifFailed: string;
  voltage?: string;
  warning?: string;
};

export default function ElectricalTroubleshootingPage() {
  const [selectedCategory, setSelectedCategory] = useState<TroubleshootingCategory>('no-power');

  const noPowerSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Check Thermostat Display',
      procedure: 'Look at the thermostat display. Is it blank or showing any error codes?',
      expectedResult: 'Display should be lit and showing current temperature',
      ifPassed: 'Thermostat has power. Proceed to step 2.',
      ifFailed: 'Replace thermostat batteries (if battery-powered) or check 24V transformer. See Thermostat troubleshooting section.',
      warning: 'A blank thermostat usually means no 24V power or dead batteries.',
    },
    {
      number: 2,
      test: 'Check Indoor Breaker',
      procedure: 'Go to electrical panel. Locate breaker for furnace/air handler. Check if breaker is in ON position.',
      expectedResult: 'Breaker should be fully in ON position (far right)',
      ifPassed: 'Indoor unit has power from panel. Proceed to step 3.',
      ifFailed: 'Reset breaker. If it trips again immediately, there\'s a short circuit. Call electrician.',
      warning: 'Repeatedly tripping breaker indicates short circuit or ground fault.',
    },
    {
      number: 3,
      test: 'Check Outdoor Breaker',
      procedure: 'At electrical panel, locate breaker for outdoor AC unit (usually 30-60 amp double-pole). Verify it\'s in ON position.',
      expectedResult: 'Both handles of double-pole breaker should be in ON position',
      ifPassed: 'Outdoor unit has power from panel. Proceed to step 4.',
      ifFailed: 'Reset breaker. If it trips immediately, there\'s a short in outdoor unit. Inspect for damaged wires.',
    },
    {
      number: 4,
      test: 'Check Outdoor Disconnect',
      procedure: 'At outdoor unit, check the disconnect box. Pull out disconnect block. Verify fuses are intact (not blown).',
      expectedResult: 'Fuses should be intact with no visible breaks or black marks',
      ifPassed: 'Disconnect and fuses are good. Proceed to step 5.',
      ifFailed: 'Replace blown fuses with same amperage rating. If fuses blow again, there\'s a short in the unit.',
      warning: 'Always turn OFF breaker before removing disconnect block.',
    },
    {
      number: 5,
      test: 'Test Voltage at Disconnect',
      procedure: 'Set multimeter to AC voltage (VAC). With disconnect ON and breaker ON, test voltage at LINE side of disconnect (incoming power).',
      expectedResult: '230-240VAC between the two hot legs',
      voltage: '230-240VAC',
      ifPassed: 'Power is reaching the unit. Proceed to step 6.',
      ifFailed: 'No voltage means problem is upstream (breaker, wire, or main panel). Check breaker connections.',
      warning: 'You are testing LIVE voltage. Use insulated meter probes and don\'t touch metal parts.',
    },
    {
      number: 6,
      test: 'Test Voltage at Contactor',
      procedure: 'Remove access panel. Test voltage at LINE side of contactor (L1 and L2 terminals) with power ON.',
      expectedResult: '230-240VAC at contactor line terminals',
      voltage: '230-240VAC',
      ifPassed: 'Power is at contactor. Issue is contactor or load side. Proceed to step 7.',
      ifFailed: 'No voltage at contactor but voltage at disconnect = broken wire between disconnect and contactor. Inspect wiring.',
    },
    {
      number: 7,
      test: 'Test 24V Control Circuit',
      procedure: 'Test voltage at contactor coil terminals (small wires on side). Set meter to VAC. Thermostat must be calling for cooling.',
      expectedResult: '24-28VAC when thermostat calls for cooling',
      voltage: '24VAC',
      ifPassed: 'Control circuit is working. If contactor doesn\'t engage, replace contactor.',
      ifFailed: 'No 24V = problem in control circuit. Check transformer, thermostat wiring, or safety switches.',
    },
  ];

  const compressorSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Verify Power Supply',
      procedure: 'Ensure outdoor unit has 230-240VAC at disconnect and contactor LINE terminals.',
      expectedResult: '230-240VAC present',
      voltage: '230-240VAC',
      ifPassed: 'Unit has power. Proceed to step 2.',
      ifFailed: 'Go to No Power troubleshooting section first.',
    },
    {
      number: 2,
      test: 'Check Contactor Operation',
      procedure: 'With thermostat calling for cooling, observe contactor. Should hear audible "click" and see contact arm pull in.',
      expectedResult: 'Contactor engages with solid click',
      ifPassed: 'Contactor is working. Proceed to step 3.',
      ifFailed: 'Contactor not engaging = bad contactor or no 24V to coil. Test coil voltage (24VAC needed). Replace contactor if coil has voltage.',
      warning: 'Chattering contactor indicates low voltage or failing contactor.',
    },
    {
      number: 3,
      test: 'Test Voltage at Compressor',
      procedure: 'With contactor engaged, test voltage at compressor terminals (LOAD side of contactor or directly at compressor).',
      expectedResult: '230-240VAC at compressor terminals',
      voltage: '230-240VAC',
      ifPassed: 'Compressor has voltage but not running. Proceed to step 4.',
      ifFailed: 'Voltage at contactor LINE but not LOAD = bad contactor contacts. Replace contactor.',
    },
    {
      number: 4,
      test: 'Check Compressor Amperage',
      procedure: 'Use clamp meter on one compressor wire. Observe amp draw when compressor should be running.',
      expectedResult: 'Should draw near nameplate amps (typically 15-30A)',
      ifPassed: 'Compressor is drawing amps but not starting = locked rotor or seized compressor. Bad compressor.',
      ifFailed: 'Zero amps with voltage present = open winding or internal overload. Test compressor windings (step 5).',
      warning: 'Very high amps (3x+ normal) indicates short circuit or locked rotor.',
    },
    {
      number: 5,
      test: 'Test Compressor Windings',
      procedure: 'Power OFF. Disconnect wires from compressor terminals (C, S, R). Set meter to Ohms. Test resistance: C to S, C to R, S to R.',
      expectedResult: 'Should read 1-20 ohms between terminals (not infinite, not zero)',
      ifPassed: 'Windings are intact. Problem is internal overload or capacitor. Test capacitor.',
      ifFailed: 'Infinite resistance (∞) = open winding (bad compressor). Zero resistance (0) = shorted winding (bad compressor).',
    },
    {
      number: 6,
      test: 'Test for Ground Fault',
      procedure: 'Power OFF. Set meter to Ohms. Test from each compressor terminal (C, S, R) to compressor case/ground.',
      expectedResult: 'Infinite resistance (∞ or OL) to ground',
      ifPassed: 'No ground fault. Compressor windings are isolated from case.',
      ifFailed: 'Any continuity to ground = grounded winding. Compressor must be replaced.',
      warning: 'Grounded compressor will trip breaker and can be dangerous.',
    },
    {
      number: 7,
      test: 'Test Run Capacitor',
      procedure: 'Power OFF. Discharge capacitor. Disconnect capacitor. Use capacitor tester or multimeter with capacitance function. Test µF value.',
      expectedResult: 'Should read within 10% of rated µF (printed on capacitor)',
      ifPassed: 'Capacitor is good. Problem is likely bad compressor or contactor.',
      ifFailed: 'Capacitor reading 0 µF or far from rating = bad capacitor. Replace.',
    },
  ];

  const fanSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Visual Inspection',
      procedure: 'With power OFF, manually spin fan blade. Should spin freely with no grinding or resistance.',
      expectedResult: 'Fan spins freely and smoothly',
      ifPassed: 'Fan blade and bearings are OK. Proceed to electrical tests.',
      ifFailed: 'Fan won\'t spin or grinds = bad motor bearings. Replace motor.',
    },
    {
      number: 2,
      test: 'Check Power to Unit',
      procedure: 'Verify 230-240VAC at disconnect and contactor LINE terminals.',
      expectedResult: '230-240VAC present',
      voltage: '230-240VAC',
      ifPassed: 'Unit has power. Proceed to step 3.',
      ifFailed: 'No power to unit. See No Power troubleshooting section.',
    },
    {
      number: 3,
      test: 'Test Voltage at Fan Motor',
      procedure: 'With thermostat calling for cooling and contactor engaged, test voltage at fan motor terminals.',
      expectedResult: '230-240VAC at motor terminals',
      voltage: '230-240VAC',
      ifPassed: 'Motor has voltage. Proceed to step 4.',
      ifFailed: 'No voltage at motor = broken wire, bad contactor, or safety switch open. Trace wiring.',
    },
    {
      number: 4,
      test: 'Check Fan Motor Amperage',
      procedure: 'Use clamp meter on motor wire. Check amp draw while motor should be running.',
      expectedResult: 'Should draw near nameplate FLA (typically 1-5 amps)',
      ifPassed: 'Motor draws amps but doesn\'t spin = seized motor. Replace motor.',
      ifFailed: 'Zero amps with voltage = open winding or bad capacitor. Proceed to step 5.',
    },
    {
      number: 5,
      test: 'Test Fan Capacitor',
      procedure: 'Power OFF. Discharge capacitor. Disconnect capacitor from FAN terminal. Test capacitance with meter.',
      expectedResult: 'Should read within 10% of rated µF',
      ifPassed: 'Capacitor is good. Problem is motor. Proceed to step 6.',
      ifFailed: 'Low or zero µF = bad capacitor. Replace capacitor and retest.',
    },
    {
      number: 6,
      test: 'Test Motor Windings',
      procedure: 'Power OFF. Disconnect motor wires. Set meter to Ohms. Test resistance between motor wire terminals.',
      expectedResult: 'Should read 1-50 ohms (not infinite, not zero)',
      ifPassed: 'Windings are intact. Recheck capacitor and connections.',
      ifFailed: 'Infinite resistance = open winding (replace motor). Zero resistance = shorted winding (replace motor).',
    },
    {
      number: 7,
      test: 'Test for Motor Ground Fault',
      procedure: 'Power OFF. Test resistance from each motor terminal to motor case/ground.',
      expectedResult: 'Infinite resistance (∞) to ground',
      ifPassed: 'No ground fault. Motor may have internal thermal overload tripped.',
      ifFailed: 'Continuity to ground = grounded motor winding. Replace motor.',
    },
  ];

  const thermostatSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Check Thermostat Power',
      procedure: 'Look at thermostat display. For battery models, replace batteries. For wired models, display should be on.',
      expectedResult: 'Display is lit and responsive',
      ifPassed: 'Thermostat has power. Proceed to step 2.',
      ifFailed: 'No display on wired thermostat = no 24V. Check transformer and wiring.',
    },
    {
      number: 2,
      test: 'Test 24V at Thermostat',
      procedure: 'Remove thermostat from wall plate. Set meter to VAC. Test voltage between R and C terminals on wall plate.',
      expectedResult: '24-28VAC between R and C',
      voltage: '24VAC',
      ifPassed: '24V is present. Thermostat should work. Proceed to step 3.',
      ifFailed: 'No 24V = bad transformer, blown fuse, or broken wire. Check transformer output.',
    },
    {
      number: 3,
      test: 'Test Thermostat Switching',
      procedure: 'With thermostat OFF wall, jumper R to Y (cooling) or R to W (heating) at wall plate. Unit should start.',
      expectedResult: 'Unit starts when R is jumpered to Y or W',
      ifPassed: 'Wiring is good but thermostat doesn\'t switch = bad thermostat. Replace.',
      ifFailed: 'Unit doesn\'t start with jumper = problem is not thermostat. Check equipment.',
    },
    {
      number: 4,
      test: 'Check Thermostat Wire Connections',
      procedure: 'Inspect wire connections at thermostat base and at furnace/air handler. Look for loose, corroded, or broken wires.',
      expectedResult: 'All wires tight and in good condition',
      ifPassed: 'Connections are good. Proceed to step 5.',
      ifFailed: 'Loose or corroded wires = clean and tighten. Broken wire = repair or replace wire.',
    },
    {
      number: 5,
      test: 'Test Voltage from Transformer',
      procedure: 'At furnace/air handler, locate 24V transformer. Test voltage at transformer secondary (low voltage side).',
      expectedResult: '24-28VAC at transformer output',
      voltage: '24VAC',
      ifPassed: 'Transformer is working. Problem is wiring or thermostat.',
      ifFailed: 'No 24V output = bad transformer. Check 120V input first. Replace if input is OK but no output.',
    },
  ];

  const voltageSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Test Main Panel Voltage',
      procedure: 'At electrical panel, test voltage at AC breaker terminals (both legs to ground, and leg to leg).',
      expectedResult: 'L1 to ground: 120V, L2 to ground: 120V, L1 to L2: 240V',
      voltage: '120V/240VAC',
      ifPassed: 'Panel voltage is correct. Problem is downstream.',
      ifFailed: 'Low or no voltage = utility problem or main breaker issue. Call electrician or utility.',
      warning: 'Testing at main panel is dangerous. Consider hiring electrician.',
    },
    {
      number: 2,
      test: 'Test Voltage at Disconnect',
      procedure: 'At outdoor unit disconnect, test voltage at LINE terminals with disconnect ON.',
      expectedResult: '230-240VAC',
      voltage: '230-240VAC',
      ifPassed: 'Voltage is reaching disconnect. Proceed to step 3.',
      ifFailed: 'Low voltage or no voltage = bad breaker, loose connection, or undersized wire. Check wire connections at panel.',
    },
    {
      number: 3,
      test: 'Test Voltage Under Load',
      procedure: 'With unit running (compressor and fan), test voltage at disconnect. Should not drop more than 10%.',
      expectedResult: 'Voltage stays above 207V (90% of 230V)',
      voltage: '207-240VAC',
      ifPassed: 'Voltage is stable under load. Wiring is adequate.',
      ifFailed: 'Voltage drops significantly under load = undersized wire, loose connection, or weak breaker. Inspect wire gauge and connections.',
      warning: 'Low voltage causes motors to overheat and fail prematurely.',
    },
    {
      number: 4,
      test: 'Check Voltage Balance',
      procedure: 'Test voltage L1 to ground and L2 to ground. Both should be approximately equal (120V each).',
      expectedResult: 'Both legs 115-125V, within 5V of each other',
      voltage: '120VAC each',
      ifPassed: 'Voltage is balanced. System should operate normally.',
      ifFailed: 'Unbalanced voltage (more than 5V difference) = utility problem or lost neutral. Call electrician immediately.',
      warning: 'Unbalanced voltage can damage motors and compressors.',
    },
  ];

  const shortCircuitSteps: DiagnosticStep[] = [
    {
      number: 1,
      test: 'Identify Circuit',
      procedure: 'Determine which breaker is tripping. Note if it trips immediately when turned on or after unit runs.',
      expectedResult: 'Identify specific circuit',
      ifPassed: 'Circuit identified. Proceed to step 2.',
      ifFailed: 'Multiple circuits tripping = major electrical problem. Call electrician.',
    },
    {
      number: 2,
      test: 'Inspect for Obvious Damage',
      procedure: 'Power OFF. Visually inspect all wiring, components, and connections for burn marks, melted insulation, or damaged wires.',
      expectedResult: 'No visible damage',
      ifPassed: 'No obvious damage. Proceed to step 3.',
      ifFailed: 'Visible damage found = repair or replace damaged component/wire before proceeding.',
      warning: 'Burned wires indicate serious short circuit. Repair before restoring power.',
    },
    {
      number: 3,
      test: 'Isolate Components',
      procedure: 'Power OFF. Disconnect components one at a time: compressor, fan motor, capacitor, contactor. Try turning power on after each.',
      expectedResult: 'Breaker holds when shorted component is disconnected',
      ifPassed: 'Component causing trip is isolated. Proceed to step 4.',
      ifFailed: 'Breaker trips with all components disconnected = short in wiring. Inspect conduit and wire runs.',
    },
    {
      number: 4,
      test: 'Test Insulation Resistance',
      procedure: 'Power OFF. Use megohmmeter (if available) to test insulation resistance from hot wires to ground. Should read megaohms.',
      expectedResult: 'High resistance to ground (>1 megohm)',
      ifPassed: 'Insulation is good. Short may be intermittent or in specific component.',
      ifFailed: 'Low resistance to ground = insulation breakdown. Replace damaged wire or component.',
    },
    {
      number: 5,
      test: 'Check for Water Intrusion',
      procedure: 'Inspect electrical compartment for signs of water, condensation, or moisture. Water causes shorts.',
      expectedResult: 'Dry electrical compartment',
      ifPassed: 'No water present. Short is in component or wiring.',
      ifFailed: 'Water present = dry out unit, seal entry points, check for drain clogs. May need to replace wet components.',
      warning: 'Never operate unit with water in electrical compartment.',
    },
    {
      number: 6,
      test: 'Test Individual Components',
      procedure: 'Test compressor, fan motor, and other components for ground fault using ohmmeter. Test from terminals to case/ground.',
      expectedResult: 'Infinite resistance to ground on all components',
      ifPassed: 'All components test good. Short is in wiring or connections.',
      ifFailed: 'Component shows continuity to ground = grounded component. Replace.',
    },
  ];

  const getSteps = (category: TroubleshootingCategory): DiagnosticStep[] => {
    switch (category) {
      case 'no-power': return noPowerSteps;
      case 'compressor': return compressorSteps;
      case 'fan': return fanSteps;
      case 'thermostat': return thermostatSteps;
      case 'voltage': return voltageSteps;
      case 'short-circuit': return shortCircuitSteps;
    }
  };

  const getCategoryInfo = (category: TroubleshootingCategory) => {
    switch (category) {
      case 'no-power':
        return {
          title: 'No Power / Unit Won\'t Start',
          icon: '🔌',
          description: 'Diagnose power supply issues from panel to equipment',
          difficulty: 'Beginner to Intermediate',
        };
      case 'compressor':
        return {
          title: 'Compressor Not Running',
          icon: '🔧',
          description: 'Diagnose compressor electrical and mechanical failures',
          difficulty: 'Intermediate to Advanced',
        };
      case 'fan':
        return {
          title: 'Fan Motor Issues',
          icon: '🌀',
          description: 'Diagnose condenser fan motor electrical problems',
          difficulty: 'Intermediate',
        };
      case 'thermostat':
        return {
          title: 'Thermostat / Control Issues',
          icon: '🌡️',
          description: 'Test 24V control circuits and thermostat operation',
          difficulty: 'Beginner',
        };
      case 'voltage':
        return {
          title: 'Voltage Testing',
          icon: '⚡',
          description: 'Diagnose voltage drops and power quality issues',
          difficulty: 'Intermediate',
        };
      case 'short-circuit':
        return {
          title: 'Short Circuit / Breaker Trips',
          icon: '⚠️',
          description: 'Locate and diagnose short circuits and ground faults',
          difficulty: 'Advanced',
        };
    }
  };

  const info = getCategoryInfo(selectedCategory);
  const steps = getSteps(selectedCategory);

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
          <h1 className="text-4xl font-bold mb-2">Electrical Troubleshooting Guide</h1>
          <p className="text-blue-100">Step-by-step diagnostic procedures for HVAC electrical issues</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Safety Warning */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-8">
          <div className="flex items-start">
            <svg className="w-8 h-8 text-red-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-bold text-red-900 text-lg mb-2">⚡ ELECTRICAL SAFETY WARNING ⚡</h3>
              <ul className="space-y-1 text-sm text-red-800">
                <li>• AC units use HIGH VOLTAGE (240V) which can cause serious injury or DEATH</li>
                <li>• Always turn OFF power at breaker AND disconnect before working on equipment</li>
                <li>• Use proper insulated tools and wear safety glasses</li>
                <li>• VERIFY power is off with voltage tester before touching any wires</li>
                <li>• If uncomfortable with electrical work, hire a licensed electrician</li>
                <li>• Never bypass safety devices or work on live circuits</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Category Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Troubleshooting Category</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {(['no-power', 'compressor', 'fan', 'thermostat', 'voltage', 'short-circuit'] as TroubleshootingCategory[]).map((cat) => {
              const catInfo = getCategoryInfo(cat);
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedCategory === cat
                      ? 'border-blue-500 bg-blue-50 shadow-md'
                      : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="text-3xl mb-2">{catInfo.icon}</div>
                  <h3 className="font-bold text-gray-900 text-sm mb-1">{catInfo.title}</h3>
                  <p className="text-xs text-gray-600">{catInfo.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Required */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Required Tools for Electrical Troubleshooting</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">Digital Multimeter</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">Clamp Ammeter</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">Non-Contact Voltage Tester</span>
            </div>
            <div className="flex items-center p-3 bg-gray-50 rounded-lg">
              <svg className="w-6 h-6 text-blue-600 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium text-gray-900">Insulated Screwdrivers</span>
            </div>
          </div>
        </div>

        {/* Category Info */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg shadow-md p-6 mb-8 border-2 border-blue-200">
          <div className="flex items-start">
            <div className="text-5xl mr-4">{info.icon}</div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{info.title}</h2>
              <p className="text-gray-700 mb-3">{info.description}</p>
              <div className="flex items-center space-x-4">
                <span className="text-sm bg-white px-3 py-1 rounded-full font-medium text-gray-700">
                  Difficulty: {info.difficulty}
                </span>
                <span className="text-sm bg-white px-3 py-1 rounded-full font-medium text-gray-700">
                  {steps.length} diagnostic steps
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Steps */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
            <h2 className="text-2xl font-bold text-white">Diagnostic Procedure</h2>
            <p className="text-blue-100 text-sm">Follow steps in order for systematic troubleshooting</p>
          </div>

          <div className="divide-y divide-gray-200">
            {steps.map((step) => (
              <div key={step.number} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                      {step.number}
                    </div>
                  </div>
                  
                  <div className="ml-4 flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{step.test}</h3>
                    
                    {/* Procedure */}
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-700 mb-1">📋 Procedure:</h4>
                      <p className="text-gray-700">{step.procedure}</p>
                    </div>

                    {/* Expected Result */}
                    <div className="bg-green-50 border-l-4 border-green-400 p-3 mb-3 rounded-r">
                      <h4 className="text-sm font-semibold text-green-900 mb-1">✓ Expected Result:</h4>
                      <p className="text-green-800">{step.expectedResult}</p>
                      {step.voltage && (
                        <p className="text-xs text-green-700 mt-1 font-mono">
                          <strong>Voltage:</strong> {step.voltage}
                        </p>
                      )}
                    </div>

                    {/* Results Grid */}
                    <div className="grid md:grid-cols-2 gap-3 mb-3">
                      <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                        <h4 className="text-sm font-semibold text-blue-900 mb-1">✅ If Test Passes:</h4>
                        <p className="text-sm text-blue-800">{step.ifPassed}</p>
                      </div>
                      <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">
                        <h4 className="text-sm font-semibold text-orange-900 mb-1">❌ If Test Fails:</h4>
                        <p className="text-sm text-orange-800">{step.ifFailed}</p>
                      </div>
                    </div>

                    {/* Warning */}
                    {step.warning && (
                      <div className="bg-red-50 border-l-4 border-red-400 p-3 rounded-r">
                        <div className="flex items-start">
                          <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <p className="text-sm text-red-800"><strong>WARNING:</strong> {step.warning}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Voltage Reference Card */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Voltage Reference Chart</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left font-semibold text-gray-900">Circuit</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-900">Normal Voltage</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-900">Minimum Acceptable</th>
                  <th className="px-4 py-2 text-left font-semibold text-gray-900">Test Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">Main Power (L1-L2)</td>
                  <td className="px-4 py-3">230-240 VAC</td>
                  <td className="px-4 py-3">207 VAC (90%)</td>
                  <td className="px-4 py-3">At disconnect, contactor</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">Control Circuit (24V)</td>
                  <td className="px-4 py-3">24-28 VAC</td>
                  <td className="px-4 py-3">22 VAC</td>
                  <td className="px-4 py-3">R to C at thermostat, transformer</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">Single Phase (L1 or L2 to Ground)</td>
                  <td className="px-4 py-3">115-125 VAC</td>
                  <td className="px-4 py-3">110 VAC</td>
                  <td className="px-4 py-3">At panel, disconnect</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">Compressor/Motor Running</td>
                  <td className="px-4 py-3">220-240 VAC</td>
                  <td className="px-4 py-3">207 VAC</td>
                  <td className="px-4 py-3">At component terminals under load</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Resistance Reference */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Resistance Testing Reference</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Normal Resistance Values</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Compressor Windings</span>
                  <span className="font-mono font-medium">1-20 Ω</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Fan Motor Windings</span>
                  <span className="font-mono font-medium">1-50 Ω</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-700">Contactor Coil (24V)</span>
                  <span className="font-mono font-medium">50-200 Ω</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-700">Transformer Primary</span>
                  <span className="font-mono font-medium">5-20 Ω</span>
                </div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-3">Fault Indications</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-start py-2 border-b">
                  <span className="text-red-600 font-mono mr-3">∞ (OL)</span>
                  <span className="text-gray-700">Open circuit - broken wire or winding</span>
                </div>
                <div className="flex items-start py-2 border-b">
                  <span className="text-red-600 font-mono mr-3">0 Ω</span>
                  <span className="text-gray-700">Short circuit - shorted winding</span>
                </div>
                <div className="flex items-start py-2 border-b">
                  <span className="text-orange-600 font-mono mr-3">&lt;1 MΩ</span>
                  <span className="text-gray-700">Weak insulation - potential ground fault</span>
                </div>
                <div className="flex items-start py-2">
                  <span className="text-red-600 font-mono mr-3">Any Ω</span>
                  <span className="text-gray-700">Component to ground - grounded winding</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
