import React from 'react';
import { Loader2, Globe, Search, FileText, CheckCircle } from 'lucide-react';

const LoadingSpinner = ({ sessionData }) => {
  const getStatusInfo = (status) => {
    const statusMap = {
      initializing: {
        icon: Loader2,
        text: 'Initializing scraper...',
        description: 'Setting up the scraping environment',
        color: 'text-blue-600'
      },
      preparing: {
        icon: Globe,
        text: 'Preparing extraction...',
        description: 'Loading the target webpage',
        color: 'text-blue-600'
      },
      extracting_license: {
        icon: FileText,
        text: 'Extracting license information...',
        description: 'Using AI to find license numbers and details',
        color: 'text-indigo-600'
      },
      running_foscos: {
        icon: Search,
        text: 'Searching FoSCoS database...',
        description: 'Automating FoSCoS website interaction',
        color: 'text-purple-600'
      },
      searching: {
        icon: Search,
        text: 'Processing search results...',
        description: 'Looking for product information',
        color: 'text-purple-600'
      },
      extracting_products: {
        icon: FileText,
        text: 'Extracting product details...',
        description: 'Gathering comprehensive product data',
        color: 'text-green-600'
      },
      running: {
        icon: Loader2,
        text: 'Processing...',
        description: 'Scraping in progress',
        color: 'text-blue-600'
      }
    };

    return statusMap[status] || statusMap.running;
  };

  const statusInfo = getStatusInfo(sessionData?.status || 'running');
  const StatusIcon = statusInfo.icon;
  const progress = sessionData?.progress || 0;

  return (
    <div className="space-y-6">
      {/* Main Status Display */}
      <div className="flex items-center space-x-4">
        <div className="flex-shrink-0">
          <StatusIcon className={`h-8 w-8 ${statusInfo.color} animate-spin`} />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-medium text-gray-900">{statusInfo.text}</h3>
          <p className="text-sm text-gray-600">{statusInfo.description}</p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm text-gray-600">{progress}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2.5">
          <div 
            className="bg-blue-600 h-2.5 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${Math.max(progress, 5)}%` }}
          ></div>
        </div>
      </div>

      {/* Process Steps */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-gray-700">Process Steps:</h4>
        <div className="space-y-2">
          {[
            { key: 'extracting_license', label: 'Extract License Info', minProgress: 10 },
            { key: 'running_foscos', label: 'Access FoSCoS Database', minProgress: 30 },
            { key: 'searching', label: 'Search & Navigate', minProgress: 60 },
            { key: 'extracting_products', label: 'Extract Product Details', minProgress: 80 },
            { key: 'completed', label: 'Complete', minProgress: 100 }
          ].map((step) => {
            const isActive = sessionData?.status === step.key;
            const isCompleted = progress >= step.minProgress;
            const isUpcoming = progress < step.minProgress;

            return (
              <div key={step.key} className="flex items-center space-x-3">
                <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                  isCompleted 
                    ? 'bg-green-500 text-white' 
                    : isActive 
                    ? 'bg-blue-500 text-white animate-pulse' 
                    : 'bg-gray-300'
                }`}>
                  {isCompleted ? (
                    <CheckCircle className="h-3 w-3" />
                  ) : isActive ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    <div className="w-2 h-2 bg-gray-600 rounded-full"></div>
                  )}
                </div>
                <span className={`text-sm ${
                  isCompleted 
                    ? 'text-green-700 font-medium' 
                    : isActive 
                    ? 'text-blue-700 font-medium' 
                    : 'text-gray-500'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Session Info */}
      {sessionData && (
        <div className="bg-gray-50 rounded-lg p-4 space-y-2">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <span className="font-medium text-gray-600">Session ID:</span>
              <div className="font-mono text-xs text-gray-800 break-all">
                {sessionData.sessionId}
              </div>
            </div>
            <div>
              <span className="font-medium text-gray-600">Started:</span>
              <div className="text-gray-800">
                {new Date(sessionData.startTime).toLocaleTimeString()}
              </div>
            </div>
          </div>
          {sessionData.url && (
            <div>
              <span className="font-medium text-gray-600">Target URL:</span>
              <div className="text-xs text-gray-800 break-all mt-1">
                {sessionData.url}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Tips */}
      <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
        <h4 className="text-sm font-medium text-blue-900 mb-2">💡 What's happening:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• The system is opening a browser window to automate FoSCoS</li>
          <li>• CAPTCHA solving is automated, but may require manual input</li>
          <li>• The browser will stay open briefly for verification</li>
          <li>• Results will appear automatically when complete</li>
        </ul>
      </div>
    </div>
  );
};

export default LoadingSpinner;