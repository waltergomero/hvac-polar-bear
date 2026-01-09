'use client';

import { useState } from 'react';
import Link from 'next/link';

type Topic = {
  id: string;
  title: string;
  category: string;
  content: {
    overview: string;
    keyPoints: string[];
    details: string[];
    tips?: string[];
    warnings?: string[];
  };
};

export default function HVACBasicsPage() {
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const topics: Topic[] = [
    {
      id: 'how-hvac-works',
      title: 'How HVAC Systems Work',
      category: 'fundamentals',
      content: {
        overview: 'HVAC stands for Heating, Ventilation, and Air Conditioning. It\'s the technology used to provide indoor comfort by controlling temperature, humidity, and air quality.',
        keyPoints: [
          'HVAC systems transfer heat from one place to another',
          'Cooling systems remove heat from indoor air',
          'Heating systems add heat to indoor air',
          'Ventilation systems exchange indoor and outdoor air',
          'All components work together to maintain comfort',
        ],
        details: [
          'The refrigeration cycle is the basis for air conditioning. It uses a refrigerant that absorbs heat as it evaporates and releases heat as it condenses.',
          'The four main components are: compressor, condenser, expansion valve, and evaporator.',
          'The compressor pumps refrigerant through the system and raises its pressure and temperature.',
          'The condenser (outdoor unit) releases heat to the outside air.',
          'The expansion valve reduces refrigerant pressure, causing it to cool.',
          'The evaporator (indoor unit) absorbs heat from your home\'s air.',
          'A blower fan circulates air over the evaporator coil to distribute cool air.',
          'The thermostat controls when the system runs based on your temperature settings.',
        ],
        tips: [
          'Understanding the basics helps you communicate better with technicians',
          'Knowing how your system works can help you identify potential problems early',
          'Regular maintenance keeps all components working efficiently',
        ],
      },
    },
    {
      id: 'types-of-systems',
      title: 'Types of HVAC Systems',
      category: 'fundamentals',
      content: {
        overview: 'There are several types of HVAC systems, each with advantages for different homes and climates.',
        keyPoints: [
          'Central Air Conditioning - Most common in US homes',
          'Heat Pumps - Efficient heating and cooling',
          'Ductless Mini-Splits - Flexible zoning options',
          'Package Units - All-in-one systems',
          'Geothermal Systems - Ultra-efficient ground-source',
        ],
        details: [
          'Central AC uses ductwork to distribute cooled air throughout your home. It pairs with a furnace or heat pump for heating.',
          'Heat Pumps can both heat and cool by reversing the refrigeration cycle. They\'re very efficient in moderate climates.',
          'Ductless Mini-Splits have an outdoor unit connected to one or more indoor units. No ductwork needed.',
          'Package Units contain all components in one outdoor cabinet. Common in commercial buildings and some homes.',
          'Geothermal (Ground-Source) systems use stable ground temperatures for ultra-efficient operation.',
          'Dual Fuel Systems combine a heat pump with a gas furnace for optimal efficiency in all conditions.',
          'Window/Portable Units are self-contained systems for cooling single rooms.',
        ],
        tips: [
          'Choose based on your climate, home size, and budget',
          'Heat pumps work best in moderate climates',
          'Ductless systems are great for additions or homes without ductwork',
          'Consult a professional for proper system sizing',
        ],
      },
    },
    {
      id: 'energy-efficiency',
      title: 'Energy Efficiency Ratings',
      category: 'efficiency',
      content: {
        overview: 'HVAC efficiency ratings help you compare systems and understand operating costs.',
        keyPoints: [
          'SEER - Seasonal Energy Efficiency Ratio (Cooling)',
          'HSPF - Heating Seasonal Performance Factor (Heating)',
          'AFUE - Annual Fuel Utilization Efficiency (Furnaces)',
          'EER - Energy Efficiency Ratio (Steady-state cooling)',
          'COP - Coefficient of Performance (Heat pumps)',
        ],
        details: [
          'SEER measures cooling efficiency. Higher numbers mean better efficiency. Minimum is 14 SEER; high-efficiency units are 18+ SEER.',
          'SEER2 is the new testing standard as of 2023, replacing SEER. It uses more realistic test conditions.',
          'HSPF measures heat pump heating efficiency. Minimum is 8.2 HSPF; high-efficiency is 10+ HSPF.',
          'AFUE measures furnace efficiency as a percentage. 80% AFUE means 80% of fuel becomes heat, 20% is lost. High-efficiency furnaces are 95%+ AFUE.',
          'EER measures efficiency at a specific outdoor temperature (95°F). Important for hot climates.',
          'ENERGY STAR certification means the system meets strict efficiency guidelines.',
          'Higher efficiency systems cost more upfront but save money on utility bills.',
          'ROI on high-efficiency systems depends on your climate and energy costs.',
        ],
        tips: [
          'Check minimum SEER requirements for your region',
          'Higher SEER doesn\'t always mean better - consider your climate',
          'Look for ENERGY STAR certification',
          'Calculate payback period based on your energy costs',
          'Variable-speed systems often provide better real-world efficiency',
        ],
      },
    },
    {
      id: 'thermostat-basics',
      title: 'Understanding Your Thermostat',
      category: 'components',
      content: {
        overview: 'The thermostat is your HVAC system\'s control center, managing temperature and system operation.',
        keyPoints: [
          'Thermostats sense temperature and control system operation',
          'Programmable models save energy with scheduled setbacks',
          'Smart thermostats learn your patterns and optimize automatically',
          'Proper location is critical for accurate temperature sensing',
          'Many features beyond basic temperature control',
        ],
        details: [
          'Mechanical thermostats use bimetallic strips or gas-filled bellows. Simple but less accurate.',
          'Digital thermostats provide precise temperature control, usually within 0.5°F.',
          'Programmable thermostats let you set different temperatures for different times of day.',
          'Smart/WiFi thermostats can be controlled remotely via smartphone and learn your preferences.',
          'Common thermostat wires: R (power), C (common), W (heat), Y (cooling), G (fan), O/B (heat pump reversing valve).',
          'Temperature differential (swing) determines how much temperature varies before the system turns on/off.',
          'Anticipator settings help prevent temperature overshooting.',
          'Some thermostats have features like humidity control, air quality monitoring, and occupancy sensing.',
        ],
        tips: [
          'Install away from windows, doors, and direct sunlight',
          'Keep 5-6 inches clearance around thermostat for accurate readings',
          'Program setbacks of 7-10°F for 8 hours to save energy',
          'Don\'t crank thermostat to extreme settings - it won\'t cool/heat faster',
          'Change batteries annually in battery-powered models',
        ],
        warnings: [
          'Turning system on/off frequently can damage equipment',
          'Extreme temperature settings waste energy',
          'Wrong wire connections can damage equipment',
        ],
      },
    },
    {
      id: 'air-filters',
      title: 'Air Filters and Indoor Air Quality',
      category: 'components',
      content: {
        overview: 'Air filters protect your HVAC system and improve indoor air quality by removing particles from circulating air.',
        keyPoints: [
          'MERV ratings measure filter effectiveness (1-16 scale)',
          'Higher MERV isn\'t always better for residential systems',
          'Regular filter changes are critical for system health',
          'Filters protect equipment and improve air quality',
          'Different filter types for different needs',
        ],
        details: [
          'MERV 1-4: Basic filtration, captures large particles like dust and pollen',
          'MERV 5-8: Better filtration, captures mold spores and pet dander. Good for most homes.',
          'MERV 9-12: Superior filtration, captures fine particles. Recommended for allergy sufferers.',
          'MERV 13-16: Hospital-grade filtration. May restrict airflow in residential systems.',
          'Fiberglass filters (MERV 1-4) are cheap but provide minimal filtration.',
          'Pleated filters (MERV 5-12) offer better filtration and longer life.',
          'HEPA filters capture 99.97% of particles but require special system modifications.',
          'Electrostatic filters use static electricity to attract particles. Some are washable.',
          'Check filter size on your current filter (e.g., 16x25x1) before buying.',
        ],
        tips: [
          'Change 1-inch filters monthly, 4-inch filters every 3-6 months',
          'Check filters more often if you have pets or allergies',
          'Write the installation date on the filter frame',
          'Ensure filter arrows point toward the blower/furnace',
          'Don\'t run system without a filter - even temporarily',
          'Consider MERV 8-11 as the sweet spot for most homes',
        ],
        warnings: [
          'Too high MERV rating can restrict airflow and damage equipment',
          'Dirty filters reduce efficiency and can cause system failure',
          'Never install filter backwards',
        ],
      },
    },
    {
      id: 'refrigerants',
      title: 'Refrigerants Explained',
      category: 'components',
      content: {
        overview: 'Refrigerants are the working fluids in air conditioning and heat pump systems that transfer heat.',
        keyPoints: [
          'R-22 (Freon) is being phased out due to environmental concerns',
          'R-410A is the current standard for new systems',
          'R-32 and R-454B are newer, more efficient options',
          'Refrigerants must be handled by certified technicians',
          'Different refrigerants are not interchangeable',
        ],
        details: [
          'R-22 (Freon): Older refrigerant, phased out in 2020. Still used in existing systems but expensive.',
          'R-410A (Puron): Current standard since 2010. Operates at higher pressures than R-22.',
          'R-32: Newer refrigerant with lower global warming potential. Used in some ductless systems.',
          'R-454B: Next-generation refrigerant for residential systems. Lower GWP than R-410A.',
          'Refrigerants must be recovered and recycled - never vented to atmosphere.',
          'Only EPA-certified technicians can purchase and handle refrigerants.',
          'Proper refrigerant charge is critical - too much or too little reduces efficiency.',
          'If you need frequent recharges, you have a leak that should be repaired.',
        ],
        tips: [
          'Know which refrigerant your system uses',
          'If you have an R-22 system, consider replacement rather than recharge',
          'Refrigerant shouldn\'t need adding if system is working properly',
          'Always hire certified technicians for refrigerant work',
        ],
        warnings: [
          'Refrigerant is under high pressure - never attempt DIY work',
          'Venting refrigerant is illegal and harms the environment',
          'Mixing different refrigerants damages equipment',
          'R-22 is expensive and becoming harder to find',
        ],
      },
    },
    {
      id: 'ductwork',
      title: 'Ductwork and Airflow',
      category: 'components',
      content: {
        overview: 'Ductwork is the distribution system that delivers conditioned air throughout your home.',
        keyPoints: [
          'Ducts deliver heated or cooled air to rooms',
          'Return ducts bring air back to the system',
          'Proper sizing and sealing are critical',
          'Leaky ducts waste 20-30% of conditioned air',
          'Different duct materials for different applications',
        ],
        details: [
          'Supply ducts carry conditioned air from the HVAC unit to rooms.',
          'Return ducts bring air back to the unit for conditioning.',
          'Trunk lines are main ducts; branch lines connect to individual rooms.',
          'Ducts should be sized based on airflow requirements (CFM - cubic feet per minute).',
          'Rule of thumb: 400 CFM per ton of cooling capacity.',
          'Sheet metal ducts are durable and don\'t harbor mold but can be noisy.',
          'Flexible ducts are easier to install but can restrict airflow if kinked.',
          'Duct board is insulated and quiet but can deteriorate over time.',
          'Duct sealing with mastic (not regular duct tape) prevents air leakage.',
          'Insulation on ducts in unconditioned spaces prevents energy loss.',
        ],
        tips: [
          'Have ducts inspected for leaks every 5-7 years',
          'Seal all duct joints and seams with mastic or foil tape',
          'Insulate ducts in attics, crawlspaces, and garages',
          'Keep supply and return vents unobstructed',
          'Balance airflow by adjusting dampers',
          'Clean ducts if you see visible mold or excessive dust',
        ],
        warnings: [
          'Leaky ducts in attics can draw in insulation particles',
          'Disconnected ducts waste massive amounts of energy',
          'Undersized ducts reduce system efficiency and comfort',
        ],
      },
    },
    {
      id: 'maintenance',
      title: 'Regular Maintenance Importance',
      category: 'maintenance',
      content: {
        overview: 'Regular HVAC maintenance prevents breakdowns, improves efficiency, and extends equipment life.',
        keyPoints: [
          'Annual professional maintenance is essential',
          'DIY maintenance tasks save money',
          'Preventive maintenance is cheaper than repairs',
          'Well-maintained systems last 15-20+ years',
          'Maintenance often required to keep warranties valid',
        ],
        details: [
          'Professional maintenance should be done twice yearly: spring for cooling, fall for heating.',
          'Technicians check refrigerant levels, test controls, clean coils, inspect electrical connections, and more.',
          'Clean coils improve efficiency by 10-25%.',
          'Proper lubrication reduces friction and wear on motors and bearings.',
          'Tightening electrical connections prevents arcing and potential fires.',
          'Condensate drain cleaning prevents water damage and microbial growth.',
          'Calibrating thermostats ensures accurate temperature control.',
          'Inspecting for leaks catches small problems before they become expensive.',
        ],
        tips: [
          'Schedule maintenance in spring (cooling) and fall (heating)',
          'DIY tasks: change filters monthly, keep outdoor unit clear, check thermostat operation',
          'Keep maintenance records for warranty purposes',
          'Join a maintenance plan for priority service and discounts',
          'Don\'t skip maintenance - it pays for itself in prevented repairs',
        ],
        warnings: [
          'Skipping maintenance voids most warranties',
          'Dirty systems work harder and fail sooner',
          'Small problems found early prevent expensive failures',
        ],
      },
    },
    {
      id: 'common-problems',
      title: 'Common HVAC Problems',
      category: 'troubleshooting',
      content: {
        overview: 'Understanding common HVAC problems helps you identify issues and know when to call a professional.',
        keyPoints: [
          'System not turning on',
          'Insufficient cooling or heating',
          'Short cycling (frequent on/off)',
          'Strange noises or odors',
          'High energy bills',
        ],
        details: [
          'System won\'t turn on: Check thermostat settings, batteries, circuit breakers, and disconnect switches.',
          'Poor cooling: Often caused by dirty filters, blocked airflow, low refrigerant, or dirty coils.',
          'Poor heating: Can be dirty filters, pilot light issues, or thermostat problems.',
          'Short cycling: Usually dirty filters, oversized systems, or thermostat issues.',
          'Frozen evaporator coil: Caused by restricted airflow (dirty filter) or low refrigerant.',
          'Water leaks: Clogged condensate drain line or frozen evaporator coil melting.',
          'Noisy operation: Loose parts, worn bearings, or debris in outdoor unit.',
          'Foul odors: Mold in ducts, dead animals, or burning electrical components.',
          'High bills: Often indicate inefficient operation from dirty components or leaking ducts.',
        ],
        tips: [
          'Start with simple checks: thermostat, filters, breakers',
          'Many problems are caused by dirty filters',
          'Keep area around outdoor unit clear',
          'Document symptoms to help technician diagnose',
          'Don\'t ignore strange noises - small problems become big ones',
        ],
        warnings: [
          'Never attempt refrigerant work yourself',
          'Turn off power before any DIY inspection',
          'Gas furnace problems require professional help',
          'Electrical issues can be dangerous - call a pro',
        ],
      },
    },
    {
      id: 'seasonal-tips',
      title: 'Seasonal HVAC Tips',
      category: 'maintenance',
      content: {
        overview: 'Different seasons require different HVAC care to maintain comfort and efficiency.',
        keyPoints: [
          'Spring: Prepare for cooling season',
          'Summer: Optimize cooling performance',
          'Fall: Get ready for heating season',
          'Winter: Maintain heating efficiency',
          'Year-round: Consistent care prevents problems',
        ],
        details: [
          'Spring: Clean/replace filters, clear debris from outdoor unit, test cooling before hot weather, schedule professional maintenance.',
          'Summer: Change filters monthly, keep outdoor unit shaded if possible, use programmable thermostat for savings, check refrigerant lines for ice.',
          'Fall: Test heating system, inspect furnace, clean or replace filters, check and clean humidifier, schedule heating maintenance.',
          'Winter: Change filters regularly, keep vents clear, ensure adequate airflow, monitor for ice dams, check emergency heat function on heat pumps.',
          'Year-round: Monitor energy bills for unusual increases, listen for strange noises, check thermostat operation, maintain 2-foot clearance around outdoor unit.',
          'Shoulder seasons (spring/fall): Use natural ventilation when possible to reduce HVAC runtime.',
        ],
        tips: [
          'Don\'t wait until extreme weather to test your system',
          'Pre-season maintenance prevents peak-season breakdowns',
          'Keep outdoor unit level - settling can cause refrigerant issues',
          'In fall, cover outdoor unit after cooling season ends (remove before use)',
          'Heat pumps need special winter care in cold climates',
        ],
      },
    },
    {
      id: 'sizing',
      title: 'Proper System Sizing',
      category: 'fundamentals',
      content: {
        overview: 'Properly sized HVAC systems provide optimal comfort and efficiency. Bigger is not always better.',
        keyPoints: [
          'Manual J calculation determines correct size',
          'Oversized systems short cycle and waste energy',
          'Undersized systems run constantly and struggle',
          'Many factors affect sizing beyond square footage',
          'Professional load calculation is essential',
        ],
        details: [
          'Manual J is the industry-standard load calculation method that accounts for climate, insulation, windows, orientation, and more.',
          'Sizing is measured in tons (1 ton = 12,000 BTU/hour of cooling).',
          'Rule of thumb of "500 square feet per ton" is often inaccurate.',
          'Oversized systems cool quickly but don\'t run long enough to dehumidify.',
          'Undersized systems run constantly, wear out faster, and can\'t maintain temperature.',
          'Factors affecting size: square footage, ceiling height, insulation, windows, climate, occupancy, appliances, and more.',
          'Replacing just the outdoor unit without matching indoor unit reduces efficiency.',
          'Two-stage or variable-speed systems adapt better to varying loads.',
        ],
        tips: [
          'Always get a Manual J calculation before replacing a system',
          'Don\'t assume your old system was properly sized',
          'Consider home improvements (insulation, windows) that affect sizing',
          'Variable-speed systems provide better comfort across a wider range',
          'Proper sizing saves money on purchase and operation',
        ],
        warnings: [
          'Bigger is NOT better - oversized systems have problems',
          'Square footage alone doesn\'t determine size',
          'Mismatched indoor/outdoor units reduce efficiency by 30%+',
        ],
      },
    },
    {
      id: 'indoor-air-quality',
      title: 'Indoor Air Quality (IAQ)',
      category: 'efficiency',
      content: {
        overview: 'Indoor air quality affects health and comfort. HVAC systems play a crucial role in maintaining clean, healthy air.',
        keyPoints: [
          'Indoor air can be 2-5x more polluted than outdoor air',
          'HVAC systems can improve or worsen IAQ',
          'Multiple strategies for better air quality',
          'Special considerations for allergies and asthma',
          'Balance air quality with energy efficiency',
        ],
        details: [
          'Common indoor pollutants: dust, pollen, pet dander, mold, VOCs (volatile organic compounds), and particulates.',
          'Air filtration: Higher MERV filters capture smaller particles. HEPA filters capture 99.97% of particles 0.3 microns or larger.',
          'Ventilation: Fresh air exchange dilutes indoor pollutants. ERVs and HRVs recover energy while bringing in fresh air.',
          'Humidity control: 30-50% relative humidity prevents mold growth and improves comfort. Whole-house humidifiers and dehumidifiers integrate with HVAC.',
          'UV lights: Installed in ducts to kill mold, bacteria, and viruses on coils and in air.',
          'Air purifiers: Whole-house units integrate with HVAC or standalone units for single rooms.',
          'Duct cleaning: Necessary if visible mold, excessive dust, or pest infestation. Otherwise not typically needed.',
        ],
        tips: [
          'Start with better filtration - easiest IAQ improvement',
          'Control humidity to prevent mold growth',
          'Ensure adequate ventilation, especially in tight homes',
          'Source control: Remove pollutants at the source when possible',
          'Test for radon in basements',
          'Use exhaust fans in bathrooms and kitchen',
        ],
        warnings: [
          'High MERV filters can restrict airflow if system isn\'t designed for them',
          'Duct cleaning scams are common - get references',
          'Some air purifiers produce ozone, which can be harmful',
        ],
      },
    },
  ];

  const categories = [
    { id: 'all', label: 'All Topics' },
    { id: 'fundamentals', label: 'Fundamentals' },
    { id: 'components', label: 'Components' },
    { id: 'efficiency', label: 'Efficiency' },
    { id: 'maintenance', label: 'Maintenance' },
    { id: 'troubleshooting', label: 'Troubleshooting' },
  ];

  const filteredTopics = topics.filter((topic) => {
    const matchesCategory = selectedCategory === 'all' || topic.category === selectedCategory;
    const matchesSearch = topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         topic.content.overview.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white py-12">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-blue-100 hover:text-white mb-4">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-5xl font-bold mb-3">HVAC Basics Guide</h1>
          <p className="text-xl text-blue-100">Everything you need to know about your heating and cooling system</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {!selectedTopic ? (
          <>
            {/* Search and Filter */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Search Topics
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search for topics..."
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                    />
                    <svg className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Topics Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTopics.map((topic) => (
                <div
                  key={topic.id}
                  onClick={() => setSelectedTopic(topic)}
                  className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer overflow-hidden"
                >
                  <div className="h-2 bg-gradient-to-r from-blue-600 to-cyan-500"></div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded-full">
                        {topic.category.toUpperCase()}
                      </span>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{topic.title}</h3>
                    <p className="text-gray-600 text-sm line-clamp-3">{topic.content.overview}</p>
                    <div className="mt-4 flex items-center text-blue-600 font-medium text-sm">
                      <span>Learn More</span>
                      <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTopics.length === 0 && (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-gray-600 text-lg">No topics found matching your search.</p>
              </div>
            )}
          </>
        ) : (
          /* Topic Detail View */
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-8">
              <button
                onClick={() => setSelectedTopic(null)}
                className="inline-flex items-center text-blue-100 hover:text-white mb-4"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Topics
              </button>
              <span className="inline-block px-3 py-1 bg-white/20 text-white text-xs font-semibold rounded-full mb-3">
                {selectedTopic.category.toUpperCase()}
              </span>
              <h2 className="text-4xl font-bold mb-3">{selectedTopic.title}</h2>
              <p className="text-xl text-blue-100">{selectedTopic.content.overview}</p>
            </div>

            <div className="p-8 space-y-8">
              {/* Key Points */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Key Points
                </h3>
                <div className="bg-blue-50 rounded-lg p-6">
                  <ul className="space-y-3">
                    {selectedTopic.content.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start">
                        <span className="flex-shrink-0 w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mr-3 mt-0.5">
                          {index + 1}
                        </span>
                        <span className="text-gray-800">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Detailed Information */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                  <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Detailed Information
                </h3>
                <div className="space-y-4">
                  {selectedTopic.content.details.map((detail, index) => (
                    <div key={index} className="flex items-start">
                      <svg className="flex-shrink-0 w-5 h-5 text-blue-600 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <p className="text-gray-700">{detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tips */}
              {selectedTopic.content.tips && selectedTopic.content.tips.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <svg className="w-6 h-6 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                    </svg>
                    Pro Tips
                  </h3>
                  <div className="bg-green-50 border-l-4 border-green-500 rounded-r-lg p-6">
                    <ul className="space-y-2">
                      {selectedTopic.content.tips.map((tip, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="flex-shrink-0 w-5 h-5 text-green-600 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-800">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Warnings */}
              {selectedTopic.content.warnings && selectedTopic.content.warnings.length > 0 && (
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <svg className="w-6 h-6 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    Important Warnings
                  </h3>
                  <div className="bg-red-50 border-l-4 border-red-500 rounded-r-lg p-6">
                    <ul className="space-y-2">
                      {selectedTopic.content.warnings.map((warning, index) => (
                        <li key={index} className="flex items-start">
                          <svg className="flex-shrink-0 w-5 h-5 text-red-600 mr-3 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                          <span className="text-gray-800 font-medium">{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Related Resources */}
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Related Resources</h3>
                <div className="space-y-2">
                  <Link href="/troubleshoot" className="flex items-center text-blue-600 hover:text-blue-700">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    AI Troubleshooting Tool
                  </Link>
                  <Link href="/technician" className="flex items-center text-blue-600 hover:text-blue-700">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                    Professional Technician Tools
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
