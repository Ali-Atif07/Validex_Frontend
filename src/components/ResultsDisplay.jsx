// import React, { useState } from 'react';
// import { 
//   CheckCircle, 
//   XCircle, 
//   AlertTriangle, 
//   Copy, 
//   Download, 
//   Eye, 
//   EyeOff,
//   ExternalLink,
//   FileText,
//   Calendar,
//   MapPin,
//   Building,
//   Hash
// } from 'lucide-react';
// import { toast } from 'react-hot-toast';

// const ResultsDisplay = ({ data, sessionData }) => {
//   const [showRawJSON, setShowRawJSON] = useState(false);
//   const [expandedSections, setExpandedSections] = useState({
//     license: true,
//     foscos: true,
//     metadata: false
//   });

//   const toggleSection = (section) => {
//     setExpandedSections(prev => ({
//       ...prev,
//       [section]: !prev[section]
//     }));
//   };

//   const copyToClipboard = (text) => {
//     navigator.clipboard.writeText(text);
//     toast.success('Copied to clipboard!');
//   };

//   const downloadJSON = () => {
//     const dataStr = JSON.stringify(data, null, 2);
//     const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
//     const exportFileDefaultName = `foscos_results_${sessionData?.sessionId?.slice(0, 8) || 'foscos_results' || 'unknown'}.json`;
    
//     const linkElement = document.createElement('a');
//     linkElement.setAttribute('href', dataUri);
//     linkElement.setAttribute('download', exportFileDefaultName);
//     linkElement.click();
    
//     toast.success('JSON file downloaded!');
//   };

//   const getStatusIcon = (status) => {
//     switch (status) {
//       case 'success':
//         return <CheckCircle className="h-5 w-5 text-green-500" />;
//       case 'partial_success':
//         return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
//       case 'error':
//         return <XCircle className="h-5 w-5 text-red-500" />;
//       default:
//         return <FileText className="h-5 w-5 text-gray-500" />;
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status) {
//       case 'success':
//         return 'bg-green-50 border-green-200 text-green-800';
//       case 'partial_success':
//         return 'bg-yellow-50 border-yellow-200 text-yellow-800';
//       case 'error':
//         return 'bg-red-50 border-red-200 text-red-800';
//       default:
//         return 'bg-gray-50 border-gray-200 text-gray-800';
//     }
//   };

//   const renderLicenseInfo = (licenseData) => {
//     if (!licenseData) return null;

//     return (
//       <div className="space-y-4">
//         {licenseData.license_number && (
//           <div className="flex items-center space-x-3">
//             <Hash className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">License Number:</span>
//               <span className="ml-2 text-sm font-mono bg-gray-100 px-2 py-1 rounded">
//                 {licenseData.license_number}
//               </span>
//             </div>
//           </div>
//         )}

//         {licenseData.manufacturer_name && (
//           <div className="flex items-center space-x-3">
//             <Building className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Manufacturer:</span>
//               <span className="ml-2 text-sm">{licenseData.manufacturer_name}</span>
//             </div>
//           </div>
//         )}

//         {licenseData.shelf_life && (
//           <div className="flex items-center space-x-3">
//             <Calendar className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Shelf Life:</span>
//               <span className="ml-2 text-sm">{licenseData.shelf_life}</span>
//             </div>
//           </div>
//         )}

//         {licenseData.expiry_date && (
//           <div className="flex items-center space-x-3">
//             <Calendar className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Expiry Date:</span>
//               <span className="ml-2 text-sm">{licenseData.expiry_date}</span>
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   const renderFoscosInfo = (foscosData) => {
//     if (!foscosData) return null;

//     return (
//       <div className="space-y-4">
//         {foscosData.company_name && (
//           <div className="flex items-center space-x-3">
//             <Building className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Company:</span>
//               <span className="ml-2 text-sm">{foscosData.company_name}</span>
//             </div>
//           </div>
//         )}

//         {foscosData.address && (
//           <div className="flex items-start space-x-3">
//             <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Address:</span>
//               <span className="ml-2 text-sm">{foscosData.address}</span>
//             </div>
//           </div>
//         )}

//         {foscosData.license_type && (
//           <div className="flex items-center space-x-3">
//             <FileText className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">License Type:</span>
//               <span className="ml-2 text-sm">{foscosData.license_type}</span>
//             </div>
//           </div>
//         )}

//         {foscosData.status && (
//           <div className="flex items-center space-x-3">
//             <CheckCircle className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Status:</span>
//               <span className="ml-2 text-sm">{foscosData.status}</span>
//             </div>
//           </div>
//         )}

//         {foscosData.products && Array.isArray(foscosData.products) && (
//           <div>
//             <span className="text-sm font-medium text-gray-600">Products:</span>
//             <div className="mt-2 space-y-1">
//               {foscosData.products.map((product, index) => (
//                 <div key={index} className="text-sm bg-gray-50 px-3 py-2 rounded">
//                   {product}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     );
//   };

//   if (!data) {
//     return (
//       <div className="text-center py-8">
//         <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
//         <p className="text-gray-500">No results available</p>
//       </div>
//     );
//   }

//   return (
//     <div className="space-y-6">
//       {/* Status Header */}
//       <div className={`flex items-center justify-between p-4 rounded-lg border ${getStatusColor(data.status)}`}>
//         <div className="flex items-center space-x-3">
//           {getStatusIcon(data.status)}
//           <div>
//             <h3 className="font-medium">
//               {data.status === 'success' && 'Extraction Successful'}
//               {data.status === 'partial_success' && 'Partial Success'}
//               {data.status === 'error' && 'Extraction Failed'}
//             </h3>
//             {data.timestamp && (
//               <p className="text-sm opacity-75">
//                 Completed: {new Date(data.timestamp).toLocaleString()}
//               </p>
//             )}
//           </div>
//         </div>

//         <div className="flex items-center space-x-2">
//           <button
//             onClick={() => copyToClipboard(JSON.stringify(data, null, 2))}
//             className="p-2 hover:bg-white/50 rounded-lg transition-colors"
//             title="Copy JSON"
//           >
//             <Copy className="h-4 w-4" />
//           </button>
//           <button
//             onClick={downloadJSON}
//             className="p-2 hover:bg-white/50 rounded-lg transition-colors"
//             title="Download JSON"
//           >
//             <Download className="h-4 w-4" />
//           </button>
//         </div>
//       </div>

//       {/* Error Message */}
//       {data.error && (
//         <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//           <div className="flex items-start space-x-3">
//             <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
//             <div>
//               <h4 className="font-medium text-red-800">Error Details</h4>
//               <p className="text-sm text-red-700 mt-1">{data.error}</p>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Source URL */}
//       {data.url && (
//         <div className="bg-gray-50 rounded-lg p-4">
//           <div className="flex items-center space-x-3">
//             <ExternalLink className="h-4 w-4 text-gray-400" />
//             <div>
//               <span className="text-sm font-medium text-gray-600">Source URL:</span>
//               <a 
//                 href={data.url} 
//                 target="_blank" 
//                 rel="noopener noreferrer"
//                 className="ml-2 text-sm text-blue-600 hover:text-blue-800 hover:underline break-all"
//               >
//                 {data.url}
//               </a>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* License Information */}
//       {data.license_extraction && (
//         <div className="bg-white border rounded-lg">
//           <button
//             onClick={() => toggleSection('license')}
//             className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
//           >
//             <h3 className="font-medium text-gray-900">License Information</h3>
//             {expandedSections.license ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//           </button>
          
//           {expandedSections.license && (
//             <div className="border-t p-4">
//               {renderLicenseInfo(data.license_extraction)}
//             </div>
//           )}
//         </div>
//       )}

//       {/* FoSCoS Information */}
//       {/* {data.foscos_result && (
//         <div className="bg-white border rounded-lg">
//           <button
//             onClick={() => toggleSection('foscos')}
//             className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
//           >
//             <h3 className="font-medium text-gray-900">FoSCoS Database Results</h3>
//             {expandedSections.foscos ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//           </button>
          
//           {expandedSections.foscos && (
//             <div className="border-t p-4">
//               {renderFoscosInfo(data.foscos_result)}
//             </div>
//           )}
//         </div>
//       )} */}

//       {/* Raw JSON Toggle */}
//       <div className="bg-white border rounded-lg">
//         <button
//           onClick={() => setShowRawJSON(!showRawJSON)}
//           className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
//         >
//           <h3 className="font-medium text-gray-900">Raw JSON Data</h3>
//           {showRawJSON ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//         </button>
        
//         {showRawJSON && (
//           <div className="border-t">
//             <pre className="p-4 bg-gray-50 text-xs overflow-x-auto">
//               {JSON.stringify(data, null, 2)}
//             </pre>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default ResultsDisplay;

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
  Hash,
  Users,
  ShoppingBag
} from 'lucide-react';
import { toast } from 'react-hot-toast';

const ResultsDisplay = ({ data, sessionData }) => {
  const [showRawJSON, setShowRawJSON] = useState(false);
  const [expandedSections, setExpandedSections] = useState({
    license: true,
    foscos: true,
    searchResults: true,
    products: true,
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
    switch (status?.toLowerCase()) {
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
    switch (status?.toLowerCase()) {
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

  const getLicenseStatusBadge = (status) => {
    const statusLower = status?.toLowerCase();
    switch (statusLower) {
      case 'active':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">Active</span>;
      case 'suspended':
      case 'inactive':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">Suspended</span>;
      case 'pending':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">{status || 'Unknown'}</span>;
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
              <button
                onClick={() => copyToClipboard(licenseData.license_number)}
                className="ml-2 text-gray-400 hover:text-gray-600"
                title="Copy license number"
              >
                <Copy className="h-3 w-3" />
              </button>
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

  const renderSearchResults = (searchResults) => {
    if (!searchResults || !Array.isArray(searchResults) || searchResults.length === 0) {
      return (
        <div className="text-center py-4 text-gray-500">
          No search results available
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {searchResults.map((result, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-4 space-y-3">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{result.company_name}</h4>
                <div className="flex items-center mt-1">
                  {getLicenseStatusBadge(result.status)}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs text-gray-500">#{result.sno}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="flex items-center space-x-2">
                <Hash className="h-3 w-3 text-gray-400" />
                <span className="text-gray-600">License:</span>
                <span className="font-mono text-xs bg-white px-2 py-1 rounded border">
                  {result.license_number}
                </span>
                <button
                  onClick={() => copyToClipboard(result.license_number)}
                  className="text-gray-400 hover:text-gray-600"
                  title="Copy license number"
                >
                  <Copy className="h-3 w-3" />
                </button>
              </div>

              <div className="flex items-center space-x-2">
                <FileText className="h-3 w-3 text-gray-400" />
                <span className="text-gray-600">Type:</span>
                <span>{result.license_type}</span>
              </div>
            </div>

            {result.premises_address && (
              <div className="flex items-start space-x-2 text-sm">
                <MapPin className="h-3 w-3 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-gray-600">Address:</span>
                  <span className="ml-1">{result.premises_address}</span>
                </div>
              </div>
            )}

            {result.view_products_available && (
              <div className="flex items-center space-x-2 text-sm">
                <ShoppingBag className="h-3 w-3 text-green-500" />
                <span className="text-green-600 font-medium">Products available for viewing</span>
              </div>
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderProductDetails = (productDetails) => {
    if (!productDetails) return null;

    return (
      <div className="space-y-4">
        {productDetails.company_name && (
          <div className="flex items-center space-x-3">
            <Building className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Company:</span>
              <span className="ml-2 text-sm font-semibold">{productDetails.company_name}</span>
            </div>
          </div>
        )}

        {productDetails.license_number && (
          <div className="flex items-center space-x-3">
            <Hash className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">License:</span>
              <span className="ml-2 text-sm font-mono bg-gray-100 px-2 py-1 rounded">
                {productDetails.license_number}
              </span>
            </div>
          </div>
        )}

        {productDetails.address && (
          <div className="flex items-start space-x-3">
            <MapPin className="h-4 w-4 text-gray-400 mt-0.5" />
            <div>
              <span className="text-sm font-medium text-gray-600">Address:</span>
              <span className="ml-2 text-sm">{productDetails.address}</span>
            </div>
          </div>
        )}

        {productDetails.license_type && (
          <div className="flex items-center space-x-3">
            <FileText className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">License Type:</span>
              <span className="ml-2 text-sm">{productDetails.license_type}</span>
            </div>
          </div>
        )}

        {productDetails.status && (
          <div className="flex items-center space-x-3">
            <CheckCircle className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Status:</span>
              <span className="ml-2">{getLicenseStatusBadge(productDetails.status)}</span>
            </div>
          </div>
        )}

        {productDetails.validity && (
          <div className="flex items-center space-x-3">
            <Calendar className="h-4 w-4 text-gray-400" />
            <div>
              <span className="text-sm font-medium text-gray-600">Validity:</span>
              <span className="ml-2 text-sm">{productDetails.validity}</span>
            </div>
          </div>
        )}

        {productDetails.products && Array.isArray(productDetails.products) && productDetails.products.length > 0 && (
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="h-4 w-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-600">
                Authorized Products ({productDetails.products.length}):
              </span>
            </div>
            <div className="max-h-48 overflow-y-auto">
              <div className="grid grid-cols-1 gap-2">
                {productDetails.products.map((product, index) => (
                  <div key={index} className="text-sm bg-white px-3 py-2 rounded border border-gray-200">
                    {typeof product === 'string' ? product : JSON.stringify(product)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {productDetails.manufacturing_details && (
          <div className="bg-blue-50 rounded-lg p-4">
            <h5 className="font-medium text-blue-900 mb-2">Manufacturing Details</h5>
            <pre className="text-xs text-blue-800 whitespace-pre-wrap">
              {JSON.stringify(productDetails.manufacturing_details, null, 2)}
            </pre>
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
              {!data.status && 'Processing Complete'}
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
            <div className="flex-1">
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

      {/* Summary Section */}
      {data.foscos_result?.summary && (
        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-medium text-blue-900 mb-3">Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {data.foscos_result.summary.total_records_found || 0}
              </div>
              <div className="text-sm text-gray-600">Records Found</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {data.foscos_result?.product_details?.products?.length || 0}
              </div>
              <div className="text-sm text-gray-600">Products</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {data.foscos_result.summary.search_successful ? '✅' : '❌'}
              </div>
              <div className="text-sm text-gray-600">Search Status</div>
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

      {/* FoSCoS Search Results */}
      {data.foscos_result?.search_results && (
        <div className="bg-white border rounded-lg">
          <button
            onClick={() => toggleSection('searchResults')}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
          >
            <h3 className="font-medium text-gray-900">
              FoSCoS Search Results 
              <span className="ml-2 text-sm font-normal text-gray-500">
                ({data.foscos_result.search_results.length} found)
              </span>
            </h3>
            {expandedSections.searchResults ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          
          {expandedSections.searchResults && (
            <div className="border-t p-4">
              {renderSearchResults(data.foscos_result.search_results)}
            </div>
          )}
        </div>
      )}

      {/* Product Details */}
      {data.foscos_result?.product_details && (
        <div className="bg-white border rounded-lg">
          <button
            onClick={() => toggleSection('products')}
            className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
          >
            <h3 className="font-medium text-gray-900">Product Details</h3>
            {expandedSections.products ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
          
          {expandedSections.products && (
            <div className="border-t p-4">
              {renderProductDetails(data.foscos_result.product_details)}
            </div>
          )}
        </div>
      )}

      {/* Metadata */}
      <div className="bg-white border rounded-lg">
        <button
          onClick={() => toggleSection('metadata')}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50"
        >
          <h3 className="font-medium text-gray-900">Metadata</h3>
          {expandedSections.metadata ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
        
        {expandedSections.metadata && (
          <div className="border-t p-4 space-y-3 text-sm">
            {data.session_id && (
              <div>
                <span className="font-medium text-gray-600">Session ID:</span>
                <span className="ml-2 font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                  {data.session_id}
                </span>
              </div>
            )}
            {data.timestamp && (
              <div>
                <span className="font-medium text-gray-600">Timestamp:</span>
                <span className="ml-2">{data.timestamp}</span>
              </div>
            )}
            {data.foscos_result?.page_url && (
              <div>
                <span className="font-medium text-gray-600">FoSCoS URL:</span>
                <a 
                  href={data.foscos_result.page_url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-800 hover:underline break-all"
                >
                  {data.foscos_result.page_url}
                </a>
              </div>
            )}
          </div>
        )}
      </div>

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