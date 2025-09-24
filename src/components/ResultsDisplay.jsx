import React, { useState } from 'react';
import { 
  CheckCircle, 
  XCircle, 
  AlertTriangle, 
  Copy, 
  Download, 
  Eye, 
  EyeOff,
  ExternalLink,
  FileText,
  Calendar,
  MapPin,
  Building,
  Hash
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const ResultsDisplay = ({ data, sessionData }) => {
  const [showRawJSON, setShowRawJSON] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    license: true,
    foscos: true,
    metadata: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard!');
  };

  const downloadJSON = () => {
    const dataStr = JSON.stringify(data, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `foscos_results_${sessionData?.sessionId?.slice(0, 8) || 'unknown'}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success('JSON file downloaded!');
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'partial_success':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <FileText className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'partial_success':
        return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'error':
        return 'bg-red-50 border-red-200 text-red-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const renderLicenseInfo = (licenseData) => {
    if (!licenseData) return null;

    return (
      <div className="space-y-4">
        {licenseData.license_number && (
          <div className="flex items-center space-x-3">
            <Hash className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">License Number:</span>
              <span className="ml-2 text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                {licenseData.license_number}
              </span>
            </div>
          </div>
        )}

        {licenseData.manufacturer_name && (
          <div className="flex items-center space-x-3">
            <Building className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Manufacturer:</span>
              <span className="ml-2 text-sm">{licenseData.manufacturer_name}</span>
            </div>
          </div>
        )}

        {licenseData.shelf_life && (
          <div className="flex items-center space-x-3">
            <Calendar className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Shelf Life:</span>
              <span className="ml-2 text-sm">{licenseData.shelf_life}</span>
            </div>
          </div>
        )}

        {licenseData.expiry_date && (
          <div className="flex items-center space-x-3">
            <Calendar className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Expiry Date:</span>
              <span className="ml-2 text-sm">{licenseData.expiry_date}</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderFoscosInfo = (foscosData) => {
    if (!foscosData) return null;

    return (
      <div className="space-y-4">
        {foscosData.company_name && (
          <div className="flex items-center space-x-3">
            <Building className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Company:</span>
              <span className="ml-2 text-sm">{foscosData.company_name}</span>
            </div>
          </div>
        )}

        {foscosData.address && (
          <div className="flex items-start space-x-3">
            <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <span className="text-sm font-medium text-gray-600">Address:</span>
              <span className="ml-2 text-sm">{foscosData.address}</span>
            </div>
          </div>
        )}

        {foscosData.license_type && (
          <div className="flex items-center space-x-3">
            <FileText className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">License Type:</span>
              <span className="ml-2 text-sm">{foscosData.license_type}</span>
            </div>
          </div>
        )}

        {foscosData.status && (
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Status:</span>
              <span className="ml-2 text-sm">{foscosData.status}</span>
            </div>
          </div>
        )}

        {foscosData.products && Array.isArray(foscosData.products) && (
          <div>
            <span className="text-sm font-medium text-gray-600">Products:</span>
            <div className="mt-2 space-y-1">
              {foscosData.products.map((product, index) => (
                <div key={index} className="text-sm bg-gray-50 px-3 py-2 rounded">
                  {product}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  if (!data) {
    return (
      <div className="text-center py-8">
        <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <p className="text-gray-500">No results available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Status Header */}
      <div className={`flex items-center justify-between p-4 rounded-lg border ${getStatusColor(data.status)}`}>
        <div className="flex items-center space-x-3">
          {getStatusIcon(data.status)}
          <div>
            <h3 className="font-medium">
              {data.status === 'success' && 'Extraction Successful'}
              {data.status === 'partial_success' && 'Partial Success'}
              {data.status === 'error' && 'Extraction Failed'}
            </h3>
            {data.timestamp && (
              <p className="text-sm opacity-75">
                Completed: {new Date(data.timestamp).toLocaleString()}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => copyToClipboard(JSON.stringify(data, null, 2))}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            title="Copy JSON"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={downloadJSON}
            className="p-2 hover:bg-white/50 rounded-lg transition-colors"
            title="Download JSON"
          >
            <Download className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Error Message */}
      {data.error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
            <div>
              <h4 className="font-medium text-red-800">Error Details</h4>
              <p className="text-sm text-red-700 mt-1">{data.error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Source URL */}
      {data.url && (
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-3">
            <ExternalLink className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Source URL:</span>
              <a 
                href={data.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="ml-2 text-sm text-blue-600 hover:text-blue-800 hover:underline break-all"
              >
                {data.url}
              </a>
            </div>
          </div>
        </div>
      )}

      {/* License Information */}
      {data.license_extraction && (
        <div className="bg-white border rounded-lg">
          <button
            onClick={() => toggleSection('license')}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
          >
            <h3 className="font-medium text-gray-900">License Information</h3>
            {expandedSections.license ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          
          {expandedSections.license && (
            <div className="border-t p-4">
              {renderLicenseInfo(data.license_extraction)}
            </div>
          )}
        </div>
      )}

      {/* FoSCoS Information */}
      {/* {data.foscos_result && (
        <div className="bg-white border rounded-lg">
          <button
            onClick={() => toggleSection('foscos')}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
          >
            <h3 className="font-medium text-gray-900">FoSCoS Database Results</h3>
            {expandedSections.foscos ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          
          {expandedSections.foscos && (
            <div className="border-t p-4">
              {renderFoscosInfo(data.foscos_result)}
            </div>
          )}
        </div>
      )} */}

      {/* Raw JSON Toggle */}
      <div className="bg-white border rounded-lg">
        <button
          onClick={() => setShowRawJSON(!showRawJSON)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
        >
          <h3 className="font-medium text-gray-900">Raw JSON Data</h3>
          {showRawJSON ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        
        {showRawJSON && (
          <div className="border-t">
            <pre className="p-4 bg-gray-50 text-xs overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;