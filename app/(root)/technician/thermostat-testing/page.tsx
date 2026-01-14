'use client';

import { useState } from 'react';
import Link from 'next/link';

type TestCategory = {
  id: string;
  title: string;
  description: string;
  difficulty: 'basic' | 'intermediate' | 'advanced';
  steps: TestStep[];
  tools: string[];
  safetyWarnings: string[];
  troubleshooting?: { problem: string; solution: string }[];
};

type TestStep = {
  number: number;
  title: string;
  description: string;
  image?: string;
  tips?: string[];
  expected?: string;
};

export default function ThermostatTestingPage() {
  const [selectedTest, setSelectedTest] = useState<TestCategory | null>(null);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());

  const tests: TestCategory[] = [
    {
      id: 'basic-operation',
      title: 'Basic Operation Test',
      description: 'Verify thermostat is functioning and controlling your HVAC system correctly',
      difficulty: 'basic',
      tools: ['None required'],
      safetyWarnings: [
        'Do not touch electrical wires or terminals',
        'If you smell gas, evacuate and call emergency services',
      ],
      steps: [
        {
          number: 1,
          title: 'Check Display',
          description: 'Verify the thermostat display is on and showing the current temperature.',
          expected: 'Display should show current room temperature and be responsive',
          tips: [
            'If blank, check batteries or circuit breaker',
            'Dim display may indicate low batteries',
          ],
        },
        {
          number: 2,
          title: 'Test Heating Mode',
          description: 'Set thermostat to HEAT mode and raise temperature setpoint 5°F above current temperature.',
          expected: 'System should start within 5 minutes. You should hear furnace/heat pump activate.',
          tips: [
            'Some systems have a 3-5 minute delay to protect compressor',
            'Listen for relay clicks in thermostat',
          ],
        },
        {
          number: 3,
          title: 'Verify Heating Output',
          description: 'Feel air coming from vents. It should be noticeably warm within 10-15 minutes.',
          expected: 'Warm air flowing from vents, typically 90-120°F for furnaces, 85-95°F for heat pumps',
          tips: [
            'Heat pumps take longer to warm up than furnaces',
            'Check multiple vents throughout the house',
          ],
        },
        {
          number: 4,
          title: 'Test Cooling Mode',
          description: 'Switch to COOL mode and lower temperature setpoint 5°F below current temperature.',
          expected: 'System should start within 5 minutes. Outdoor unit should be running.',
          tips: [
            'Wait at least 5 minutes after switching from heat before testing cool',
            'Go outside to verify compressor is running',
          ],
        },
        {
          number: 5,
          title: 'Verify Cooling Output',
          description: 'Feel air from vents. It should be noticeably cool within 10-15 minutes.',
          expected: 'Cool air flowing from vents, typically 15-20°F cooler than room temperature',
          tips: [
            'Air should feel cool but not ice cold immediately',
            'High humidity can affect perceived cooling',
          ],
        },
        {
          number: 6,
          title: 'Test Fan Control',
          description: 'Set fan mode to ON (not AUTO). Fan should run continuously without heating/cooling.',
          expected: 'Blower runs continuously. Air is room temperature (not heated or cooled).',
          tips: [
            'This tests the G (fan) wire connection',
            'Useful for air circulation without conditioning',
          ],
        },
        {
          number: 7,
          title: 'Test Auto Mode',
          description: 'Return thermostat to AUTO mode with comfortable setpoint.',
          expected: 'System turns off when temperature is reached. Restarts when needed.',
          tips: [
            'AUTO mode is most efficient for normal operation',
            'Fan should only run when heating or cooling',
          ],
        },
      ],
      troubleshooting: [
        { problem: 'Display blank', solution: 'Replace batteries or check 24V power supply' },
        { problem: 'No heat or cool', solution: 'Check circuit breakers, furnace switch, and emergency shutoff' },
        { problem: 'Heat works but not cool (or vice versa)', solution: 'Likely a wiring or system issue, not thermostat' },
        { problem: 'Delay before system starts', solution: 'Normal 3-5 minute delay protects compressor' },
      ],
    },
    {
      id: 'accuracy-test',
      title: 'Temperature Accuracy Test',
      description: 'Verify thermostat is reading temperature accurately',
      difficulty: 'basic',
      tools: ['Accurate thermometer', 'Timer'],
      safetyWarnings: ['Allow time for temperature stabilization'],
      steps: [
        {
          number: 1,
          title: 'Prepare Reference Thermometer',
          description: 'Place an accurate thermometer on wall near thermostat (within 6 inches, same height).',
          tips: [
            'Use digital thermometer for best accuracy',
            'Avoid direct sunlight or drafts',
            'Don\'t place on different wall - temperature can vary',
          ],
        },
        {
          number: 2,
          title: 'Wait for Stabilization',
          description: 'Wait 15-20 minutes for both thermometer and thermostat to stabilize.',
          expected: 'Sufficient time for accurate readings',
          tips: [
            'Don\'t adjust thermostat during waiting period',
            'Keep doors/windows closed',
            'Avoid activity near thermostat',
          ],
        },
        {
          number: 3,
          title: 'Compare Readings',
          description: 'Compare thermostat reading to thermometer reading.',
          expected: 'Should be within 1-2°F of each other',
          tips: [
            'Readings within 2°F are acceptable',
            'More than 3°F difference indicates calibration issue',
          ],
        },
        {
          number: 4,
          title: 'Test Multiple Times',
          description: 'Repeat comparison at different times of day and different temperatures.',
          expected: 'Consistent accuracy across temperature ranges',
          tips: [
            'Test in morning and afternoon',
            'Test with heating and cooling',
          ],
        },
        {
          number: 5,
          title: 'Calibrate if Needed',
          description: 'If readings differ by more than 2°F, check if thermostat has calibration adjustment.',
          tips: [
            'Many digital thermostats have calibration in settings',
            'Consult thermostat manual for calibration procedure',
            'Old mechanical thermostats may have calibration screw',
          ],
        },
      ],
      troubleshooting: [
        { problem: 'Reading too high', solution: 'Check for heat sources nearby (sunlight, lamps, electronics)' },
        { problem: 'Reading too low', solution: 'Check for drafts or cold walls behind thermostat' },
        { problem: 'Fluctuating readings', solution: 'May indicate failing sensor - consider replacement' },
        { problem: 'Can\'t calibrate', solution: 'Some basic thermostats cannot be calibrated - may need replacement' },
      ],
    },
    {
      id: 'wiring-test',
      title: 'Wiring & Voltage Test',
      description: 'Test thermostat wiring connections and voltage (requires multimeter)',
      difficulty: 'advanced',
      tools: ['Multimeter', 'Screwdriver set', 'Camera/phone (to document wiring)', 'Wire labels'],
      safetyWarnings: [
        'Turn off power at breaker before removing thermostat',
        '24V is low voltage but can still cause shock',
        'Do not short wires together - can damage transformer',
        'If uncomfortable with electrical work, call a professional',
      ],
      steps: [
        {
          number: 1,
          title: 'Turn Off Power',
          description: 'Turn off power to HVAC system at circuit breaker AND furnace/air handler switch.',
          expected: 'Thermostat display should go blank',
          tips: [
            'Turn off both breakers: furnace/air handler AND outdoor unit',
            'Wait 5 minutes before proceeding',
          ],
        },
        {
          number: 2,
          title: 'Document Existing Wiring',
          description: 'Take clear photos of wire connections before removing any wires. Note which wire goes to which terminal.',
          tips: [
            'Take multiple photos from different angles',
            'Write down wire colors and terminal letters',
            'Common terminals: R, C, W, Y, G, O/B',
          ],
        },
        {
          number: 3,
          title: 'Remove Thermostat',
          description: 'Remove thermostat from wall plate to access wiring.',
          tips: [
            'Most thermostats pull straight off or have release tabs',
            'Don\'t pull wires - they can fall into wall',
            'Tape wires to wall or stick pencil through them',
          ],
        },
        {
          number: 4,
          title: 'Inspect Wires',
          description: 'Check all wires for damage, corrosion, or loose connections.',
          expected: 'Wires should be clean, secure, with good insulation',
          tips: [
            'Look for frayed insulation',
            'Check for corrosion on copper',
            'Verify wire nuts are tight (if used)',
            'Each wire should be stripped 1/4 inch',
          ],
        },
        {
          number: 5,
          title: 'Test R Wire Voltage',
          description: 'Turn power back on. Set multimeter to AC voltage. Touch red probe to R wire, black probe to C wire (or ground).',
          expected: '24-28 VAC between R and C wires',
          tips: [
            'This tests if transformer is working',
            'If no C wire, probe R to each other wire',
            'Reading should be steady, not fluctuating',
          ],
        },
        {
          number: 6,
          title: 'Test Call for Heat (W Wire)',
          description: 'With power on, briefly touch R wire to W wire using insulated screwdriver.',
          expected: 'Furnace should start within 30 seconds',
          tips: [
            'Only touch briefly (1-2 seconds)',
            'This bypasses thermostat to test system',
            'Listen for relay click and furnace ignition',
          ],
        },
        {
          number: 7,
          title: 'Test Call for Cool (Y Wire)',
          description: 'Briefly touch R wire to Y wire.',
          expected: 'Compressor/outdoor unit should start within 3-5 minutes',
          tips: [
            'Wait 5 minutes after heat test',
            'Go outside to hear compressor start',
            'May have time delay protection',
          ],
        },
        {
          number: 8,
          title: 'Test Fan (G Wire)',
          description: 'Briefly touch R wire to G wire.',
          expected: 'Blower fan starts immediately',
          tips: [
            'Fan should run continuously while wires touch',
            'Should stop when wires separate',
          ],
        },
        {
          number: 9,
          title: 'Check C Wire (Common)',
          description: 'If present, verify C wire has continuity back to transformer.',
          expected: '0 ohms resistance between C terminal at thermostat and C terminal at furnace',
          tips: [
            'C wire provides return path for power',
            'Smart thermostats usually require C wire',
            'Can install C wire adapter if missing',
          ],
        },
        {
          number: 10,
          title: 'Reassemble and Restore Power',
          description: 'Turn off power. Reconnect all wires to correct terminals. Reinstall thermostat.',
          tips: [
            'Match wires to your photos',
            'Ensure wires are fully inserted in terminals',
            'Tuck excess wire into wall carefully',
          ],
        },
      ],
      troubleshooting: [
        { problem: 'No 24V at R wire', solution: 'Check transformer, fuse, or circuit board in furnace' },
        { problem: 'Voltage present but system won\'t run', solution: 'Problem is in HVAC system, not thermostat' },
        { problem: 'System runs when wires touched but not with thermostat', solution: 'Faulty thermostat - replace' },
        { problem: 'Intermittent voltage', solution: 'Loose wire connection or failing transformer' },
      ],
    },
    {
      id: 'smart-thermostat',
      title: 'Smart Thermostat Diagnostic',
      description: 'Test WiFi connectivity, app control, and smart features',
      difficulty: 'intermediate',
      tools: ['Smartphone with thermostat app', 'WiFi network access'],
      safetyWarnings: ['Ensure firmware is up to date before testing'],
      steps: [
        {
          number: 1,
          title: 'Check WiFi Connection',
          description: 'Verify thermostat shows WiFi icon and is connected to your network.',
          expected: 'Solid WiFi icon, shows network name in settings',
          tips: [
            'Check signal strength (should be 2+ bars)',
            'Verify 2.4GHz network (most thermostats don\'t support 5GHz)',
            'Check router settings for MAC address',
          ],
        },
        {
          number: 2,
          title: 'Test Remote Control',
          description: 'Using app, change temperature setpoint. Verify thermostat responds.',
          expected: 'Thermostat updates within 10 seconds, system responds accordingly',
          tips: [
            'Try both increasing and decreasing temperature',
            'Test from both home WiFi and cellular data',
          ],
        },
        {
          number: 3,
          title: 'Verify Schedule',
          description: 'Check that programmed schedule is being followed.',
          expected: 'Temperature changes at scheduled times',
          tips: [
            'Review schedule in app',
            'Check "hold" or "vacation" mode isn\'t overriding',
            'Verify correct time and date on thermostat',
          ],
        },
        {
          number: 4,
          title: 'Test Geofencing (if available)',
          description: 'Leave home with phone. Verify thermostat enters away mode.',
          expected: 'Thermostat adjusts to away temperature when phone leaves geofence',
          tips: [
            'Ensure location services enabled for app',
            'Check geofence radius in settings',
            'May take 15-30 minutes to detect',
          ],
        },
        {
          number: 5,
          title: 'Check Usage Reports',
          description: 'Review energy usage data in app for accuracy.',
          expected: 'Runtime data matches actual system operation',
          tips: [
            'Compare to utility bills',
            'Look for unusual patterns',
            'Check if all equipment is being tracked',
          ],
        },
        {
          number: 6,
          title: 'Test Alerts',
          description: 'Verify alert system is working (temperature extremes, filter reminders, etc.).',
          tips: [
            'Check notification settings in app',
            'Enable push notifications',
            'Test email alerts if available',
          ],
        },
        {
          number: 7,
          title: 'Verify Integration',
          description: 'If using smart home system (Alexa, Google, etc.), test voice control.',
          expected: 'Voice commands change thermostat settings',
          tips: [
            'Re-link account if not responding',
            'Check device name in smart home app',
            'Test specific commands like "set temperature to 72"',
          ],
        },
      ],
      troubleshooting: [
        { problem: 'Won\'t connect to WiFi', solution: 'Check 2.4GHz network, password, router settings. Restart thermostat and router.' },
        { problem: 'App shows offline', solution: 'Check internet connection, power cycle thermostat, verify server status' },
        { problem: 'Schedule not working', solution: 'Disable hold mode, verify time/date, check for conflicting schedules' },
        { problem: 'Geofencing unreliable', solution: 'Check phone location settings, adjust geofence size, ensure background refresh enabled' },
      ],
    },
    {
      id: 'anticipator-test',
      title: 'Anticipator & Cycle Rate Test',
      description: 'Test heating/cooling cycles for optimal comfort and efficiency',
      difficulty: 'intermediate',
      tools: ['Timer', 'Thermometer', 'Notepad'],
      safetyWarnings: ['This test requires several hours of system operation'],
      steps: [
        {
          number: 1,
          title: 'Set Constant Setpoint',
          description: 'Set thermostat to maintain constant temperature 2-3°F above/below current temp.',
          tips: [
            'Choose moderate outdoor temperature for test',
            'Avoid extreme weather',
            'Close windows and doors',
          ],
        },
        {
          number: 2,
          title: 'Record Cycle Start',
          description: 'Note time when system turns on and temperature at that moment.',
          tips: [
            'Use notepad to track multiple cycles',
            'Record both on and off times',
          ],
        },
        {
          number: 3,
          title: 'Record Cycle End',
          description: 'Note time when system turns off and temperature reached.',
          expected: 'System should reach setpoint, then turn off',
          tips: [
            'Temperature may overshoot by 1-2°F (normal)',
            'Excessive overshoot indicates anticipator issue',
          ],
        },
        {
          number: 4,
          title: 'Calculate Runtime',
          description: 'Determine how long system ran (on time).',
          expected: 'Heating: 10-20 min cycles. Cooling: 15-30 min cycles',
          tips: [
            'Very short cycles (under 5 min) waste energy',
            'Very long cycles (over 45 min) may indicate oversizing',
          ],
        },
        {
          number: 5,
          title: 'Calculate Off Time',
          description: 'Determine how long system stayed off before next cycle.',
          expected: 'Off time should be similar to or longer than on time',
          tips: [
            'Frequent cycling indicates oversized system or thermostat issue',
            'Adjust anticipator setting if available',
          ],
        },
        {
          number: 6,
          title: 'Count Cycles Per Hour',
          description: 'Observe for 2-3 hours and count how many times system turns on.',
          expected: '3-6 cycles per hour is normal. 2-3 is ideal.',
          tips: [
            'More than 6 cycles = short cycling',
            'Less than 2 cycles may indicate undersized system',
          ],
        },
        {
          number: 7,
          title: 'Adjust if Needed',
          description: 'If cycling too frequently, adjust anticipator (mechanical) or differential (digital).',
          tips: [
            'Mechanical: small movement of anticipator lever',
            'Digital: change temperature swing/differential in settings',
            'Consult manual for adjustment procedure',
          ],
        },
      ],
      troubleshooting: [
        { problem: 'Short cycling (under 5 min)', solution: 'Check filter, adjust anticipator, verify correct system size' },
        { problem: 'Long cycles (over 45 min)', solution: 'May indicate undersized system or extreme outdoor temps' },
        { problem: 'Temperature swings more than 3°F', solution: 'Adjust differential/swing setting or anticipator' },
        { problem: 'Never reaches setpoint', solution: 'System capacity issue, not thermostat - check HVAC equipment' },
      ],
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'basic': return 'bg-green-100 text-green-800 border-green-300';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-300';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-gray-100 text-gray-800 border-gray-300';
    }
  };

  const toggleStep = (stepNumber: number) => {
    const newCompleted = new Set(completedSteps);
    if (newCompleted.has(stepNumber)) {
      newCompleted.delete(stepNumber);
    } else {
      newCompleted.add(stepNumber);
    }
    setCompletedSteps(newCompleted);
  };

  const progress = selectedTest 
    ? (completedSteps.size / selectedTest.steps.length) * 100 
    : 0;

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
          <h1 className="text-4xl font-bold mb-2">Thermostat Testing Guide</h1>
          <p className="text-blue-100">Comprehensive testing procedures for all thermostat types</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!selectedTest ? (
          <>
            {/* Test Selection Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tests.map((test) => (
                <div
                  key={test.id}
                  onClick={() => {
                    setSelectedTest(test);
                    setCompletedSteps(new Set());
                  }}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden"
                >
                  <div className="h-2 bg-gradient-to-r from-blue-600 to-blue-500"></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getDifficultyColor(test.difficulty)}`}>
                        {test.difficulty.toUpperCase()}
                      </span>
                      <span className="text-sm text-gray-500">{test.steps.length} steps</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{test.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{test.description}</p>
                    
                    <div className="mb-3">
                      <p className="text-xs font-semibold text-gray-700 mb-1">Tools Needed:</p>
                      <div className="flex flex-wrap gap-1">
                        {test.tools.map((tool, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                            {tool}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center text-blue-600 font-medium text-sm">
                      <span>Start Test</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Reference */}
            <div className="mt-8 bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Reference: Common Thermostat Terminals</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="border-l-4 border-red-500 pl-4">
                  <p className="font-bold text-gray-900">R (Red)</p>
                  <p className="text-sm text-gray-600">24V power from transformer</p>
                </div>
                <div className="border-l-4 border-blue-500 pl-4">
                  <p className="font-bold text-gray-900">C (Blue/Black)</p>
                  <p className="text-sm text-gray-600">Common - 24V return path</p>
                </div>
                <div className="border-l-4 border-white-500 pl-4 border-gray-400">
                  <p className="font-bold text-gray-900">W (White)</p>
                  <p className="text-sm text-gray-600">Heat - Calls for heating</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <p className="font-bold text-gray-900">Y (Yellow)</p>
                  <p className="text-sm text-gray-600">Cool - Calls for cooling</p>
                </div>
                <div className="border-l-4 border-green-500 pl-4">
                  <p className="font-bold text-gray-900">G (Green)</p>
                  <p className="text-sm text-gray-600">Fan - Blower control</p>
                </div>
                <div className="border-l-4 border-orange-500 pl-4">
                  <p className="font-bold text-gray-900">O/B (Orange)</p>
                  <p className="text-sm text-gray-600">Heat pump reversing valve</p>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* Test Detail View */
          <div className="space-y-6">
            <button
              onClick={() => {
                setSelectedTest(null);
                setCompletedSteps(new Set());
              }}
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Test Selection
            </button>

            {/* Test Header */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getDifficultyColor(selectedTest.difficulty)}`}>
                    {selectedTest.difficulty.toUpperCase()}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Progress</p>
                  <p className="text-2xl font-bold text-blue-600">{Math.round(progress)}%</p>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{selectedTest.title}</h2>
              <p className="text-gray-600 mb-4">{selectedTest.description}</p>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 rounded-full h-3 mb-4">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>

              {/* Tools Needed */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2">Tools Required:</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTest.tools.map((tool, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* Safety Warnings */}
              {selectedTest.safetyWarnings.length > 0 && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
                  <div className="flex items-start">
                    <svg className="w-6 h-6 text-red-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <div>
                      <h4 className="font-bold text-red-800 mb-1">Safety Warnings:</h4>
                      <ul className="space-y-1">
                        {selectedTest.safetyWarnings.map((warning, idx) => (
                          <li key={idx} className="text-sm text-red-700">• {warning}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Test Steps */}
            <div className="space-y-4">
              {selectedTest.steps.map((step) => (
                <div
                  key={step.number}
                  className={`bg-white rounded-lg shadow-md overflow-hidden ${
                    completedSteps.has(step.number) ? 'border-2 border-green-500' : ''
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                            completedSteps.has(step.number)
                              ? 'bg-green-500 text-white'
                              : 'bg-blue-100 text-blue-700'
                          }`}>
                            {completedSteps.has(step.number) ? (
                              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            ) : (
                              step.number
                            )}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-gray-700 mb-3">{step.description}</p>

                          {step.expected && (
                            <div className="bg-green-50 border-l-4 border-green-500 p-3 mb-3">
                              <p className="text-sm font-semibold text-green-800">Expected Result:</p>
                              <p className="text-sm text-green-700">{step.expected}</p>
                            </div>
                          )}

                          {step.tips && step.tips.length > 0 && (
                            <div className="bg-blue-50 rounded-lg p-3">
                              <p className="text-sm font-semibold text-blue-800 mb-1">Tips:</p>
                              <ul className="space-y-1">
                                {step.tips.map((tip, idx) => (
                                  <li key={idx} className="text-sm text-blue-700">• {tip}</li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => toggleStep(step.number)}
                      className={`w-full mt-4 px-4 py-2 rounded-md font-medium transition-colors ${
                        completedSteps.has(step.number)
                          ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          : 'bg-blue-600 text-white hover:bg-blue-700'
                      }`}
                    >
                      {completedSteps.has(step.number) ? 'Mark as Incomplete' : 'Mark as Complete'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Troubleshooting Section */}
            {selectedTest.troubleshooting && selectedTest.troubleshooting.length > 0 && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Troubleshooting Common Issues</h3>
                <div className="space-y-4">
                  {selectedTest.troubleshooting.map((item, idx) => (
                    <div key={idx} className="border-l-4 border-yellow-500 pl-4 py-2">
                      <p className="font-bold text-gray-900 mb-1">Problem: {item.problem}</p>
                      <p className="text-gray-700">Solution: {item.solution}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Completion Message */}
            {progress === 100 && (
              <div className="bg-green-50 border-2 border-green-500 rounded-lg p-6 text-center">
                <svg className="w-16 h-16 text-green-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-green-800 mb-2">Test Complete!</h3>
                <p className="text-green-700">You've completed all steps for {selectedTest.title}.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
