import React, { useState } from 'react';
import { Globe, Play, AlertCircle } from 'lucide-react';

const URLInput = ({ onSubmit, isLoading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const validateURL = (urlString) => {
    try {
      const url = new URL(urlString);
      return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!validateURL(url.trim())) {
      setError('Please enter a valid URL (starting with http:// or https://)');
      return;
    }

    setError('');
    onSubmit(url.trim());
    setUrl(''); // Clear input after successful submission
  };

  const handleInputChange = (e) => {
    setUrl(e.target.value);
    if (error) setError(''); // Clear error when user starts typing
  };

  // Example URLs for quick testing
  const exampleUrls = [
    'https://www.avvatarindia.com/product/alpha-whey-belgian-chocolate-flavour-2-kg',
    'https://www.example-food-product.com/product/sample'
  ];

  const fillExampleUrl = (exampleUrl) => {
    setUrl(exampleUrl);
    setError('');
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="url" className="block text-sm font-medium text-gray-700 mb-2">
            Product URL
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Globe className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              id="url"
              value={url}
              onChange={handleInputChange}
              placeholder="https://example.com/product/..."
              className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors ${
                error
                  ? 'border-red-300 bg-red-50'
                  : 'border-gray-300 bg-white hover:border-gray-400'
              }`}
              disabled={isLoading}
            />
          </div>
          
          {error && (
            <div className="mt-2 flex items-center space-x-2 text-red-600">
              <AlertCircle className="h-4 w-4" />
              <span className="text-sm">{error}</span>
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading || !url.trim()}
          className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            isLoading || !url.trim()
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 shadow-md hover:shadow-lg'
          }`}
        >
          <Play className="h-5 w-5" />
          <span>{isLoading ? 'Starting Scraper...' : 'Start Scraping'}</span>
        </button>
      </form>

      {/* Example URLs */}
      <div className="border-t pt-4">
        <p className="text-sm font-medium text-gray-700 mb-3">Quick Examples:</p>
        <div className="space-y-2">
          {exampleUrls.map((exampleUrl, index) => (
            <button
              key={index}
              type="button"
              onClick={() => fillExampleUrl(exampleUrl)}
              disabled={isLoading}
              className="w-full text-left p-3 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 text-sm text-gray-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="truncate">{exampleUrl}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Instructions */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <h4 className="text-sm font-medium text-blue-900 mb-2">How it works:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>1. Enter a product URL containing license information</li>
          <li>2. The system extracts license numbers using AI</li>
          <li>3. Automatically searches FoSCoS database</li>
          <li>4. Returns structured product and license data</li>
        </ul>
      </div>
    </div>
  );
};

export default URLInput;