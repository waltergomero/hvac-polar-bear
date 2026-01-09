'use client';

import { useState } from 'react';
import Link from 'next/link';

type ComponentType = 'capacitor' | 'contactor' | 'fan-motor';

type Step = {
  number: number;
  title: string;
  description: string;
  warning?: string;
  tip?: string;
  image?: string;
};

export default function ComponentReplacementPage() {
  const [selectedComponent, setSelectedComponent] = useState<ComponentType>('capacitor');

  const capacitorSteps: Step[] = [
    {
      number: 1,
      title: 'Safety First - Power Off',
      description: 'Turn OFF the thermostat. Go to the electrical panel and turn OFF the breaker for the AC unit. Also turn OFF the disconnect switch at the outdoor unit.',
      warning: 'CRITICAL: Capacitors store electrical charge even when power is off. They can deliver a dangerous shock.',
    },
    {
      number: 2,
      title: 'Remove Access Panel',
      description: 'Remove the screws from the outdoor unit\'s access panel (usually on the side). Set the panel and screws aside safely.',
      tip: 'Take a photo of the wiring before disconnecting anything - this will help during reassembly.',
    },
    {
      number: 3,
      title: 'Locate the Capacitor',
      description: 'Find the capacitor - it\'s a cylindrical or oval metal component, usually silver or black, with wire terminals on top. Common locations are near the compressor or mounted on the unit\'s wall.',
      tip: 'Dual-run capacitors have 3 terminals (HERM, FAN, COM). Start capacitors are smaller with 2 terminals.',
    },
    {
      number: 4,
      title: 'Discharge the Capacitor',
      description: 'Using an insulated screwdriver with a non-conductive handle, short across the terminals (touch metal blade to both terminals simultaneously). You may hear a pop or spark - this is normal. Repeat 2-3 times to ensure full discharge.',
      warning: 'NEVER touch terminals with bare hands. Always discharge even if you think the power is off.',
    },
    {
      number: 5,
      title: 'Document Wire Connections',
      description: 'Take a clear photo of the wire connections. Note which wire goes to which terminal (C, HERM, FAN). You can also label wires with tape.',
      tip: 'Terminal labels: C or COM = Common, HERM = Compressor, FAN = Fan Motor',
    },
    {
      number: 6,
      title: 'Disconnect Wires',
      description: 'Using needle-nose pliers or a nut driver, remove the wire terminals from the capacitor. Pull straight off - don\'t twist. If they\'re stuck, gently rock them back and forth.',
    },
    {
      number: 7,
      title: 'Remove Old Capacitor',
      description: 'Remove the mounting strap or bracket holding the capacitor. Some use a metal band clamp, others have screws. Carefully remove the old capacitor.',
      tip: 'Note the capacitor rating (printed on the side) - typically shown as µF (microfarads) and voltage (e.g., 45+5 µF, 370V)',
    },
    {
      number: 8,
      title: 'Verify Replacement Specs',
      description: 'Confirm your new capacitor matches the old one: same voltage rating (370V or 440V) and same or +/- 10% microfarad rating. Voltage can be higher but never lower.',
      warning: 'Wrong capacitor rating can damage the compressor or fan motor. When in doubt, match exactly.',
    },
    {
      number: 9,
      title: 'Install New Capacitor',
      description: 'Mount the new capacitor in the same position using the bracket or strap. Ensure it\'s secure and won\'t vibrate loose.',
    },
    {
      number: 10,
      title: 'Reconnect Wires',
      description: 'Attach wires to the correct terminals matching your photo. Push terminals on firmly until they click or seat completely. Ensure no bare wire is exposed.',
      tip: 'Double-check connections: wrong wiring can cause immediate failure or motor damage.',
    },
    {
      number: 11,
      title: 'Replace Access Panel',
      description: 'Put the access panel back on and secure all screws. Make sure no wires are pinched.',
    },
    {
      number: 12,
      title: 'Restore Power and Test',
      description: 'Turn ON the disconnect switch, then the breaker at the panel. Set thermostat to COOL and lower temperature. Unit should start within 5 minutes. Listen for normal operation - compressor and fan should run smoothly.',
      tip: 'If the unit doesn\'t start, immediately turn off power and recheck all connections.',
    },
  ];

  const contactorSteps: Step[] = [
    {
      number: 1,
      title: 'Power Off Completely',
      description: 'Turn OFF the thermostat. Shut OFF the breaker at the electrical panel. Turn OFF the disconnect switch at the outdoor unit.',
      warning: 'Contactors control high voltage (240V). Never work on electrical components with power on.',
    },
    {
      number: 2,
      title: 'Remove Service Panel',
      description: 'Remove screws from the outdoor unit access panel. Locate the contactor - it\'s a black rectangular or square box with wire connections and a moving contact arm.',
      tip: 'The contactor will have thick power wires (Line) and thinner control wires (24V coil).',
    },
    {
      number: 3,
      title: 'Photograph All Connections',
      description: 'Take detailed photos from multiple angles showing all wire connections. Note the position of Line (L1, L2), Load (T1, T2), and coil wires.',
      tip: 'Use masking tape to label wires before removing them: "L1", "L2", "T1", "T2", "Coil 1", "Coil 2"',
    },
    {
      number: 4,
      title: 'Verify No Voltage Present',
      description: 'Using a multimeter or voltage tester, confirm there is NO voltage at the contactor terminals. Test between L1 and L2 (should read 0V).',
      warning: 'Even with breaker off, verify zero voltage. Bad breakers or miswiring can cause unexpected voltage.',
    },
    {
      number: 5,
      title: 'Disconnect Power Wires',
      description: 'Remove the thick power wires from Line terminals (L1, L2) and Load terminals (T1, T2). These usually require a screwdriver to loosen terminal screws. Support heavy wires so they don\'t fall and short together.',
      warning: 'Keep Line wires separated from each other to prevent short circuit when power is restored.',
    },
    {
      number: 6,
      title: 'Disconnect Control Wires',
      description: 'Remove the small 24V wires from the coil terminals (usually on the side or bottom). These may be push-on terminals or screw terminals.',
      tip: 'Coil wires are not polarity-sensitive - either wire can go to either terminal.',
    },
    {
      number: 7,
      title: 'Remove Mounting Screws',
      description: 'Remove the screws holding the contactor to the unit. There are typically 2-4 mounting screws. Carefully remove the old contactor.',
    },
    {
      number: 8,
      title: 'Match Replacement Specifications',
      description: 'Verify new contactor matches: same voltage rating (24V coil), same amperage rating (20A, 30A, 40A, etc.), and same number of poles (usually 1-pole or 2-pole).',
      tip: 'Amperage can be same or higher (e.g., 30A can replace 25A), but never lower. Voltage must match exactly.',
    },
    {
      number: 9,
      title: 'Mount New Contactor',
      description: 'Position the new contactor in the same orientation as the old one. Secure with mounting screws. Ensure it\'s firmly mounted - vibration can loosen connections.',
    },
    {
      number: 10,
      title: 'Reconnect Power Wires',
      description: 'Attach Line wires to L1 and L2 terminals. Attach Load wires to T1 and T2 terminals. Tighten screws firmly but don\'t over-torque.',
      warning: 'Reversed Line/Load can damage equipment. Line goes to L1/L2 (incoming power). Load goes to T1/T2 (to compressor/equipment).',
    },
    {
      number: 11,
      title: 'Reconnect Control Wires',
      description: 'Connect the 24V coil wires to the coil terminals. Push firmly if push-on style, or tighten screws if screw terminals.',
      tip: 'Ensure no bare wire is exposed and connections are snug. Loose connections cause arcing and failure.',
    },
    {
      number: 12,
      title: 'Inspect and Close Up',
      description: 'Double-check all connections are tight and correct. Ensure no wires are touching or could touch the contactor arm. Replace access panel.',
    },
    {
      number: 13,
      title: 'Power Up and Test',
      description: 'Turn ON disconnect switch and breaker. Set thermostat to call for cooling. You should hear a click as the contactor engages. Verify compressor and fan start.',
      tip: 'Listen for a clean, solid "click" when engaging. Chattering or buzzing indicates a problem.',
    },
  ];

  const fanMotorSteps: Step[] = [
    {
      number: 1,
      title: 'Safety - Complete Power Shutdown',
      description: 'Turn OFF thermostat to COOL. Shut OFF the breaker for the AC unit at the electrical panel. Turn OFF the disconnect switch at the outdoor unit. Allow 30 minutes for the capacitor to discharge naturally.',
      warning: 'Fan motors are connected to high voltage and capacitors. Always verify power is off before proceeding.',
    },
    {
      number: 2,
      title: 'Remove Top Grille and Fan Blade',
      description: 'Remove screws securing the top grille/fan guard. Carefully lift off. Locate the set screw on the fan blade hub (where blade attaches to motor shaft). Loosen the set screw with an Allen wrench or screwdriver.',
      tip: 'Take a photo of the fan blade position. Note which side faces down and the blade angle.',
    },
    {
      number: 3,
      title: 'Remove Fan Blade',
      description: 'Once set screw is loose, pull the fan blade straight up off the motor shaft. It may be tight - use a fan blade puller if available, or gently pry with screwdrivers on opposite sides.',
      warning: 'Fan blades can be sharp. Wear gloves and lift carefully.',
    },
    {
      number: 4,
      title: 'Access Motor Compartment',
      description: 'Remove the service panel to access the motor and electrical connections. You should see the motor mounting bracket and wire connections.',
    },
    {
      number: 5,
      title: 'Document Wiring Thoroughly',
      description: 'Take detailed photos of ALL wire connections. Note wire colors and their positions. Most motors have 3-5 wires: common (usually white), speed wires (often brown, orange, purple), and ground.',
      tip: 'Label each wire with tape showing its color and connection point before disconnecting.',
    },
    {
      number: 6,
      title: 'Discharge and Disconnect Capacitor',
      description: 'If not already discharged, short the capacitor terminals with an insulated screwdriver. Disconnect the wire from the capacitor that goes to the motor (usually the FAN terminal).',
    },
    {
      number: 7,
      title: 'Disconnect All Motor Wires',
      description: 'Disconnect all wires from the motor. These may be wire nuts, spade connectors, or screw terminals. Keep track of what connects to what using your photos and labels.',
      tip: 'Some motors have internal wiring diagrams on the motor label - photograph this too.',
    },
    {
      number: 8,
      title: 'Remove Motor Mounting',
      description: 'Remove bolts or screws holding the motor to the mounting bracket (typically 3-4 bolts). Support the motor as you remove the last bolt - motors are heavy (15-30 lbs).',
      warning: 'Motors are heavy and awkward. Have a helper or support the motor to prevent it falling.',
    },
    {
      number: 9,
      title: 'Remove Old Motor',
      description: 'Carefully lift the motor out through the top opening. May need to angle it to clear the housing. Set it aside safely.',
    },
    {
      number: 10,
      title: 'Verify Replacement Motor Specs',
      description: 'Match these specifications exactly: Horsepower (HP), Voltage (208-230V), Speed (RPM), Rotation (CW or CCW when viewed from top), and Shaft size/length.',
      warning: 'Wrong rotation direction will blow air DOWN instead of UP. Verify motor rotation matches old motor.',
    },
    {
      number: 11,
      title: 'Install New Motor',
      description: 'Lower the new motor into position, aligning the mounting holes. Thread in all mounting bolts finger-tight first, then tighten in a star pattern to ensure even mounting.',
      tip: 'Ensure motor shaft is centered and level. A tilted motor will cause vibration and premature failure.',
    },
    {
      number: 12,
      title: 'Connect Motor Wires',
      description: 'Following your photos and labels, reconnect all wires to the new motor. Common (white) wire goes to common, speed wires to their respective connections, ground to ground.',
      tip: 'Most residential motors use the highest speed tap. Check wiring diagram on motor for proper speed selection.',
    },
    {
      number: 13,
      title: 'Reconnect Capacitor',
      description: 'Reconnect the wire from the motor to the FAN terminal on the capacitor. Ensure connection is tight and secure.',
    },
    {
      number: 14,
      title: 'Reinstall Fan Blade',
      description: 'Slide the fan blade onto the motor shaft, matching the original position (blade angle and direction). Ensure blade is seated fully on the shaft with the flat edge of shaft aligned with set screw.',
      tip: 'Leave 1/4" to 1/2" clearance between blade and top grille. Too close causes noise; too far reduces efficiency.',
    },
    {
      number: 15,
      title: 'Tighten and Balance',
      description: 'Tighten the set screw on the fan blade hub firmly. Ensure blade is secure. Manually spin the blade to check for wobble or rubbing.',
      warning: 'Loose blade can fly off during operation causing injury and damage.',
    },
    {
      number: 16,
      title: 'Replace Grille and Test',
      description: 'Replace the top grille/fan guard and secure all screws. Restore power at disconnect and breaker. Set thermostat to cool. Motor should start smoothly with no unusual noise.',
      tip: 'Monitor for first 30 minutes. Check for vibration, unusual noise, or overheating. If present, shut down and inspect.',
    },
  ];

  const getSteps = (component: ComponentType): Step[] => {
    switch (component) {
      case 'capacitor': return capacitorSteps;
      case 'contactor': return contactorSteps;
      case 'fan-motor': return fanMotorSteps;
    }
  };

  const getComponentInfo = (component: ComponentType) => {
    switch (component) {
      case 'capacitor':
        return {
          title: 'Capacitor Replacement',
          time: '20-30 minutes',
          difficulty: 'Beginner',
          tools: ['Screwdrivers (Phillips & Flathead)', 'Insulated screwdriver', 'Needle-nose pliers', 'Nut driver set', 'Camera/phone'],
          parts: ['Replacement capacitor (match µF and voltage)', 'Wire terminals (if damaged)'],
          cost: '$15-40',
        };
      case 'contactor':
        return {
          title: 'Contactor Replacement',
          time: '30-45 minutes',
          difficulty: 'Intermediate',
          tools: ['Screwdrivers', 'Multimeter/Voltage tester', 'Wire strippers', 'Needle-nose pliers', 'Camera/phone'],
          parts: ['Replacement contactor (match voltage and amperage)', 'Wire nuts or connectors (if needed)'],
          cost: '$20-60',
        };
      case 'fan-motor':
        return {
          title: 'Condenser Fan Motor Replacement',
          time: '1-2 hours',
          difficulty: 'Advanced',
          tools: ['Socket set', 'Screwdrivers', 'Allen wrench set', 'Wire strippers', 'Multimeter', 'Fan blade puller (optional)', 'Camera/phone'],
          parts: ['Replacement motor (exact specifications)', 'Motor mounting hardware (if damaged)', 'Wire connectors'],
          cost: '$150-300',
        };
    }
  };

  const info = getComponentInfo(selectedComponent);
  const steps = getSteps(selectedComponent);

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
          <h1 className="text-4xl font-bold mb-2">Component Replacement Guides</h1>
          <p className="text-blue-100">Step-by-step instructions for common HVAC repairs</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Component Selector */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Component to Replace</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <button
              onClick={() => setSelectedComponent('capacitor')}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedComponent === 'capacitor'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-4xl mb-3">🔋</div>
              <h3 className="font-bold text-gray-900 mb-1">Capacitor</h3>
              <p className="text-sm text-gray-600">Most common repair</p>
              <p className="text-xs text-green-600 font-medium mt-2">Beginner Friendly</p>
            </button>

            <button
              onClick={() => setSelectedComponent('contactor')}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedComponent === 'contactor'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-4xl mb-3">⚡</div>
              <h3 className="font-bold text-gray-900 mb-1">Contactor</h3>
              <p className="text-sm text-gray-600">Electrical switch</p>
              <p className="text-xs text-yellow-600 font-medium mt-2">Intermediate</p>
            </button>

            <button
              onClick={() => setSelectedComponent('fan-motor')}
              className={`p-6 rounded-lg border-2 transition-all text-left ${
                selectedComponent === 'fan-motor'
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              <div className="text-4xl mb-3">🌀</div>
              <h3 className="font-bold text-gray-900 mb-1">Fan Motor</h3>
              <p className="text-sm text-gray-600">Condenser fan</p>
              <p className="text-xs text-orange-600 font-medium mt-2">Advanced</p>
            </button>
          </div>
        </div>

        {/* Component Info Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">{info.title}</h2>
          
          <div className="grid md:grid-cols-4 gap-6 mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-600">Time Required</p>
                <p className="font-bold text-gray-900">{info.time}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-600">Difficulty</p>
                <p className="font-bold text-gray-900">{info.difficulty}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-600">Typical Cost</p>
                <p className="font-bold text-gray-900">{info.cost}</p>
              </div>
            </div>

            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-600">Steps</p>
                <p className="font-bold text-gray-900">{steps.length} steps</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Tools Needed</h3>
              <ul className="space-y-1">
                {info.tools.map((tool, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-center">
                    <svg className="w-4 h-4 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {tool}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-3">Parts Needed</h3>
              <ul className="space-y-1">
                {info.parts.map((part, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-center">
                    <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {part}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Safety Warning */}
        <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-8">
          <div className="flex items-start">
            <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <div>
              <h3 className="font-bold text-red-900 mb-2">SAFETY FIRST - READ BEFORE STARTING</h3>
              <ul className="space-y-1 text-sm text-red-800">
                <li>• Always turn OFF power at the breaker AND disconnect switch before working</li>
                <li>• Use a voltage tester to verify power is OFF before touching any wires</li>
                <li>• Wear safety glasses and insulated gloves</li>
                <li>• If you&apos;re uncomfortable with electrical work, hire a licensed technician</li>
                <li>• Working with live electricity can cause serious injury or death</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Step-by-Step Instructions */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
            <h2 className="text-2xl font-bold text-white">Step-by-Step Instructions</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {steps.map((step) => (
              <div key={step.number} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                      {step.number}
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-700 mb-3">{step.description}</p>
                    
                    {step.warning && (
                      <div className="bg-red-50 border-l-4 border-red-400 p-3 mb-3 rounded-r">
                        <div className="flex items-start">
                          <svg className="w-5 h-5 text-red-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <p className="text-sm text-red-800 font-medium"><strong>WARNING:</strong> {step.warning}</p>
                        </div>
                      </div>
                    )}
                    
                    {step.tip && (
                      <div className="bg-blue-50 border-l-4 border-blue-400 p-3 rounded-r">
                        <div className="flex items-start">
                          <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          <p className="text-sm text-blue-800"><strong>PRO TIP:</strong> {step.tip}</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Troubleshooting */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Common Issues After Replacement</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r">
              <h4 className="font-semibold text-gray-900 mb-1">Unit Won&apos;t Start</h4>
              <p className="text-sm text-gray-700">Check all wire connections, verify power is on, ensure thermostat is calling for cooling. Double-check correct wiring to terminals.</p>
            </div>
            <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r">
              <h4 className="font-semibold text-gray-900 mb-1">Loud Noise or Vibration</h4>
              <p className="text-sm text-gray-700">For motors: check fan blade is tight and balanced. For contactors: verify all mounting screws are tight. Loose components cause vibration.</p>
            </div>
            <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r">
              <h4 className="font-semibold text-gray-900 mb-1">Component Gets Hot</h4>
              <p className="text-sm text-gray-700">Shut down immediately. Check for correct voltage rating, proper wire gauge, and tight connections. Loose connections cause heat buildup.</p>
            </div>
            <div className="border-l-4 border-yellow-400 bg-yellow-50 p-4 rounded-r">
              <h4 className="font-semibold text-gray-900 mb-1">Immediate Failure</h4>
              <p className="text-sm text-gray-700">Verify replacement part matches original specifications exactly. Check for correct voltage and polarity. Inspect for other system issues that may have caused original failure.</p>
            </div>
          </div>
        </div>

        {/* When to Call a Pro */}
        <div className="mt-8 bg-gradient-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <svg className="w-6 h-6 text-purple-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            When to Call a Professional
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>You&apos;re uncomfortable working with electrical systems</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Multiple components have failed (indicates larger system problem)</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Refrigerant leak suspected (requires EPA certification)</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Unit still doesn&apos;t work after replacement</span>
            </li>
            <li className="flex items-start">
              <span className="text-purple-600 mr-2">•</span>
              <span>Warranty work (DIY repairs may void warranty)</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
