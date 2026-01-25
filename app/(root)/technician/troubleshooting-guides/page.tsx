'use client';

import { useState } from 'react';
import Link from 'next/link';

type SystemType = 'all' | 'ac' | 'heat-pump' | 'furnace' | 'air-handler' | 'thermostat' | 'ductless';
type Severity = 'critical' | 'urgent' | 'moderate' | 'minor';

interface TroubleshootingGuide {
  id: string;
  title: string;
  systemType: SystemType;
  severity: Severity;
  symptom: string;
  possibleCauses: string[];
  diagnosticSteps: DiagnosticStep[];
  solutions: Solution[];
  toolsNeeded: string[];
  safetyWarnings?: string[];
  estimatedTime?: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
}

interface DiagnosticStep {
  step: number;
  description: string;
  expectedResult?: string;
  action: string;
}

interface Solution {
  issue: string;
  fix: string;
  partsCost?: string;
  laborTime?: string;
}

export default function TroubleshootingGuidesPage() {
  const [selectedSystemType, setSelectedSystemType] = useState<SystemType>('all');
  const [selectedSeverity, setSelectedSeverity] = useState<Severity | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGuide, setSelectedGuide] = useState<TroubleshootingGuide | null>(null);

  const systemTypes = [
    { id: 'all', name: 'All Systems', icon: '🏭' },
    { id: 'ac', name: 'Air Conditioner', icon: '❄️' },
    { id: 'heat-pump', name: 'Heat Pump', icon: '🔥' },
    { id: 'furnace', name: 'Furnace', icon: '🔥' },
    { id: 'air-handler', name: 'Air Handler', icon: '💨' },
    { id: 'thermostat', name: 'Thermostat', icon: '🌡️' },
    { id: 'ductless', name: 'Ductless/Mini-Split', icon: '📦' },
  ];

  const severityLevels = [
    { id: 'all', name: 'All Severities', color: 'bg-gray-100 text-gray-800' },
    { id: 'critical', name: 'Critical', color: 'bg-red-100 text-red-800' },
    { id: 'urgent', name: 'Urgent', color: 'bg-orange-100 text-orange-800' },
    { id: 'moderate', name: 'Moderate', color: 'bg-yellow-100 text-yellow-800' },
    { id: 'minor', name: 'Minor', color: 'bg-green-100 text-green-800' },
  ];

  const troubleshootingGuides: TroubleshootingGuide[] = [
    // Air Conditioner Issues
    {
      id: 'ac-no-cooling',
      title: 'AC Not Cooling - Warm Air Blowing',
      systemType: 'ac',
      severity: 'urgent',
      symptom: 'Air conditioner is running but blowing warm air instead of cold',
      possibleCauses: [
        'Low refrigerant charge (leak)',
        'Dirty condenser coil',
        'Failed compressor',
        'Frozen evaporator coil',
        'Bad TXV or metering device',
        'Reversed refrigerant lines',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check thermostat settings',
          expectedResult: 'Set to COOL mode, temperature below room temp',
          action: 'Verify mode and setpoint are correct',
        },
        {
          step: 2,
          description: 'Check air filter',
          expectedResult: 'Clean filter with good airflow',
          action: 'Replace if dirty or clogged',
        },
        {
          step: 3,
          description: 'Inspect outdoor unit',
          expectedResult: 'Condenser fan running, coil clean',
          action: 'Clean coil if dirty, check fan operation',
        },
        {
          step: 4,
          description: 'Check refrigerant pressures',
          expectedResult: 'Suction: 60-70 PSI, Liquid: 200-250 PSI (varies by temp)',
          action: 'Connect gauges and measure pressures',
        },
        {
          step: 5,
          description: 'Check superheat and subcooling',
          expectedResult: 'Superheat: 8-12°F, Subcool: 10-15°F',
          action: 'Calculate from pressure and temp readings',
        },
        {
          step: 6,
          description: 'Inspect evaporator coil',
          expectedResult: 'Cool to touch, no ice buildup',
          action: 'Check for freezing or restrictions',
        },
      ],
      solutions: [
        {
          issue: 'Low refrigerant',
          fix: 'Find and repair leak, evacuate system, recharge to specs',
          partsCost: '$50-200',
          laborTime: '2-4 hours',
        },
        {
          issue: 'Dirty condenser',
          fix: 'Clean condenser coil with coil cleaner and water',
          partsCost: '$15',
          laborTime: '30 minutes',
        },
        {
          issue: 'Failed compressor',
          fix: 'Replace compressor or entire outdoor unit',
          partsCost: '$800-2000',
          laborTime: '4-8 hours',
        },
        {
          issue: 'Frozen evaporator',
          fix: 'Thaw coil, find root cause (airflow/refrigerant)',
          partsCost: '$0-100',
          laborTime: '1-3 hours',
        },
      ],
      toolsNeeded: ['Manifold gauges', 'Thermometer', 'Multimeter', 'Leak detector'],
      safetyWarnings: [
        'Turn off power before servicing',
        'Wear safety glasses when working with refrigerant',
        'Do not vent refrigerant to atmosphere - EPA violation',
      ],
      estimatedTime: '1-4 hours',
      skillLevel: 'intermediate',
    },
    {
      id: 'ac-not-turning-on',
      title: 'AC Unit Will Not Turn On',
      systemType: 'ac',
      severity: 'critical',
      symptom: 'Air conditioner does not start when thermostat calls for cooling',
      possibleCauses: [
        'Tripped breaker or blown fuse',
        'Bad contactor',
        'Failed capacitor',
        'Thermostat issue',
        'Low voltage wiring problem',
        'Safety switch triggered',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check circuit breaker',
          expectedResult: 'Breaker in ON position',
          action: 'Reset breaker if tripped',
        },
        {
          step: 2,
          description: 'Check disconnect switch',
          expectedResult: 'Switch in ON position',
          action: 'Turn on if off',
        },
        {
          step: 3,
          description: 'Test thermostat',
          expectedResult: '24V between R and Y terminals',
          action: 'Measure voltage with multimeter',
        },
        {
          step: 4,
          description: 'Check contactor',
          expectedResult: 'Contacts close when energized',
          action: 'Test coil voltage and contact operation',
        },
        {
          step: 5,
          description: 'Test capacitor',
          expectedResult: 'Capacitance within 6% of rating',
          action: 'Use capacitor tester or multimeter',
        },
        {
          step: 6,
          description: 'Check float switch or safety switches',
          expectedResult: 'Switches closed (continuity)',
          action: 'Test each safety switch for continuity',
        },
      ],
      solutions: [
        {
          issue: 'Tripped breaker',
          fix: 'Reset breaker, investigate cause if trips again',
          partsCost: '$0',
          laborTime: '5 minutes',
        },
        {
          issue: 'Bad contactor',
          fix: 'Replace contactor',
          partsCost: '$15-40',
          laborTime: '20 minutes',
        },
        {
          issue: 'Failed capacitor',
          fix: 'Replace run/start capacitor',
          partsCost: '$10-30',
          laborTime: '15 minutes',
        },
        {
          issue: 'Thermostat problem',
          fix: 'Replace thermostat or repair wiring',
          partsCost: '$50-200',
          laborTime: '30-60 minutes',
        },
      ],
      toolsNeeded: ['Multimeter', 'Screwdriver', 'Capacitor tester', 'Wire stripper'],
      safetyWarnings: [
        'Turn off all power before testing',
        'Discharge capacitor before touching terminals',
        'High voltage present - risk of electrocution',
      ],
      estimatedTime: '30 minutes - 2 hours',
      skillLevel: 'beginner',
    },
    {
      id: 'ac-short-cycling',
      title: 'Air Conditioner Short Cycling',
      systemType: 'ac',
      severity: 'urgent',
      symptom: 'AC turns on and off repeatedly in short intervals (less than 5 minutes)',
      possibleCauses: [
        'Dirty air filter',
        'Refrigerant overcharge',
        'Oversized system',
        'Bad thermostat',
        'Dirty evaporator coil',
        'Low refrigerant',
        'Faulty compressor',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check air filter',
          expectedResult: 'Clean filter',
          action: 'Replace if dirty',
        },
        {
          step: 2,
          description: 'Monitor cycle times',
          expectedResult: 'Should run 10-15 minutes minimum',
          action: 'Time on/off cycles',
        },
        {
          step: 3,
          description: 'Check refrigerant pressures',
          expectedResult: 'Pressures within normal range',
          action: 'Connect gauges and measure',
        },
        {
          step: 4,
          description: 'Test thermostat anticipator',
          expectedResult: 'Proper differential setting',
          action: 'Adjust or replace thermostat',
        },
        {
          step: 5,
          description: 'Check for frozen coil',
          expectedResult: 'No ice on evaporator',
          action: 'Inspect indoor coil',
        },
      ],
      solutions: [
        {
          issue: 'Dirty filter',
          fix: 'Replace air filter',
          partsCost: '$10-30',
          laborTime: '5 minutes',
        },
        {
          issue: 'Overcharged system',
          fix: 'Recover excess refrigerant to proper charge',
          partsCost: '$0',
          laborTime: '30 minutes',
        },
        {
          issue: 'Bad thermostat',
          fix: 'Replace thermostat',
          partsCost: '$50-200',
          laborTime: '30 minutes',
        },
        {
          issue: 'Oversized unit',
          fix: 'Replace with properly sized unit',
          partsCost: '$3000-6000',
          laborTime: '1 day',
        },
      ],
      toolsNeeded: ['Manifold gauges', 'Thermometer', 'Multimeter'],
      estimatedTime: '1-2 hours',
      skillLevel: 'intermediate',
    },

    // Heat Pump Issues
    {
      id: 'hp-no-heat',
      title: 'Heat Pump Not Heating',
      systemType: 'heat-pump',
      severity: 'critical',
      symptom: 'Heat pump runs but produces no heat in heating mode',
      possibleCauses: [
        'Reversing valve stuck or failed',
        'Low refrigerant charge',
        'Defrost cycle stuck on',
        'Outdoor temperature too low',
        'Failed compressor',
        'Bad defrost board',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check outdoor temperature',
          expectedResult: 'Above heat pump minimum (typically 25°F)',
          action: 'Verify heat pump rated for current temp',
        },
        {
          step: 2,
          description: 'Test reversing valve',
          expectedResult: 'Valve energized in heat mode, hot suction line',
          action: 'Check 24V to reversing valve solenoid',
        },
        {
          step: 3,
          description: 'Check refrigerant pressures',
          expectedResult: 'Pressures appropriate for heating mode',
          action: 'Connect gauges and measure',
        },
        {
          step: 4,
          description: 'Inspect outdoor coil',
          expectedResult: 'Not heavily frosted',
          action: 'Check frost pattern and defrost operation',
        },
        {
          step: 5,
          description: 'Test defrost cycle',
          expectedResult: 'Initiates when needed, terminates properly',
          action: 'Force defrost cycle and monitor',
        },
      ],
      solutions: [
        {
          issue: 'Stuck reversing valve',
          fix: 'Replace reversing valve',
          partsCost: '$150-300',
          laborTime: '3-4 hours',
        },
        {
          issue: 'Low refrigerant',
          fix: 'Repair leak and recharge system',
          partsCost: '$100-400',
          laborTime: '2-4 hours',
        },
        {
          issue: 'Bad defrost board',
          fix: 'Replace defrost control board',
          partsCost: '$80-200',
          laborTime: '1 hour',
        },
        {
          issue: 'Temperature too low',
          fix: 'Install auxiliary heat or upgrade to cold-climate HP',
          partsCost: '$500-2000',
          laborTime: '4-8 hours',
        },
      ],
      toolsNeeded: ['Manifold gauges', 'Thermometer', 'Multimeter', 'Amp clamp'],
      safetyWarnings: [
        'Use caution when testing in cold weather',
        'Do not bypass defrost safety controls',
      ],
      estimatedTime: '2-4 hours',
      skillLevel: 'advanced',
    },
    {
      id: 'hp-constant-defrost',
      title: 'Heat Pump Constantly in Defrost',
      systemType: 'heat-pump',
      severity: 'urgent',
      symptom: 'Heat pump frequently enters defrost mode or stays in defrost',
      possibleCauses: [
        'Bad defrost sensor',
        'Failed defrost board',
        'Low airflow',
        'Low refrigerant',
        'Bad defrost thermostat',
        'Restricted outdoor coil',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check defrost sensor',
          expectedResult: 'Proper resistance at various temps',
          action: 'Test sensor resistance',
        },
        {
          step: 2,
          description: 'Inspect outdoor coil',
          expectedResult: 'Clean, no restrictions',
          action: 'Clean if blocked',
        },
        {
          step: 3,
          description: 'Test defrost thermostat',
          expectedResult: 'Opens/closes at correct temps',
          action: 'Test continuity at different temps',
        },
        {
          step: 4,
          description: 'Check defrost timing',
          expectedResult: 'Defrost every 60-90 minutes for 5-10 minutes',
          action: 'Monitor defrost frequency',
        },
        {
          step: 5,
          description: 'Verify refrigerant charge',
          expectedResult: 'Proper superheat/subcooling',
          action: 'Measure and calculate',
        },
      ],
      solutions: [
        {
          issue: 'Bad defrost sensor',
          fix: 'Replace defrost sensor',
          partsCost: '$30-80',
          laborTime: '30 minutes',
        },
        {
          issue: 'Failed defrost board',
          fix: 'Replace defrost control',
          partsCost: '$80-200',
          laborTime: '1 hour',
        },
        {
          issue: 'Low airflow',
          fix: 'Clean filter, check blower, clean coil',
          partsCost: '$20-100',
          laborTime: '1-2 hours',
        },
      ],
      toolsNeeded: ['Multimeter', 'Ohmmeter', 'Thermometer', 'Manifold gauges'],
      estimatedTime: '1-3 hours',
      skillLevel: 'intermediate',
    },

    // Furnace Issues
    {
      id: 'furnace-no-ignition',
      title: 'Gas Furnace Won\'t Ignite',
      systemType: 'furnace',
      severity: 'critical',
      symptom: 'Furnace runs through startup but does not ignite',
      possibleCauses: [
        'Bad igniter (hot surface igniter)',
        'Failed gas valve',
        'No gas supply',
        'Dirty flame sensor',
        'Bad control board',
        'Pressure switch issue',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check gas supply',
          expectedResult: 'Gas valve open, pilot light on (if standing pilot)',
          action: 'Verify gas is flowing to furnace',
        },
        {
          step: 2,
          description: 'Test hot surface igniter',
          expectedResult: 'Glows bright orange/white',
          action: 'Observe during startup sequence',
        },
        {
          step: 3,
          description: 'Check pressure switches',
          expectedResult: 'Close when inducer runs',
          action: 'Test continuity during operation',
        },
        {
          step: 4,
          description: 'Test gas valve',
          expectedResult: '24V to valve when igniter is hot',
          action: 'Measure voltage at valve terminals',
        },
        {
          step: 5,
          description: 'Inspect flame sensor',
          expectedResult: 'Clean, no corrosion',
          action: 'Clean or replace if dirty',
        },
        {
          step: 6,
          description: 'Check LED fault codes',
          expectedResult: 'Flashing pattern indicates specific fault',
          action: 'Count flashes and reference manual',
        },
      ],
      solutions: [
        {
          issue: 'Bad igniter',
          fix: 'Replace hot surface igniter',
          partsCost: '$30-80',
          laborTime: '30 minutes',
        },
        {
          issue: 'Failed gas valve',
          fix: 'Replace gas valve',
          partsCost: '$100-300',
          laborTime: '1-2 hours',
        },
        {
          issue: 'Dirty flame sensor',
          fix: 'Clean flame sensor with steel wool',
          partsCost: '$0',
          laborTime: '10 minutes',
        },
        {
          issue: 'Bad pressure switch',
          fix: 'Replace pressure switch',
          partsCost: '$40-100',
          laborTime: '30 minutes',
        },
      ],
      toolsNeeded: ['Multimeter', 'Screwdriver', 'Steel wool', 'Flashlight'],
      safetyWarnings: [
        'Turn off gas and power before servicing',
        'Check for gas leaks after repairs',
        'Never bypass safety switches',
      ],
      estimatedTime: '30 minutes - 2 hours',
      skillLevel: 'intermediate',
    },
    {
      id: 'furnace-flame-sensor',
      title: 'Furnace Lights Then Shuts Off',
      systemType: 'furnace',
      severity: 'urgent',
      symptom: 'Furnace ignites but shuts down after a few seconds',
      possibleCauses: [
        'Dirty flame sensor',
        'Bad flame sensor',
        'Insufficient flame signal',
        'Grounding issue',
        'Failed control board',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Observe flame',
          expectedResult: 'Strong, steady blue flame',
          action: 'Watch ignition sequence',
        },
        {
          step: 2,
          description: 'Inspect flame sensor',
          expectedResult: 'Clean, positioned in flame',
          action: 'Remove and clean with steel wool',
        },
        {
          step: 3,
          description: 'Test flame sensor current',
          expectedResult: '0.5 to 10 microamps DC',
          action: 'Measure with microamp meter',
        },
        {
          step: 4,
          description: 'Check sensor positioning',
          expectedResult: 'Sensor in hottest part of flame',
          action: 'Adjust position if needed',
        },
        {
          step: 5,
          description: 'Test ground connection',
          expectedResult: 'Good ground to furnace chassis',
          action: 'Check continuity',
        },
      ],
      solutions: [
        {
          issue: 'Dirty flame sensor',
          fix: 'Clean flame sensor with fine steel wool',
          partsCost: '$0',
          laborTime: '10 minutes',
        },
        {
          issue: 'Bad flame sensor',
          fix: 'Replace flame sensor',
          partsCost: '$15-40',
          laborTime: '15 minutes',
        },
        {
          issue: 'Weak flame',
          fix: 'Clean burners, adjust gas pressure',
          partsCost: '$0-50',
          laborTime: '30-60 minutes',
        },
        {
          issue: 'Bad control board',
          fix: 'Replace furnace control board',
          partsCost: '$150-400',
          laborTime: '1-2 hours',
        },
      ],
      toolsNeeded: ['Multimeter', 'Microamp meter', 'Steel wool', 'Screwdriver'],
      estimatedTime: '15 minutes - 1 hour',
      skillLevel: 'beginner',
    },
    {
      id: 'furnace-loud-bang',
      title: 'Loud Bang When Furnace Starts',
      systemType: 'furnace',
      severity: 'urgent',
      symptom: 'Furnace makes loud banging or booming noise on ignition',
      possibleCauses: [
        'Delayed ignition',
        'Dirty burners',
        'Gas pressure too high',
        'Cracked heat exchanger',
        'Improper air/fuel mixture',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Observe ignition sequence',
          expectedResult: 'All burners light immediately',
          action: 'Watch for delayed lighting',
        },
        {
          step: 2,
          description: 'Inspect burners',
          expectedResult: 'Clean, no rust or debris',
          action: 'Remove and clean burners',
        },
        {
          step: 3,
          description: 'Check gas pressure',
          expectedResult: '3.5" WC natural gas, 11" WC propane',
          action: 'Measure with manometer',
        },
        {
          step: 4,
          description: 'Check igniter timing',
          expectedResult: 'Igniter hot before gas valve opens',
          action: 'Time igniter warmup',
        },
        {
          step: 5,
          description: 'Inspect heat exchanger',
          expectedResult: 'No cracks or holes',
          action: 'Visual inspection and camera if needed',
        },
      ],
      solutions: [
        {
          issue: 'Dirty burners',
          fix: 'Remove and clean burner assembly',
          partsCost: '$0',
          laborTime: '1 hour',
        },
        {
          issue: 'High gas pressure',
          fix: 'Adjust gas pressure to specification',
          partsCost: '$0',
          laborTime: '30 minutes',
        },
        {
          issue: 'Cracked heat exchanger',
          fix: 'Replace heat exchanger or furnace',
          partsCost: '$500-2000',
          laborTime: '4-8 hours',
        },
      ],
      toolsNeeded: ['Manometer', 'Flashlight', 'Screwdriver', 'Wire brush'],
      safetyWarnings: [
        'Cracked heat exchanger can leak carbon monoxide',
        'Do not operate furnace if CO is suspected',
        'Tag out and shut down if heat exchanger cracked',
      ],
      estimatedTime: '1-3 hours',
      skillLevel: 'intermediate',
    },

    // Thermostat Issues
    {
      id: 'thermostat-blank',
      title: 'Thermostat Display Blank',
      systemType: 'thermostat',
      severity: 'moderate',
      symptom: 'Thermostat screen is completely blank or dim',
      possibleCauses: [
        'No power (batteries dead)',
        'Blown fuse on control board',
        'Tripped circuit breaker',
        'Bad transformer',
        'Loose wiring',
        'Failed thermostat',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check batteries (if battery powered)',
          expectedResult: 'Fresh batteries installed',
          action: 'Replace batteries',
        },
        {
          step: 2,
          description: 'Test for 24V power',
          expectedResult: '24V AC between R and C terminals',
          action: 'Measure voltage with multimeter',
        },
        {
          step: 3,
          description: 'Check furnace/air handler door',
          expectedResult: 'Door fully closed',
          action: 'Ensure door switch is engaged',
        },
        {
          step: 4,
          description: 'Inspect control board fuse',
          expectedResult: 'Fuse intact',
          action: 'Test fuse continuity',
        },
        {
          step: 5,
          description: 'Test transformer output',
          expectedResult: '24V AC',
          action: 'Measure at transformer terminals',
        },
      ],
      solutions: [
        {
          issue: 'Dead batteries',
          fix: 'Replace batteries',
          partsCost: '$5',
          laborTime: '2 minutes',
        },
        {
          issue: 'Blown fuse',
          fix: 'Replace 3A or 5A fuse on control board',
          partsCost: '$1-5',
          laborTime: '10 minutes',
        },
        {
          issue: 'Bad transformer',
          fix: 'Replace 40VA transformer',
          partsCost: '$20-50',
          laborTime: '30 minutes',
        },
        {
          issue: 'Failed thermostat',
          fix: 'Replace thermostat',
          partsCost: '$50-200',
          laborTime: '30 minutes',
        },
      ],
      toolsNeeded: ['Multimeter', 'Screwdriver', 'Wire stripper'],
      estimatedTime: '15 minutes - 1 hour',
      skillLevel: 'beginner',
    },

    // Air Handler Issues
    {
      id: 'air-handler-no-air',
      title: 'No Air Coming From Vents',
      systemType: 'air-handler',
      severity: 'critical',
      symptom: 'Air handler runs but little or no air comes from supply vents',
      possibleCauses: [
        'Extremely dirty filter',
        'Blower wheel clogged',
        'Failed blower motor',
        'Bad blower capacitor',
        'Closed or blocked dampers',
        'Ductwork disconnected',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Check air filter',
          expectedResult: 'Clean filter',
          action: 'Replace if dirty',
        },
        {
          step: 2,
          description: 'Inspect blower wheel',
          expectedResult: 'Spinning freely, clean',
          action: 'Remove and clean if clogged',
        },
        {
          step: 3,
          description: 'Test blower motor',
          expectedResult: 'Motor runs when energized',
          action: 'Test motor directly',
        },
        {
          step: 4,
          description: 'Check capacitor',
          expectedResult: 'Within 6% of rating',
          action: 'Test with capacitor meter',
        },
        {
          step: 5,
          description: 'Inspect ductwork',
          expectedResult: 'All connections intact',
          action: 'Check for disconnected or collapsed ducts',
        },
      ],
      solutions: [
        {
          issue: 'Dirty filter',
          fix: 'Replace air filter',
          partsCost: '$10-30',
          laborTime: '5 minutes',
        },
        {
          issue: 'Clogged blower',
          fix: 'Clean blower wheel',
          partsCost: '$0',
          laborTime: '1 hour',
        },
        {
          issue: 'Bad motor',
          fix: 'Replace blower motor',
          partsCost: '$150-400',
          laborTime: '2-3 hours',
        },
        {
          issue: 'Bad capacitor',
          fix: 'Replace blower capacitor',
          partsCost: '$15-30',
          laborTime: '20 minutes',
        },
      ],
      toolsNeeded: ['Screwdriver', 'Multimeter', 'Capacitor tester', 'Flashlight'],
      estimatedTime: '30 minutes - 3 hours',
      skillLevel: 'intermediate',
    },

    // Ductless/Mini-Split Issues
    {
      id: 'ductless-error-code',
      title: 'Mini-Split Displaying Error Code',
      systemType: 'ductless',
      severity: 'moderate',
      symptom: 'Indoor or outdoor unit showing error code on display',
      possibleCauses: [
        'Communication error',
        'Sensor failure',
        'Refrigerant issue',
        'Electrical problem',
        'Dirty filter or coil',
      ],
      diagnosticSteps: [
        {
          step: 1,
          description: 'Record error code',
          expectedResult: 'Note exact code displayed',
          action: 'Write down or photograph error code',
        },
        {
          step: 2,
          description: 'Reference manufacturer manual',
          expectedResult: 'Find code definition',
          action: 'Look up error code meaning',
        },
        {
          step: 3,
          description: 'Check power and communication wiring',
          expectedResult: 'All connections secure',
          action: 'Inspect and tighten connections',
        },
        {
          step: 4,
          description: 'Test sensors (if sensor error)',
          expectedResult: 'Proper resistance values',
          action: 'Measure sensor resistance',
        },
        {
          step: 5,
          description: 'Reset system',
          expectedResult: 'Error clears',
          action: 'Power cycle the system',
        },
      ],
      solutions: [
        {
          issue: 'Communication error',
          fix: 'Check/repair communication wiring',
          partsCost: '$0-50',
          laborTime: '30-60 minutes',
        },
        {
          issue: 'Bad sensor',
          fix: 'Replace temperature sensor',
          partsCost: '$30-100',
          laborTime: '1 hour',
        },
        {
          issue: 'Dirty filter',
          fix: 'Clean or replace filter',
          partsCost: '$0-20',
          laborTime: '10 minutes',
        },
      ],
      toolsNeeded: ['Multimeter', 'Screwdriver', 'Ohmmeter', 'Manual'],
      estimatedTime: '30 minutes - 2 hours',
      skillLevel: 'intermediate',
    },
  ];

  const filteredGuides = troubleshootingGuides.filter((guide) => {
    const matchesSystem = selectedSystemType === 'all' || guide.systemType === selectedSystemType;
    const matchesSeverity = selectedSeverity === 'all' || guide.severity === selectedSeverity;
    const matchesSearch =
      searchTerm === '' ||
      guide.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.symptom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guide.possibleCauses.some((cause) => cause.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesSystem && matchesSeverity && matchesSearch;
  });

  const getSeverityBadge = (severity: Severity) => {
    const badges: Record<Severity, { bg: string; text: string; icon: string }> = {
      critical: { bg: 'bg-red-100', text: 'text-red-800', icon: '🚨' },
      urgent: { bg: 'bg-orange-100', text: 'text-orange-800', icon: '⚠️' },
      moderate: { bg: 'bg-yellow-100', text: 'text-yellow-800', icon: '⚡' },
      minor: { bg: 'bg-green-100', text: 'text-green-800', icon: 'ℹ️' },
    };
    return badges[severity];
  };

  const getSkillBadge = (level: string) => {
    const badges: Record<string, { bg: string; text: string }> = {
      beginner: { bg: 'bg-blue-100', text: 'text-blue-800' },
      intermediate: { bg: 'bg-purple-100', text: 'text-purple-800' },
      advanced: { bg: 'bg-indigo-100', text: 'text-indigo-800' },
    };
    return badges[level] || badges.beginner;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/technician"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-4 transition-colors"
          >
            <span className="mr-2">←</span> Back to Technician Tools
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🔍 Troubleshooting Guides</h1>
          <p className="text-gray-600">
            Step-by-step diagnostic procedures for common HVAC problems
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="mb-4">
            <input
              type="text"
              placeholder="🔍 Search by symptom, problem, or cause..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* System Type Filter */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by System Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
              {systemTypes.map((system) => (
                <button
                  key={system.id}
                  onClick={() => setSelectedSystemType(system.id as SystemType)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedSystemType === system.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{system.icon}</span>
                  <span className="hidden lg:inline">{system.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Severity Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by Severity
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {severityLevels.map((severity) => (
                <button
                  key={severity.id}
                  onClick={() => setSelectedSeverity(severity.id as Severity | 'all')}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedSeverity === severity.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : `${severity.color} hover:opacity-80`
                  }`}
                >
                  {severity.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-700">
            Found <span className="font-semibold">{filteredGuides.length}</span> troubleshooting guide{filteredGuides.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => {
            const severityBadge = getSeverityBadge(guide.severity);
            const skillBadge = getSkillBadge(guide.skillLevel);
            const systemIcon = systemTypes.find((s) => s.id === guide.systemType)?.icon;

            return (
              <div
                key={guide.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedGuide(guide)}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-2xl">{systemIcon}</span>
                    <div className="flex gap-2">
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${severityBadge.bg} ${severityBadge.text}`}>
                        {severityBadge.icon} {guide.severity.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{guide.title}</h3>

                  {/* Symptom */}
                  <p className="text-sm text-gray-600 mb-4">{guide.symptom}</p>

                  {/* Quick Info */}
                  <div className="flex flex-wrap gap-2 mb-4 text-xs">
                    <span className={`px-2 py-1 rounded ${skillBadge.bg} ${skillBadge.text} font-semibold`}>
                      {guide.skillLevel}
                    </span>
                    {guide.estimatedTime && (
                      <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        ⏱️ {guide.estimatedTime}
                      </span>
                    )}
                  </div>

                  {/* Possible Causes Preview */}
                  <div className="mb-4">
                    <p className="text-xs font-semibold text-gray-700 mb-1">Common Causes:</p>
                    <ul className="text-xs text-gray-600 space-y-1">
                      {guide.possibleCauses.slice(0, 3).map((cause, idx) => (
                        <li key={idx}>• {cause}</li>
                      ))}
                      {guide.possibleCauses.length > 3 && (
                        <li className="text-blue-600 font-semibold">+ {guide.possibleCauses.length - 3} more</li>
                      )}
                    </ul>
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    View Full Guide
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredGuides.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg mb-2">No troubleshooting guides found</p>
            <p className="text-gray-500">Try adjusting your filters or search terms</p>
          </div>
        )}

        {/* Guide Detail Modal */}
        {selectedGuide && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedGuide(null)}
          >
            <div
              className="bg-white rounded-lg shadow-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-3xl">
                        {systemTypes.find((s) => s.id === selectedGuide.systemType)?.icon}
                      </span>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedGuide.title}</h2>
                    </div>
                    <p className="text-gray-600 text-lg">{selectedGuide.symptom}</p>
                  </div>
                  <button
                    onClick={() => setSelectedGuide(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      getSeverityBadge(selectedGuide.severity).bg
                    } ${getSeverityBadge(selectedGuide.severity).text}`}
                  >
                    {getSeverityBadge(selectedGuide.severity).icon} {selectedGuide.severity.toUpperCase()}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      getSkillBadge(selectedGuide.skillLevel).bg
                    } ${getSkillBadge(selectedGuide.skillLevel).text}`}
                  >
                    {selectedGuide.skillLevel.charAt(0).toUpperCase() + selectedGuide.skillLevel.slice(1)} Level
                  </span>
                  {selectedGuide.estimatedTime && (
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-gray-100 text-gray-800">
                      ⏱️ {selectedGuide.estimatedTime}
                    </span>
                  )}
                </div>

                {/* Safety Warnings */}
                {selectedGuide.safetyWarnings && selectedGuide.safetyWarnings.length > 0 && (
                  <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded">
                    <h3 className="text-lg font-bold text-red-900 mb-2">⚠️ Safety Warnings</h3>
                    <ul className="space-y-1">
                      {selectedGuide.safetyWarnings.map((warning, idx) => (
                        <li key={idx} className="text-sm text-red-800">
                          • {warning}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tools Needed */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">🧰 Tools Needed</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedGuide.toolsNeeded.map((tool, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Possible Causes */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">🔎 Possible Causes</h3>
                  <ul className="space-y-2">
                    {selectedGuide.possibleCauses.map((cause, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        <span className="text-gray-700">{cause}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Diagnostic Steps */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">📋 Diagnostic Steps</h3>
                  <div className="space-y-4">
                    {selectedGuide.diagnosticSteps.map((step) => (
                      <div key={step.step} className="border-l-4 border-blue-500 pl-4 py-2">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                            {step.step}
                          </span>
                          <h4 className="font-semibold text-gray-900">{step.description}</h4>
                        </div>
                        <p className="text-sm text-gray-600 ml-8 mb-1">
                          <strong>Action:</strong> {step.action}
                        </p>
                        {step.expectedResult && (
                          <p className="text-sm text-green-700 ml-8">
                            <strong>Expected:</strong> {step.expectedResult}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Solutions */}
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-3">✅ Solutions</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {selectedGuide.solutions.map((solution, idx) => (
                      <div key={idx} className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <h4 className="font-semibold text-gray-900 mb-2">{solution.issue}</h4>
                        <p className="text-sm text-gray-700 mb-2">{solution.fix}</p>
                        <div className="flex gap-3 text-xs text-gray-600">
                          {solution.partsCost && (
                            <span className="bg-white px-2 py-1 rounded">
                              💰 Parts: {solution.partsCost}
                            </span>
                          )}
                          {solution.laborTime && (
                            <span className="bg-white px-2 py-1 rounded">
                              ⏱️ Time: {solution.laborTime}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    📄 Print Guide
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors">
                    📧 Email Guide
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
