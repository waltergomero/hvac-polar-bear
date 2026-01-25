'use client';

import { useState } from 'react';
import Link from 'next/link';

type ManualCategory = 'all' | 'installation' | 'service' | 'parts' | 'troubleshooting' | 'wiring';
type ManufacturerBrand = 'all' | 'carrier' | 'trane' | 'lennox' | 'rheem' | 'goodman' | 'york' | 'bryant' | 'american-standard' | 'daikin' | 'mitsubishi';

interface Manual {
  id: string;
  title: string;
  manufacturer: ManufacturerBrand;
  category: ManualCategory;
  modelSeries?: string;
  year?: string;
  fileSize?: string;
  pages?: number;
  description: string;
  keywords: string[];
  downloadUrl?: string;
}

export default function ManufacturerManualsPage() {
  const [selectedManufacturer, setSelectedManufacturer] = useState<ManufacturerBrand>('all');
  const [selectedCategory, setSelectedCategory] = useState<ManualCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedManual, setSelectedManual] = useState<Manual | null>(null);

  const manufacturers = [
    { id: 'all', name: 'All Manufacturers', logo: '🏭' },
    { id: 'carrier', name: 'Carrier', logo: '❄️' },
    { id: 'trane', name: 'Trane', logo: '🔧' },
    { id: 'lennox', name: 'Lennox', logo: '⚙️' },
    { id: 'rheem', name: 'Rheem', logo: '🔥' },
    { id: 'goodman', name: 'Goodman', logo: '💨' },
    { id: 'york', name: 'York', logo: '🏢' },
    { id: 'bryant', name: 'Bryant', logo: '🌡️' },
    { id: 'american-standard', name: 'American Standard', logo: '⭐' },
    { id: 'daikin', name: 'Daikin', logo: '🌐' },
    { id: 'mitsubishi', name: 'Mitsubishi Electric', logo: '⚡' },
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: '📚' },
    { id: 'installation', name: 'Installation Manuals', icon: '🔨' },
    { id: 'service', name: 'Service Manuals', icon: '🔧' },
    { id: 'parts', name: 'Parts Catalogs', icon: '🔩' },
    { id: 'troubleshooting', name: 'Troubleshooting Guides', icon: '🔍' },
    { id: 'wiring', name: 'Wiring Diagrams', icon: '⚡' },
  ];

  const manuals: Manual[] = [
    // Carrier Manuals
    {
      id: 'carrier-infinity-install',
      title: 'Infinity Series Heat Pump Installation Manual',
      manufacturer: 'carrier',
      category: 'installation',
      modelSeries: '25VNA8, 25VNA0',
      year: '2024',
      fileSize: '8.5 MB',
      pages: 64,
      description: 'Complete installation instructions for Carrier Infinity variable-speed heat pumps including refrigerant charging, electrical connections, and startup procedures.',
      keywords: ['infinity', 'heat pump', 'variable speed', 'installation', '25VNA8'],
    },
    {
      id: 'carrier-comfort-service',
      title: 'Comfort Series Air Conditioner Service Manual',
      manufacturer: 'carrier',
      category: 'service',
      modelSeries: '24ACC6, 24ACC7',
      year: '2023',
      fileSize: '12.3 MB',
      pages: 98,
      description: 'Comprehensive service manual covering diagnostics, component replacement, and troubleshooting for Comfort series split systems.',
      keywords: ['comfort', 'air conditioner', 'service', 'diagnostics', '24ACC'],
    },
    {
      id: 'carrier-furnace-parts',
      title: 'Performance Gas Furnace Parts Catalog',
      manufacturer: 'carrier',
      category: 'parts',
      modelSeries: '58MVC, 59MN7',
      year: '2024',
      fileSize: '15.7 MB',
      pages: 142,
      description: 'Detailed parts breakdown with part numbers, exploded views, and cross-references for Performance series gas furnaces.',
      keywords: ['furnace', 'gas', 'parts', 'performance', '58MVC', '59MN7'],
    },

    // Trane Manuals
    {
      id: 'trane-xv20i-install',
      title: 'XV20i TruComfort Variable Speed Heat Pump Installation',
      manufacturer: 'trane',
      category: 'installation',
      modelSeries: 'XV20i',
      year: '2024',
      fileSize: '9.2 MB',
      pages: 72,
      description: 'Installation guide for Trane XV20i TruComfort systems with advanced controls, communicating thermostats, and variable-speed operation.',
      keywords: ['xv20i', 'trucomfort', 'variable speed', 'heat pump', 'installation'],
    },
    {
      id: 'trane-xr-troubleshooting',
      title: 'XR Series Air Handler Troubleshooting Guide',
      manufacturer: 'trane',
      category: 'troubleshooting',
      modelSeries: 'TAM9, TEM6',
      year: '2023',
      fileSize: '6.8 MB',
      pages: 45,
      description: 'Step-by-step troubleshooting procedures for common XR air handler issues including blower problems, control board diagnostics, and sensor testing.',
      keywords: ['xr', 'air handler', 'troubleshooting', 'TAM9', 'TEM6'],
    },
    {
      id: 'trane-wiring',
      title: 'Trane Universal Wiring Diagrams Reference',
      manufacturer: 'trane',
      category: 'wiring',
      year: '2024',
      fileSize: '18.4 MB',
      pages: 156,
      description: 'Comprehensive wiring diagram collection for all Trane residential systems including heat pumps, air conditioners, furnaces, and air handlers.',
      keywords: ['wiring', 'diagrams', 'electrical', 'schematic'],
    },

    // Lennox Manuals
    {
      id: 'lennox-el296v-install',
      title: 'Elite EL296V Gas Furnace Installation Manual',
      manufacturer: 'lennox',
      category: 'installation',
      modelSeries: 'EL296V',
      year: '2024',
      fileSize: '7.9 MB',
      pages: 58,
      description: 'Two-stage variable-speed gas furnace installation including venting, gas piping, electrical connections, and commissioning.',
      keywords: ['elite', 'furnace', 'variable speed', 'installation', 'EL296V'],
    },
    {
      id: 'lennox-xc25-service',
      title: 'XC25 Air Conditioner Service Manual',
      manufacturer: 'lennox',
      category: 'service',
      modelSeries: 'XC25',
      year: '2023',
      fileSize: '11.5 MB',
      pages: 87,
      description: 'Service procedures for Lennox premium variable-capacity air conditioners including compressor diagnostics, refrigerant management, and control system troubleshooting.',
      keywords: ['xc25', 'air conditioner', 'service', 'variable capacity'],
    },
    {
      id: 'lennox-icomfort-troubleshooting',
      title: 'iComfort S30 Thermostat Troubleshooting',
      manufacturer: 'lennox',
      category: 'troubleshooting',
      modelSeries: 'iComfort S30',
      year: '2024',
      fileSize: '4.2 MB',
      pages: 32,
      description: 'Diagnostic procedures for iComfort smart thermostats including WiFi connectivity, system communication, and error code resolution.',
      keywords: ['icomfort', 'thermostat', 'troubleshooting', 's30', 'smart'],
    },

    // Rheem Manuals
    {
      id: 'rheem-prestige-install',
      title: 'Prestige Series Heat Pump Installation Guide',
      manufacturer: 'rheem',
      category: 'installation',
      modelSeries: 'RP20, RP17',
      year: '2024',
      fileSize: '8.1 MB',
      pages: 66,
      description: 'Installation procedures for Rheem Prestige variable-speed heat pumps with EcoNet control systems.',
      keywords: ['prestige', 'heat pump', 'installation', 'RP20', 'econet'],
    },
    {
      id: 'rheem-classic-service',
      title: 'Classic Series Furnace Service Manual',
      manufacturer: 'rheem',
      category: 'service',
      modelSeries: 'R801, R96V',
      year: '2023',
      fileSize: '10.2 MB',
      pages: 76,
      description: 'Complete service guide for Rheem Classic gas furnaces including ignition system diagnostics, inducer motor testing, and flame sensor troubleshooting.',
      keywords: ['classic', 'furnace', 'service', 'R801', 'R96V'],
    },
    {
      id: 'rheem-parts-catalog',
      title: 'Comprehensive Parts & Accessories Catalog',
      manufacturer: 'rheem',
      category: 'parts',
      year: '2024',
      fileSize: '22.6 MB',
      pages: 218,
      description: 'Master parts catalog covering all Rheem residential HVAC equipment with part numbers, specifications, and compatibility charts.',
      keywords: ['parts', 'accessories', 'catalog', 'part numbers'],
    },

    // Goodman Manuals
    {
      id: 'goodman-gsx16-install',
      title: 'GSX16 Air Conditioner Installation Manual',
      manufacturer: 'goodman',
      category: 'installation',
      modelSeries: 'GSX16',
      year: '2024',
      fileSize: '6.4 MB',
      pages: 48,
      description: 'Installation instructions for Goodman GSX16 single-stage air conditioners including pad placement, refrigerant connections, and startup.',
      keywords: ['GSX16', 'air conditioner', 'installation', 'single stage'],
    },
    {
      id: 'goodman-gmvc96-service',
      title: 'GMVC96 Modulating Furnace Service Guide',
      manufacturer: 'goodman',
      category: 'service',
      modelSeries: 'GMVC96',
      year: '2023',
      fileSize: '9.7 MB',
      pages: 71,
      description: 'Service manual for Goodman modulating gas furnaces with variable-speed blower including control board diagnostics and gas valve testing.',
      keywords: ['GMVC96', 'modulating', 'furnace', 'service'],
    },
    {
      id: 'goodman-troubleshooting',
      title: 'Field Troubleshooting Quick Reference Guide',
      manufacturer: 'goodman',
      category: 'troubleshooting',
      year: '2024',
      fileSize: '3.8 MB',
      pages: 24,
      description: 'Quick reference for common Goodman system issues including LED fault code charts, pressure switch diagnostics, and sensor testing.',
      keywords: ['troubleshooting', 'fault codes', 'quick reference'],
    },

    // York Manuals
    {
      id: 'york-affinity-install',
      title: 'Affinity Series Heat Pump Installation Manual',
      manufacturer: 'york',
      category: 'installation',
      modelSeries: 'YZV, YXV',
      year: '2024',
      fileSize: '8.9 MB',
      pages: 70,
      description: 'Complete installation guide for York Affinity variable-speed heat pumps with advanced diagnostics and communicating controls.',
      keywords: ['affinity', 'heat pump', 'installation', 'YZV', 'YXV'],
    },
    {
      id: 'york-lx-service',
      title: 'LX Series Air Conditioner Service Manual',
      manufacturer: 'york',
      category: 'service',
      modelSeries: 'YCDH, YCJF',
      year: '2023',
      fileSize: '10.8 MB',
      pages: 82,
      description: 'Service procedures for York LX series split systems including compressor replacement, leak detection, and evacuation procedures.',
      keywords: ['lx', 'air conditioner', 'service', 'YCDH', 'YCJF'],
    },
    {
      id: 'york-wiring-diagrams',
      title: 'York Residential Wiring Diagrams Collection',
      manufacturer: 'york',
      category: 'wiring',
      year: '2024',
      fileSize: '16.2 MB',
      pages: 134,
      description: 'Comprehensive collection of wiring diagrams for all York residential equipment including detailed schematic and ladder diagrams.',
      keywords: ['wiring', 'diagrams', 'electrical', 'schematic'],
    },

    // Bryant Manuals
    {
      id: 'bryant-evolution-install',
      title: 'Evolution System Installation Guide',
      manufacturer: 'bryant',
      category: 'installation',
      modelSeries: '288B, 289B',
      year: '2024',
      fileSize: '9.5 MB',
      pages: 74,
      description: 'Installation manual for Bryant Evolution extreme variable-speed systems with Perfect Humidity controls.',
      keywords: ['evolution', 'variable speed', 'installation', '288B', '289B'],
    },
    {
      id: 'bryant-preferred-service',
      title: 'Preferred Series Furnace Service Manual',
      manufacturer: 'bryant',
      category: 'service',
      modelSeries: '926T, 925S',
      year: '2023',
      fileSize: '11.1 MB',
      pages: 84,
      description: 'Complete service guide for Bryant Preferred gas furnaces covering all models with step-by-step diagnostic procedures.',
      keywords: ['preferred', 'furnace', 'service', '926T', '925S'],
    },
    {
      id: 'bryant-troubleshooting',
      title: 'Bryant System Troubleshooting Manual',
      manufacturer: 'bryant',
      category: 'troubleshooting',
      year: '2024',
      fileSize: '7.3 MB',
      pages: 56,
      description: 'Comprehensive troubleshooting guide with flowcharts, diagnostic charts, and common problem resolution for all Bryant systems.',
      keywords: ['troubleshooting', 'diagnostics', 'flowcharts'],
    },

    // American Standard Manuals
    {
      id: 'american-standard-platinum-install',
      title: 'Platinum ZV Variable Speed Heat Pump Installation',
      manufacturer: 'american-standard',
      category: 'installation',
      modelSeries: '4A7V8',
      year: '2024',
      fileSize: '8.7 MB',
      pages: 68,
      description: 'Installation manual for American Standard Platinum ZV top-tier heat pump systems with AccuComfort technology.',
      keywords: ['platinum', 'heat pump', 'installation', '4A7V8', 'accucomfort'],
    },
    {
      id: 'american-standard-gold-service',
      title: 'Gold Series Air Conditioner Service Guide',
      manufacturer: 'american-standard',
      category: 'service',
      modelSeries: '4A6H6, 4A6H7',
      year: '2023',
      fileSize: '10.5 MB',
      pages: 79,
      description: 'Service procedures for American Standard Gold series including two-stage systems and single-stage units.',
      keywords: ['gold', 'air conditioner', 'service', '4A6H6'],
    },
    {
      id: 'american-standard-parts',
      title: 'Parts & Accessories Master Catalog',
      manufacturer: 'american-standard',
      category: 'parts',
      year: '2024',
      fileSize: '19.8 MB',
      pages: 186,
      description: 'Complete parts catalog for all American Standard residential HVAC equipment with cross-reference to Trane parts.',
      keywords: ['parts', 'accessories', 'catalog'],
    },

    // Daikin Manuals
    {
      id: 'daikin-fit-install',
      title: 'Daikin Fit System Installation Manual',
      manufacturer: 'daikin',
      category: 'installation',
      modelSeries: 'DZ17',
      year: '2024',
      fileSize: '7.6 MB',
      pages: 62,
      description: 'Installation guide for Daikin Fit compact outdoor units with step-by-step procedures for tight-space installations.',
      keywords: ['daikin fit', 'installation', 'DZ17', 'compact'],
    },
    {
      id: 'daikin-multi-zone-service',
      title: 'Multi-Zone Ductless System Service Manual',
      manufacturer: 'daikin',
      category: 'service',
      modelSeries: 'MXS, RXS',
      year: '2023',
      fileSize: '14.2 MB',
      pages: 112,
      description: 'Comprehensive service manual for Daikin multi-zone mini-split systems including refrigerant management, branch box installation, and troubleshooting.',
      keywords: ['multi-zone', 'ductless', 'mini-split', 'service', 'MXS'],
    },
    {
      id: 'daikin-error-codes',
      title: 'Error Code Reference & Troubleshooting',
      manufacturer: 'daikin',
      category: 'troubleshooting',
      year: '2024',
      fileSize: '5.1 MB',
      pages: 38,
      description: 'Complete error code listing for all Daikin residential systems with diagnostic procedures and resolution steps.',
      keywords: ['error codes', 'troubleshooting', 'diagnostics'],
    },

    // Mitsubishi Manuals
    {
      id: 'mitsubishi-hyper-heat-install',
      title: 'Hyper-Heating INVERTER Installation Manual',
      manufacturer: 'mitsubishi',
      category: 'installation',
      modelSeries: 'MUZ-FH, MSZ-FH',
      year: '2024',
      fileSize: '9.8 MB',
      pages: 78,
      description: 'Installation procedures for Mitsubishi Electric Hyper-Heating systems designed for extreme cold climates.',
      keywords: ['hyper-heating', 'inverter', 'installation', 'MUZ-FH', 'cold climate'],
    },
    {
      id: 'mitsubishi-multi-service',
      title: 'M-Series Multi-Zone Service Manual',
      manufacturer: 'mitsubishi',
      category: 'service',
      modelSeries: 'MXZ-SM, MXZ-4C',
      year: '2023',
      fileSize: '13.6 MB',
      pages: 104,
      description: 'Service guide for M-Series multi-zone ductless systems including advanced diagnostics and service mode operations.',
      keywords: ['m-series', 'multi-zone', 'service', 'MXZ-SM'],
    },
    {
      id: 'mitsubishi-wiring',
      title: 'Electrical & Wiring Diagrams Manual',
      manufacturer: 'mitsubishi',
      category: 'wiring',
      year: '2024',
      fileSize: '17.9 MB',
      pages: 148,
      description: 'Detailed electrical schematics and wiring diagrams for all Mitsubishi Electric mini-split and multi-zone systems.',
      keywords: ['wiring', 'electrical', 'diagrams', 'schematic'],
    },
  ];

  const filteredManuals = manuals.filter((manual) => {
    const matchesManufacturer = selectedManufacturer === 'all' || manual.manufacturer === selectedManufacturer;
    const matchesCategory = selectedCategory === 'all' || manual.category === selectedCategory;
    const matchesSearch =
      searchTerm === '' ||
      manual.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.modelSeries?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      manual.keywords.some((keyword) => keyword.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesManufacturer && matchesCategory && matchesSearch;
  });

  const getPriorityBadge = (category: ManualCategory) => {
    const badges: Record<ManualCategory, { bg: string; text: string; label: string }> = {
      all: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'All' },
      installation: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Installation' },
      service: { bg: 'bg-green-100', text: 'text-green-800', label: 'Service' },
      parts: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Parts' },
      troubleshooting: { bg: 'bg-orange-100', text: 'text-orange-800', label: 'Troubleshooting' },
      wiring: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Wiring' },
    };
    return badges[category];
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📚 Manufacturer Manuals</h1>
          <p className="text-gray-600">
            Access technical documentation for all major HVAC brands
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="mb-4">
            <input
              type="text"
              placeholder="🔍 Search manuals by model, keywords, or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Manufacturer Filter */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by Manufacturer
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
              {manufacturers.map((mfr) => (
                <button
                  key={mfr.id}
                  onClick={() => setSelectedManufacturer(mfr.id as ManufacturerBrand)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedManufacturer === mfr.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{mfr.logo}</span>
                  {mfr.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Filter by Category
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as ManualCategory)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-1">{cat.icon}</span>
                  {cat.name.replace(' Manuals', '').replace(' Guides', '').replace(' Catalogs', '')}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-gray-700">
            Found <span className="font-semibold">{filteredManuals.length}</span> manual{filteredManuals.length !== 1 ? 's' : ''}
          </p>
        </div>

        {/* Manuals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredManuals.map((manual) => {
            const badge = getPriorityBadge(manual.category);
            const manufacturer = manufacturers.find((m) => m.id === manual.manufacturer);

            return (
              <div
                key={manual.id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => setSelectedManual(manual)}
              >
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{manufacturer?.logo}</span>
                      <span className="text-sm font-semibold text-gray-600">
                        {manufacturer?.name}
                      </span>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${badge.bg} ${badge.text}`}>
                      {badge.label}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{manual.title}</h3>

                  {/* Model Series */}
                  {manual.modelSeries && (
                    <p className="text-sm text-blue-600 font-mono mb-2">Model: {manual.modelSeries}</p>
                  )}

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">{manual.description}</p>

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-2 mb-4 text-xs text-gray-500">
                    {manual.year && <span className="bg-gray-100 px-2 py-1 rounded">📅 {manual.year}</span>}
                    {manual.pages && <span className="bg-gray-100 px-2 py-1 rounded">📄 {manual.pages} pages</span>}
                    {manual.fileSize && <span className="bg-gray-100 px-2 py-1 rounded">💾 {manual.fileSize}</span>}
                  </div>

                  {/* Keywords */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {manual.keywords.slice(0, 4).map((keyword, idx) => (
                      <span key={idx} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded">
                        {keyword}
                      </span>
                    ))}
                  </div>

                  {/* Action Button */}
                  <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors">
                    View Manual Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredManuals.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600 text-lg mb-2">No manuals found</p>
            <p className="text-gray-500">Try adjusting your filters or search terms</p>
          </div>
        )}

        {/* Manual Detail Modal */}
        {selectedManual && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedManual(null)}
          >
            <div
              className="bg-white rounded-lg shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-3xl">
                        {manufacturers.find((m) => m.id === selectedManual.manufacturer)?.logo}
                      </span>
                      <h2 className="text-2xl font-bold text-gray-900">{selectedManual.title}</h2>
                    </div>
                    <p className="text-gray-600">
                      {manufacturers.find((m) => m.id === selectedManual.manufacturer)?.name}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedManual(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>

                {/* Category Badge */}
                <div className="mb-6">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      getPriorityBadge(selectedManual.category).bg
                    } ${getPriorityBadge(selectedManual.category).text}`}
                  >
                    {getPriorityBadge(selectedManual.category).label}
                  </span>
                </div>

                {/* Model & Metadata */}
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {selectedManual.modelSeries && (
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Model Series</p>
                      <p className="font-mono font-semibold text-blue-700">{selectedManual.modelSeries}</p>
                    </div>
                  )}
                  {selectedManual.year && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Publication Year</p>
                      <p className="font-semibold">{selectedManual.year}</p>
                    </div>
                  )}
                  {selectedManual.pages && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">Pages</p>
                      <p className="font-semibold">{selectedManual.pages} pages</p>
                    </div>
                  )}
                  {selectedManual.fileSize && (
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <p className="text-sm text-gray-600 mb-1">File Size</p>
                      <p className="font-semibold">{selectedManual.fileSize}</p>
                    </div>
                  )}
                </div>

                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700">{selectedManual.description}</p>
                </div>

                {/* Keywords */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Keywords</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedManual.keywords.map((keyword, idx) => (
                      <span key={idx} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
                    📥 Download PDF
                  </button>
                  <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors">
                    👁️ Preview Online
                  </button>
                </div>

                {/* Disclaimer */}
                <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>⚠️ Note:</strong> These manuals are for reference purposes. Always verify information
                    with the manufacturer's official website and follow all safety guidelines and local codes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
