'use client';

import { useState } from 'react';

type Issue = {
  category: string;
  symptom: string;
  additionalInfo: string;
};

type DiagnosticResult = {
  diagnosis: string;
  possibleCauses: string[];
  solutions: string[];
  urgency: 'low' | 'medium' | 'high' | 'critical';
  estimatedCost: string;
  diyPossible: boolean;
};

export default function TroubleshootPage() {
  const [issue, setIssue] = useState<Issue>({
    category: '',
    symptom: '',
    additionalInfo: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [error, setError] = useState<string>('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('/api/troubleshoot', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(issue),
      });

      if (!response.ok) {
        throw new Error('Failed to get diagnostic results');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'critical': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            AI AC Troubleshooting
          </h1>
          <p className="text-lg text-gray-600">
            Describe your AC issue and get instant AI-powered diagnostics
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
                Issue Category
              </label>
              <select
                id="category"
                value={issue.category}
                onChange={(e) => setIssue({ ...issue, category: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Select a category</option>
                <option value="not-cooling">Not Cooling Properly</option>
                <option value="not-turning-on">Won't Turn On</option>
                <option value="strange-noises">Strange Noises</option>
                <option value="water-leaks">Water Leaks</option>
                <option value="bad-odors">Bad Odors</option>
                <option value="high-bills">High Energy Bills</option>
                <option value="short-cycling">Short Cycling</option>
                <option value="frozen-unit">Frozen Coils/Unit</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label htmlFor="symptom" className="block text-sm font-medium text-gray-700 mb-2">
                Describe the Symptoms
              </label>
              <textarea
                id="symptom"
                value={issue.symptom}
                onChange={(e) => setIssue({ ...issue, symptom: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={4}
                placeholder="e.g., The AC is running but only blowing warm air. The outside unit seems to be working..."
                required
              />
            </div>

            <div>
              <label htmlFor="additionalInfo" className="block text-sm font-medium text-gray-700 mb-2">
                Additional Information (Optional)
              </label>
              <textarea
                id="additionalInfo"
                value={issue.additionalInfo}
                onChange={(e) => setIssue({ ...issue, additionalInfo: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
                placeholder="Unit age, recent maintenance, when the problem started, etc."
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-blue-600 text-white py-3 px-6 rounded-md font-medium hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Analyzing...
                </span>
              ) : (
                'Get AI Diagnosis'
              )}
            </button>
          </form>

          {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-md">
              <p className="text-red-800">{error}</p>
            </div>
          )}
        </div>

        {result && (
          <div className="bg-white rounded-lg shadow-xl p-8 animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Diagnostic Results</h2>
            
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-900">Urgency Level</h3>
                <span className={`px-4 py-1 rounded-full text-sm font-medium ${getUrgencyColor(result.urgency)}`}>
                  {result.urgency.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Diagnosis</h3>
              <p className="text-gray-700 leading-relaxed">{result.diagnosis}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Possible Causes</h3>
              <ul className="space-y-2">
                {result.possibleCauses.map((cause, index) => (
                  <li key={index} className="flex items-start">
                    <span className="text-blue-600 mr-2">•</span>
                    <span className="text-gray-700">{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommended Solutions</h3>
              <ol className="space-y-3">
                {result.solutions.map((solution, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-blue-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <span className="text-gray-700">{solution}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid md:grid-cols-2 gap-4 pt-6 border-t border-gray-200">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">Estimated Cost</h4>
                <p className="text-gray-700">{result.estimatedCost}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">DIY Possible?</h4>
                <p className="text-gray-700">
                  {result.diyPossible ? (
                    <span className="text-green-600 font-medium">Yes - Some steps can be done yourself</span>
                  ) : (
                    <span className="text-orange-600 font-medium">No - Professional service recommended</span>
                  )}
                </p>
              </div>
            </div>

            <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded-md">
              <p className="text-sm text-yellow-800">
                <strong>Note:</strong> This is an AI-generated diagnosis based on the symptoms described. 
                For accurate assessment and repairs, please contact a licensed HVAC professional.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
