



// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { toast, Toaster } from 'react-hot-toast';
// // import URLInput from './components/URLInput';
// // import ResultsDisplay from './components/ResultsDisplay';
// // import LoadingSpinner from './components/LoadingSpinner';
// // import SessionManager from './components/SessionManager';

// // const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

// // function App() {
// //   const [currentSession, setCurrentSession] = useState(null);
// //   const [sessionData, setSessionData] = useState(null);
// //   const [activeSessions, setActiveSessions] = useState([]);
// //   const [allResults, setAllResults] = useState([]);
// //   const [isLoading, setIsLoading] = useState(false);
// //   const [selectedResult, setSelectedResult] = useState(null);
// //   const [showDetailModal, setShowDetailModal] = useState(false);
// //   const [cacheStats, setCacheStats] = useState({ available: false });
// //   const [showCachePanel, setShowCachePanel] = useState(false);

// //   // New state for success and error handling
// //   const [pageState, setPageState] = useState('normal'); // 'normal', 'success', 'error'
// //   const [successMessage, setSuccessMessage] = useState('');
// //   const [serverConnected, setServerConnected] = useState(true);

// //   // Poll for session updates
// //   useEffect(() => {
// //     if (!currentSession) return;

// //     const pollInterval = setInterval(async () => {
// //       try {
// //         const response = await axios.get(`${API_BASE}/status/${currentSession}`);
// //         setSessionData(response.data);
// //         setServerConnected(true);

// //         // Stop polling if completed or error
// //         if (['completed', 'error', 'completed_no_result', 'timeout'].includes(response.data.status)) {
// //           clearInterval(pollInterval);
// //           setIsLoading(false);

// //           if (response.data.status === 'completed') {
// //             // Show success state for the whole page
// //             setPageState('success');
// //             setSuccessMessage(response.data.fromCache ? 
// //               'Data loaded successfully from cache!' : 
// //               'Scraping completed successfully!'
// //             );

// //             // Auto-hide success state after 3 seconds
// //             setTimeout(() => setPageState('normal'), 3000);
// //           } else if (response.data.status === 'error' || response.data.status === 'timeout') {
// //             setPageState('error');
// //             toast.error(response.data.error || 'Process failed or timed out');
// //           }

// //           // Refresh results when completed
// //           loadAllResults();
// //           loadCacheStats();
// //         }
// //       } catch (error) {
// //         console.error('Error polling session status:', error);
// //         setServerConnected(false);

// //         // Handle session cleanup without showing error toasts
// //         if (error.response?.status === 404) {
// //           setCurrentSession(null);
// //           setSessionData(null);
// //           clearInterval(pollInterval);
// //           setIsLoading(false);
// //         }
// //       }
// //     }, 2000);

// //     return () => clearInterval(pollInterval);
// //   }, [currentSession]);

// //   // Load active sessions, results and cache stats on component mount
// //   useEffect(() => {
// //     const initializeApp = async () => {
// //       try {
// //         await checkServerHealth();
// //         await loadActiveSessions();
// //         await loadAllResults();
// //         await loadCacheStats();
// //         setServerConnected(true);
// //       } catch (error) {
// //         console.error('App initialization error:', error);
// //         setServerConnected(false);
// //       }
// //     };

// //     initializeApp();
// //   }, []);

// //   const checkServerHealth = async () => {
// //     try {
// //       await axios.get(`${API_BASE}/health`, { timeout: 5000 });
// //       setServerConnected(true);
// //     } catch (error) {
// //       setServerConnected(false);
// //       console.error('Server health check failed:', error);
// //     }
// //   };

// //   const loadCacheStats = async () => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/cache/stats`);
// //       setCacheStats(response.data);
// //     } catch (error) {
// //       console.error('Error loading cache stats:', error);
// //       setCacheStats({ available: false, error: error.message });
// //     }
// //   };

// //   const clearAllCache = async () => {
// //     if (!window.confirm('Are you sure you want to clear all cached data?')) {
// //       return;
// //     }

// //     try {
// //       await axios.delete(`${API_BASE}/cache`);
// //       toast.success('All cache cleared successfully');
// //       setPageState('success');
// //       setSuccessMessage('Cache cleared successfully!');
// //       setTimeout(() => setPageState('normal'), 2000);
// //       loadCacheStats();
// //     } catch (error) {
// //       console.error('Error clearing cache:', error);
// //       if (error.response?.status === 503) {
// //         toast.error('Cache service not available');
// //       } else {
// //         toast.error('Failed to clear cache');
// //       }
// //     }
// //   };

// //   const clearUrlCache = async (url) => {
// //     try {
// //       await axios.delete(`${API_BASE}/cache/${encodeURIComponent(url)}`);
// //       toast.success('Cache cleared for URL');
// //       loadCacheStats();
// //     } catch (error) {
// //       console.error('Error clearing URL cache:', error);
// //     }
// //   };

// //   const loadActiveSessions = async () => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/sessions`);
// //       const sessions = response.data.sessions || [];
// //       setActiveSessions(sessions);
// //       setServerConnected(true);

// //       // Clean up if current session no longer exists
// //       if (currentSession && !sessions.find(s => s.sessionId === currentSession)) {
// //         setCurrentSession(null);
// //         setSessionData(null);
// //         setIsLoading(false);
// //       }

// //       loadAllResults();
// //     } catch (error) {
// //       console.error('Error loading sessions:', error);
// //       setServerConnected(false);
// //     }
// //   };

// //   const loadAllResults = async () => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/results`);
// //       setAllResults(response.data.files || []);
// //       setServerConnected(true);
// //     } catch (error) {
// //       console.error('Error loading results:', error);
// //       setServerConnected(false);
// //       if (error.response?.status === 404) {
// //         setAllResults([]);
// //       }
// //     }
// //   };

// //   const handleStartScraping = async (url, skipCache = false) => {
// //     try {
// //       setIsLoading(true);
// //       setCurrentSession(null);
// //       setSessionData(null);
// //       setPageState('normal');

// //       const response = await axios.post(`${API_BASE}/scrape`, { url, skipCache });

// //       if (response.data.sessionId) {
// //         setCurrentSession(response.data.sessionId);
// //         setServerConnected(true);
// //         if (skipCache) {
// //           toast.success('Fresh scraping started (cache bypassed)!');
// //         } else {
// //           toast.success('Scraping started successfully!');
// //         }
// //         loadActiveSessions();
// //       } else {
// //         throw new Error('No session ID received');
// //       }
// //     } catch (error) {
// //       setIsLoading(false);
// //       setServerConnected(false);
// //       const errorMessage = error.response?.data?.error || 'Failed to start scraping';
// //       toast.error(errorMessage);
// //       console.error('Error starting scraping:', error);
// //     }
// //   };

// //   const handleSelectSession = async (sessionId) => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/status/${sessionId}`);
// //       setCurrentSession(sessionId);
// //       setSessionData(response.data);
// //       setServerConnected(true);

// //       if (['initializing', 'checking_cache', 'preparing', 'starting_python', 'extracting_license', 'running_foscos', 'navigating', 'searching', 'extracting_products', 'finalizing'].includes(response.data.status)) {
// //         setIsLoading(true);
// //       } else {
// //         setIsLoading(false);
// //       }
// //     } catch (error) {
// //       setServerConnected(false);
// //       if (error.response?.status === 404) {
// //         loadActiveSessions();
// //       }
// //       console.error('Error loading session:', error);
// //     }
// //   };

// //   const handleDeleteSession = async (sessionId) => {
// //     try {
// //       await axios.delete(`${API_BASE}/sessions/${sessionId}`);
// //       toast.success('Session deleted successfully');

// //       if (currentSession === sessionId) {
// //         setCurrentSession(null);
// //         setSessionData(null);
// //         setIsLoading(false);
// //       }

// //       loadActiveSessions();
// //     } catch (error) {
// //       if (error.response?.status === 404) {
// //         loadActiveSessions();
// //       }
// //       console.error('Error deleting session:', error);
// //     }
// //   };

// //   const handleCardClick = async (filename) => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/results/${filename}`);
// //       setSelectedResult(response.data);
// //       setShowDetailModal(true);
// //     } catch (error) {
// //       if (error.response?.status === 404) {
// //         loadAllResults();
// //         toast.error('Result file no longer exists');
// //       } else {
// //         toast.error('Error loading result details');
// //       }
// //       console.error('Error loading result details:', error);
// //     }
// //   };

// //   const handleDownloadJSON = async (filename) => {
// //     try {
// //       const response = await axios.get(`${API_BASE}/results/${filename}`);

// //       // Create blob and download
// //       const blob = new Blob([JSON.stringify(response.data, null, 2)], {
// //         type: 'application/json'
// //       });

// //       const url = window.URL.createObjectURL(blob);
// //       const link = document.createElement('a');
// //       link.href = url;
// //       link.setAttribute('download', filename);
// //       document.body.appendChild(link);
// //       link.click();
// //       link.remove();
// //       window.URL.revokeObjectURL(url);

// //       toast.success('JSON downloaded successfully!');
// //     } catch (error) {
// //       if (error.response?.status === 404) {
// //         loadAllResults();
// //         toast.error('Result file no longer exists');
// //       } else {
// //         toast.error('Error downloading file');
// //       }
// //       console.error('Error downloading JSON:', error);
// //     }
// //   };

// //   const getStatusColor = (status) => {
// //     switch (status?.toLowerCase()) {
// //       case 'active':
// //         return 'bg-green-100 text-green-800';
// //       case 'inactive':
// //       case 'suspended':
// //         return 'bg-red-100 text-red-800';
// //       case 'pending':
// //         return 'bg-yellow-100 text-yellow-800';
// //       default:
// //         return 'bg-gray-100 text-gray-800';
// //     }
// //   };

// //   // Success Overlay Component
// //   const SuccessOverlay = () => (
// //     <div className="fixed inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center z-50">
// //       <div className="text-center text-white">
// //         <div className="text-8xl mb-4">✅</div>
// //         <h2 className="text-4xl font-bold mb-2">Success!</h2>
// //         <p className="text-xl">{successMessage}</p>
// //       </div>
// //     </div>
// //   );

// //   // Error State Component - Shows cached files when error occurs
// //   const ErrorStateWithFiles = () => (
// //     <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-6">
// //       <div className="flex">
// //         <div className="flex-shrink-0">
// //           <div className="text-red-400 text-2xl">⚠️</div>
// //         </div>
// //         <div className="ml-3 flex-1">
// //           <h3 className="text-lg font-medium text-red-800">Error Occurred</h3>
// //           <p className="text-red-700 mb-4">
// //             There was an issue with the scraping process. Here are your previously saved results:
// //           </p>

// //           {allResults.length > 0 ? (
// //             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //               {allResults.slice(0, 6).map((result, index) => (
// //                 <div
// //                   key={result.filename}
// //                   className="border border-red-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer bg-white"
// //                   onClick={() => handleCardClick(result.filename)}
// //                 >
// //                   <div className="flex items-center mb-2">
// //                     <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
// //                     <span className="text-sm text-gray-600 truncate">
// //                       {result.source_license || 'Cached Result'}
// //                     </span>
// //                   </div>
// //                   <div className="text-xs text-gray-500">
// //                     {result.company || 'Previous scraping result'}
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           ) : (
// //             <p className="text-red-600">No cached results available.</p>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );

// //   // Connection Status Indicator
// //   const ConnectionStatus = () => (
// //     <div className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
// //       serverConnected 
// //         ? 'bg-green-100 text-green-800' 
// //         : 'bg-red-100 text-red-800'
// //     }`}>
// //       <div className={`w-2 h-2 rounded-full mr-1 ${
// //         serverConnected ? 'bg-green-500' : 'bg-red-500'
// //       }`}></div>
// //       {serverConnected ? 'Connected' : 'Disconnected'}
// //     </div>
// //   );

// //   return (
// //     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
// //       <Toaster position="top-right" />

// //       {/* Success Overlay */}
// //       {pageState === 'success' && <SuccessOverlay />}

// //       {/* Header */}
// //       <div className="bg-white shadow-sm border-b">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
// //           <div className="flex items-center justify-between">
// //             <div className="flex items-center space-x-4">
// //               <div className="flex-shrink-0">
// //                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
// //                   <span className="text-white font-bold text-lg">FS</span>
// //                 </div>
// //               </div>
// //               <div>
// //                 <h1 className="text-2xl font-bold text-gray-900">FoSCoS License Scraper</h1>
// //                 <p className="text-gray-600">Extract license information and product details automatically with Redis caching</p>
// //               </div>
// //             </div>

// //             {/* Connection Status */}
// //             <div className="flex items-center space-x-4">
// //               <ConnectionStatus />
// //               <button
// //                 onClick={() => setShowCachePanel(!showCachePanel)}
// //                 className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
// //               >
// //                 Cache Panel
// //               </button>
// //             </div>
// //           </div>

// //           {/* Cache Panel */}
// //           {showCachePanel && (
// //             <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
// //               <div className="flex items-center justify-between mb-3">
// //                 <h3 className="text-lg font-semibold text-blue-900">Cache Management</h3>
// //                 <button
// //                   onClick={() => setShowCachePanel(false)}
// //                   className="text-blue-700 hover:text-blue-800"
// //                 >
// //                   ✕
// //                 </button>
// //               </div>

// //               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
// //                 <div className="bg-white rounded-md p-3 text-center">
// //                   <div className="text-2xl font-bold text-blue-600">
// //                     {cacheStats.available ? cacheStats.keyCount || 0 : 'N/A'}
// //                   </div>
// //                   <div className="text-sm text-gray-600">Cached URLs</div>
// //                 </div>
// //                 <div className="bg-white rounded-md p-3 text-center">
// //                   <div className="text-2xl font-bold text-green-600">
// //                     {cacheStats.available ? cacheStats.memoryUsage || '0B' : 'N/A'}
// //                   </div>
// //                   <div className="text-sm text-gray-600">Memory Used</div>
// //                 </div>
// //                 <div className="bg-white rounded-md p-3 text-center">
// //                   <div className={`text-2xl font-bold ${cacheStats.available ? 'text-green-600' : 'text-red-600'}`}>
// //                     {cacheStats.available ? '🟢' : '🔴'}
// //                   </div>
// //                   <div className="text-sm text-gray-600">Status</div>
// //                 </div>
// //               </div>

// //               <div className="flex justify-center">
// //                 <button
// //                   onClick={clearAllCache}
// //                   disabled={!cacheStats.available}
// //                   className={`px-4 py-2 rounded-lg text-sm font-medium ${
// //                     cacheStats.available 
// //                       ? 'bg-red-600 hover:bg-red-700 text-white' 
// //                       : 'bg-gray-300 text-gray-500 cursor-not-allowed'
// //                   }`}
// //                 >
// //                   Clear All Cache
// //                 </button>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>

// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //         {/* Show Error State with Files when error occurs */}
// //         {pageState === 'error' && <ErrorStateWithFiles />}

// //         <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
// //           {/* Left Sidebar - Session Manager */}
// //           <div className="lg:col-span-1">
// //             <SessionManager
// //               sessions={activeSessions}
// //               currentSession={currentSession}
// //               onSelectSession={handleSelectSession}
// //               onDeleteSession={handleDeleteSession}
// //               onRefresh={loadActiveSessions}
// //             />
// //           </div>

// //           {/* Main Content */}
// //           <div className="lg:col-span-3 space-y-8">
// //             {/* URL Input Section */}
// //             <div className="bg-white rounded-xl shadow-sm border p-6">
// //               <h2 className="text-lg font-semibold text-gray-900 mb-4">Start New Scraping Task</h2>
// //               <URLInput
// //                 onSubmit={handleStartScraping}
// //                 isLoading={isLoading}
// //                 cacheAvailable={cacheStats.available}
// //               />
// //             </div>

// //             {/* Results Cards Section */}
// //             {allResults.length > 0 && (
// //               <div className="bg-white rounded-xl shadow-sm border p-6">
// //                 <div className="flex items-center justify-between mb-6">
// //                   <h2 className="text-lg font-semibold text-gray-900">
// //                     Scraped Results 
// //                     <span className="ml-2 text-sm font-normal text-green-600">
// //                       ({allResults.length} files available)
// //                     </span>
// //                   </h2>
// //                   <button
// //                     onClick={loadAllResults}
// //                     className="text-blue-600 hover:text-blue-700 text-sm font-medium"
// //                   >
// //                     Refresh
// //                   </button>
// //                 </div>

// //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
// //                   {allResults.map((result, index) => (
// //                     <div
// //                       key={result.filename}
// //                       className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-gray-50"
// //                       onClick={() => handleCardClick(result.filename)}
// //                     >
// //                       {/* License Number */}
// //                       <div className="flex items-center mb-2">
// //                         <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
// //                         <span className="text-sm text-gray-600 truncate" title={result.source_license || 'No license available'}>
// //                           License: {result.source_license || 'N/A'}
// //                         </span>
// //                       </div>

// //                       {/* Company Name */}
// //                       <div className="mb-2">
// //                         <span className="text-sm font-medium text-gray-900">
// //                           {result.company || 'Unknown Company'}
// //                         </span>
// //                       </div>

// //                       {/* Status and Action Buttons */}
// //                       <div className="flex items-center justify-between mb-2">
// //                         <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
// //                           {result.status || 'completed'}
// //                         </span>
// //                         <button
// //                           onClick={(e) => {
// //                             e.stopPropagation();
// //                             handleDownloadJSON(result.filename);
// //                           }}
// //                           className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
// //                         >
// //                           Download JSON
// //                         </button>
// //                       </div>

// //                       {/* File info */}
// //                       <div className="pt-2 border-t border-gray-200">
// //                         <div className="flex items-center justify-between">
// //                           <span className="text-xs text-gray-500">
// //                             {new Date(result.created).toLocaleDateString()}
// //                           </span>
// //                           <span className="text-xs text-gray-500">
// //                             {Math.round(result.size / 1024)}KB
// //                           </span>
// //                         </div>
// //                       </div>

// //                       {/* Products count if available */}
// //                       {result.products_count > 0 && (
// //                         <div className="mt-2 pt-2 border-t border-gray-200">
// //                           <span className="text-xs text-green-600 font-medium">
// //                             {result.products_count} products found
// //                           </span>
// //                         </div>
// //                       )}
// //                     </div>
// //                   ))}
// //                 </div>
// //               </div>
// //             )}

// //             {/* Status Section */}
// //             {(isLoading || sessionData) && (
// //               <div className="bg-white rounded-xl shadow-sm border p-6">
// //                 <div className="flex items-center justify-between mb-4">
// //                   <h2 className="text-lg font-semibold text-gray-900">
// //                     Scraping Progress
// //                     {sessionData && (
// //                       <span className="ml-2 text-sm font-normal text-gray-500">
// //                         Session: {sessionData.sessionId.slice(0, 8)}...
// //                       </span>
// //                     )}
// //                   </h2>

// //                   {/* Cache indicator */}
// //                   {sessionData?.fromCache && (
// //                     <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
// //                       📦 From Cache
// //                     </div>
// //                   )}
// //                 </div>

// //                 {isLoading && <LoadingSpinner sessionData={sessionData} />}
// //               </div>
// //             )}

// //             {/* Results Section */}
// //             {sessionData && sessionData.result && (
// //               <div className="bg-white rounded-xl shadow-sm border p-6">
// //                 <div className="flex items-center justify-between mb-4">
// //                   <h2 className="text-lg font-semibold text-gray-900">Scraping Results</h2>
// //                   {sessionData.fromCache && (
// //                     <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
// //                       📦 Loaded from Cache
// //                     </span>
// //                   )}
// //                 </div>
// //                 <ResultsDisplay data={sessionData.result} sessionData={sessionData} />
// //               </div>
// //             )}

// //             {/* Logs Section */}
// //             {sessionData && sessionData.logs && sessionData.logs.length > 0 && (
// //               <div className="bg-white rounded-xl shadow-sm border p-6">
// //                 <h2 className="text-lg font-semibold text-gray-900 mb-4">Process Logs</h2>
// //                 <div className="bg-gray-50 rounded-lg p-4 max-h-60 overflow-y-auto">
// //                   <div className="space-y-1">
// //                     {sessionData.logs.map((log, index) => (
// //                       <div key={index} className="text-sm font-mono">
// //                         <span className="text-gray-500">
// //                           {new Date(log.timestamp).toLocaleTimeString()}
// //                         </span>
// //                         <span className="ml-2 text-gray-800">{log.message}</span>
// //                       </div>
// //                     ))}
// //                   </div>
// //                 </div>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </div>

// //       {/* Detail Modal */}
// //       {showDetailModal && selectedResult && (
// //         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
// //           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
// //             <div className="p-6 border-b">
// //               <div className="flex items-center justify-between">
// //                 <h2 className="text-xl font-semibold text-gray-900">Scraping Result Details</h2>
// //                 <button
// //                   onClick={() => setShowDetailModal(false)}
// //                   className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
// //                 >
// //                   ×
// //                 </button>
// //               </div>
// //             </div>

// //             <div className="p-6 space-y-6">
// //               {/* Cache Information */}
// //               {selectedResult.fromCache && (
// //                 <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
// //                   <div className="flex items-center">
// //                     <span className="text-lg">📦</span>
// //                     <div className="ml-3">
// //                       <h3 className="text-lg font-semibold text-yellow-900">Cached Result</h3>
// //                       <p className="text-sm text-yellow-800">This result was loaded from cache to provide faster response times.</p>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Summary Section */}
// //               {selectedResult.summary && (
// //                 <div className="bg-blue-50 rounded-lg p-4">
// //                   <h3 className="text-lg font-semibold text-blue-900 mb-3">Summary</h3>
// //                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
// //                     <div className="text-center">
// //                       <div className="text-2xl font-bold text-blue-600">
// //                         {selectedResult.summary.total_records_found || 0}
// //                       </div>
// //                       <div className="text-sm text-gray-600">Records Found</div>
// //                     </div>
// //                     <div className="text-center">
// //                       <div className="text-2xl font-bold text-green-600">
// //                         {selectedResult.product_details?.products?.length || 0}
// //                       </div>
// //                       <div className="text-sm text-gray-600">Products</div>
// //                     </div>
// //                     <div className="text-center">
// //                       <div className="text-2xl font-bold text-purple-600">
// //                         {selectedResult.summary.search_successful ? 'SUCCESS' : 'FAILED'}
// //                       </div>
// //                       <div className="text-sm text-gray-600">Status</div>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Company Information */}
// //               {selectedResult.search_results && selectedResult.search_results[0] && (
// //                 <div className="bg-gray-50 rounded-lg p-4">
// //                   <h3 className="text-lg font-semibold text-gray-900 mb-3">Company Information</h3>
// //                   <div className="space-y-3">
// //                     <div>
// //                       <span className="font-medium text-gray-700">Company Name:</span>
// //                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].company_name}</span>
// //                     </div>
// //                     <div>
// //                       <span className="font-medium text-gray-700">License Number:</span>
// //                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_number}</span>
// //                     </div>
// //                     <div>
// //                       <span className="font-medium text-gray-700">License Type:</span>
// //                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_type}</span>
// //                     </div>
// //                     <div>
// //                       <span className="font-medium text-gray-700">Status:</span>
// //                       <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedResult.search_results[0].status)}`}>
// //                         {selectedResult.search_results[0].status}
// //                       </span>
// //                     </div>
// //                     <div>
// //                       <span className="font-medium text-gray-700">Address:</span>
// //                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].premises_address}</span>
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Products List */}
// //               {selectedResult.product_details?.products && (
// //                 <div className="bg-green-50 rounded-lg p-4">
// //                   <h3 className="text-lg font-semibold text-green-900 mb-3">
// //                     Authorized Products ({selectedResult.product_details.products.length})
// //                   </h3>
// //                   <div className="max-h-60 overflow-y-auto">
// //                     <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
// //                       {selectedResult.product_details.products.map((product, index) => (
// //                         <div key={index} className="text-sm p-2 bg-white rounded border">
// //                           {product}
// //                         </div>
// //                       ))}
// //                     </div>
// //                   </div>
// //                 </div>
// //               )}

// //               {/* Raw JSON Data */}
// //               <div className="bg-gray-100 rounded-lg p-4">
// //                 <h3 className="text-lg font-semibold text-gray-900 mb-3">Raw Data</h3>
// //                 <pre className="text-xs text-gray-700 overflow-auto max-h-40 bg-white p-3 rounded border">
// //                   {JSON.stringify(selectedResult, null, 2)}
// //                 </pre>
// //               </div>
// //             </div>
// //           </div>
// //         </div>
// //       )}

// //       {/* Footer */}
// //       <footer className="bg-gray-50 border-t mt-16">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //           <div className="text-center text-gray-600">
// //             <p className="text-sm">
// //               FoSCoS License Scraper - Automated license information extraction with Redis caching
// //             </p>
// //             <p className="text-xs mt-2">
// //               Built with React, Node.js, Python, and Redis
// //             </p>
// //             {!serverConnected && (
// //               <div className="mt-4 p-3 bg-red-100 rounded-lg inline-block">
// //                 <p className="text-red-700 text-sm font-medium">
// //                   Server connection lost. Results may be outdated.
// //                 </p>
// //               </div>
// //             )}
// //           </div>
// //         </div>
// //       </footer>
// //     </div>
// //   );
// // }

// // export default App;

// import React, { useState, useEffect } from 'react';
// import { toast, Toaster } from 'react-hot-toast';

// function App() {
//   const [allResults, setAllResults] = useState([]);
//   const [selectedResult, setSelectedResult] = useState(null);
//   const [showDetailModal, setShowDetailModal] = useState(false);
//   const [isLoading, setIsLoading] = useState(true);
//   const [successMessage, setSuccessMessage] = useState('');
//   const [pageState, setPageState] = useState('normal');

//   // Load results from local files
//   useEffect(() => {
//     loadLocalResults();
//   }, []);

//   const loadLocalResults = async () => {
//     try {
//       setIsLoading(true);

//       // Try to read results from the results folder
//       const results = [];

//       // You'll need to manually list your files here or use a directory listing
//       // For now, let's try to read common file patterns
//       const possibleFiles = [
//         'result_1.json',
//         'result_2.json', 
//         'result_3.json',
//         'scraping_result.json',
//         'foscos_result.json'
//       ];

//       for (const filename of possibleFiles) {
//         try {
//           const fileContent = await window.fs.readFile(`results/${filename}`, { encoding: 'utf8' });
//           const jsonData = JSON.parse(fileContent);

//           // Extract metadata for the card display
//           const resultCard = {
//             filename: filename,
//             source_license: jsonData.search_results?.[0]?.license_number || jsonData.license_number || 'N/A',
//             company: jsonData.search_results?.[0]?.company_name || jsonData.company_name || 'Unknown Company',
//             status: jsonData.search_results?.[0]?.status || jsonData.status || 'completed',
//             created: new Date().toISOString(), // Use current date as fallback
//             size: JSON.stringify(jsonData).length,
//             products_count: jsonData.product_details?.products?.length || 0,
//             data: jsonData // Store full data for modal
//           };

//           results.push(resultCard);
//         } catch (error) {
//           // File doesn't exist or can't be read, skip it
//           console.log(`File ${filename} not found or invalid`);
//         }
//       }

//       setAllResults(results);

//       if (results.length > 0) {
//         setPageState('success');
//         setSuccessMessage(`Successfully loaded ${results.length} result files!`);
//         setTimeout(() => setPageState('normal'), 3000);
//         toast.success(`Loaded ${results.length} result files`);
//       } else {
//         toast.error('No result files found in results/ folder');
//       }

//     } catch (error) {
//       console.error('Error loading local results:', error);
//       toast.error('Error loading result files');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleCardClick = (result) => {
//     setSelectedResult(result.data);
//     setShowDetailModal(true);
//   };

//   const handleDownloadJSON = (result) => {
//     try {
//       const blob = new Blob([JSON.stringify(result.data, null, 2)], {
//         type: 'application/json'
//       });

//       const url = window.URL.createObjectURL(blob);
//       const link = document.createElement('a');
//       link.href = url;
//       link.setAttribute('download', result.filename);
//       document.body.appendChild(link);
//       link.click();
//       link.remove();
//       window.URL.revokeObjectURL(url);

//       toast.success('JSON downloaded successfully!');
//     } catch (error) {
//       toast.error('Error downloading file');
//       console.error('Error downloading JSON:', error);
//     }
//   };

//   const getStatusColor = (status) => {
//     switch (status?.toLowerCase()) {
//       case 'active':
//         return 'bg-green-100 text-green-800';
//       case 'inactive':
//       case 'suspended':
//         return 'bg-red-100 text-red-800';
//       case 'pending':
//         return 'bg-yellow-100 text-yellow-800';
//       default:
//         return 'bg-gray-100 text-gray-800';
//     }
//   };

//   // Success Overlay Component
//   const SuccessOverlay = () => (
//     <div className="fixed inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center z-50">
//       <div className="text-center text-white">
//         <div className="text-8xl mb-4">✅</div>
//         <h2 className="text-4xl font-bold mb-2">Success!</h2>
//         <p className="text-xl">{successMessage}</p>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
//       <Toaster position="top-right" />

//       {/* Success Overlay */}
//       {pageState === 'success' && <SuccessOverlay />}

//       {/* Header */}
//       <div className="bg-white shadow-sm border-b">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-4">
//               <div className="flex-shrink-0">
//                 <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
//                   <span className="text-white font-bold text-lg">FS</span>
//                 </div>
//               </div>
//               <div>
//                 <h1 className="text-2xl font-bold text-gray-900">FoSCoS License Results Viewer</h1>
//                 <p className="text-gray-600">View saved license information and product details</p>
//               </div>
//             </div>

//             <button
//               onClick={loadLocalResults}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
//             >
//               Refresh Results
//             </button>
//           </div>
//         </div>
//       </div>

//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Loading State */}
//         {isLoading && (
//           <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
//             <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
//             <p className="text-gray-600">Loading result files...</p>
//           </div>
//         )}

//         {/* Results Cards Section */}
//         {!isLoading && allResults.length > 0 && (
//           <div className="bg-white rounded-xl shadow-sm border p-6">
//             <div className="flex items-center justify-between mb-6">
//               <h2 className="text-lg font-semibold text-gray-900">
//                 Saved Results 
//                 <span className="ml-2 text-sm font-normal text-green-600">
//                   ({allResults.length} files available)
//                 </span>
//               </h2>
//               <button
//                 onClick={loadLocalResults}
//                 className="text-blue-600 hover:text-blue-700 text-sm font-medium"
//               >
//                 Refresh
//               </button>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
//               {allResults.map((result, index) => (
//                 <div
//                   key={result.filename}
//                   className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-gray-50"
//                   onClick={() => handleCardClick(result)}
//                 >
//                   {/* License Number */}
//                   <div className="flex items-center mb-2">
//                     <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
//                     <span className="text-sm text-gray-600 truncate" title={result.source_license}>
//                       License: {result.source_license}
//                     </span>
//                   </div>

//                   {/* Company Name */}
//                   <div className="mb-2">
//                     <span className="text-sm font-medium text-gray-900">
//                       {result.company}
//                     </span>
//                   </div>

//                   {/* Status and Action Buttons */}
//                   <div className="flex items-center justify-between mb-2">
//                     <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
//                       {result.status}
//                     </span>
//                     <button
//                       onClick={(e) => {
//                         e.stopPropagation();
//                         handleDownloadJSON(result);
//                       }}
//                       className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
//                     >
//                       Download JSON
//                     </button>
//                   </div>

//                   {/* File info */}
//                   <div className="pt-2 border-t border-gray-200">
//                     <div className="flex items-center justify-between">
//                       <span className="text-xs text-gray-500">
//                         {result.filename}
//                       </span>
//                       <span className="text-xs text-gray-500">
//                         {Math.round(result.size / 1024)}KB
//                       </span>
//                     </div>
//                   </div>

//                   {/* Products count if available */}
//                   {result.products_count > 0 && (
//                     <div className="mt-2 pt-2 border-t border-gray-200">
//                       <span className="text-xs text-green-600 font-medium">
//                         {result.products_count} products found
//                       </span>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {/* Empty State */}
//         {!isLoading && allResults.length === 0 && (
//           <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
//             <div className="text-6xl mb-4">📁</div>
//             <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Found</h3>
//             <p className="text-gray-600 mb-4">
//               No result files found in the results/ folder. Make sure your JSON files are placed in the results directory.
//             </p>
//             <button
//               onClick={loadLocalResults}
//               className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
//             >
//               Try Again
//             </button>
//           </div>
//         )}
//       </div>

//       {/* Detail Modal */}
//       {showDetailModal && selectedResult && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
//             <div className="p-6 border-b">
//               <div className="flex items-center justify-between">
//                 <h2 className="text-xl font-semibold text-gray-900">Result Details</h2>
//                 <button
//                   onClick={() => setShowDetailModal(false)}
//                   className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
//                 >
//                   ×
//                 </button>
//               </div>
//             </div>

//             <div className="p-6 space-y-6">
//               {/* Summary Section */}
//               {selectedResult.summary && (
//                 <div className="bg-blue-50 rounded-lg p-4">
//                   <h3 className="text-lg font-semibold text-blue-900 mb-3">Summary</h3>
//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//                     <div className="text-center">
//                       <div className="text-2xl font-bold text-blue-600">
//                         {selectedResult.summary.total_records_found || 0}
//                       </div>
//                       <div className="text-sm text-gray-600">Records Found</div>
//                     </div>
//                     <div className="text-center">
//                       <div className="text-2xl font-bold text-green-600">
//                         {selectedResult.product_details?.products?.length || 0}
//                       </div>
//                       <div className="text-sm text-gray-600">Products</div>
//                     </div>
//                     <div className="text-center">
//                       <div className="text-2xl font-bold text-purple-600">
//                         {selectedResult.summary.search_successful ? 'SUCCESS' : 'FAILED'}
//                       </div>
//                       <div className="text-sm text-gray-600">Status</div>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Company Information */}
//               {selectedResult.search_results && selectedResult.search_results[0] && (
//                 <div className="bg-gray-50 rounded-lg p-4">
//                   <h3 className="text-lg font-semibold text-gray-900 mb-3">Company Information</h3>
//                   <div className="space-y-3">
//                     <div>
//                       <span className="font-medium text-gray-700">Company Name:</span>
//                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].company_name}</span>
//                     </div>
//                     <div>
//                       <span className="font-medium text-gray-700">License Number:</span>
//                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_number}</span>
//                     </div>
//                     <div>
//                       <span className="font-medium text-gray-700">License Type:</span>
//                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_type}</span>
//                     </div>
//                     <div>
//                       <span className="font-medium text-gray-700">Status:</span>
//                       <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedResult.search_results[0].status)}`}>
//                         {selectedResult.search_results[0].status}
//                       </span>
//                     </div>
//                     <div>
//                       <span className="font-medium text-gray-700">Address:</span>
//                       <span className="ml-2 text-gray-900">{selectedResult.search_results[0].premises_address}</span>
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Products List */}
//               {selectedResult.product_details?.products && (
//                 <div className="bg-green-50 rounded-lg p-4">
//                   <h3 className="text-lg font-semibold text-green-900 mb-3">
//                     Authorized Products ({selectedResult.product_details.products.length})
//                   </h3>
//                   <div className="max-h-60 overflow-y-auto">
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
//                       {selectedResult.product_details.products.map((product, index) => (
//                         <div key={index} className="text-sm p-2 bg-white rounded border">
//                           {product}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {/* Raw JSON Data */}
//               <div className="bg-gray-100 rounded-lg p-4">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-3">Raw Data</h3>
//                 <pre className="text-xs text-gray-700 overflow-auto max-h-40 bg-white p-3 rounded border">
//                   {JSON.stringify(selectedResult, null, 2)}
//                 </pre>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* Footer */}
//       <footer className="bg-gray-50 border-t mt-16">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//           <div className="text-center text-gray-600">
//             <p className="text-sm">
//               FoSCoS License Results Viewer - View saved license information files
//             </p>
//             <p className="text-xs mt-2">
//               Reading from local results/ folder
//             </p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import URLInput from './components/URLInput';

function App() {
  const [allResults, setAllResults] = useState([]);
  const [selectedResult, setSelectedResult] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [pageState, setPageState] = useState('normal');
  const [url, setUrl] = useState('');
  const [currentSession, setCurrentSession] = useState(null);
  const [sessionData, setSessionData] = useState(null);
  const [scrapingProgress, setScrapingProgress] = useState(0);
  const [currentStatus, setCurrentStatus] = useState('');

  // Sample result data (based on your JSON structure)
  const sampleResult = {
    "extraction_timestamp": new Date().toISOString(),
    "source_license_number": "10012022001320",
    "search_results": [
      {
        "sno": "1",
        "company_name": "PARAG MILK FOODS LIMITED",
        "premises_address": "43/1- A, AT AWASARI PHATA, POST. MANCHAR, TAL AMBEGAON, DIST PUNE ,Pune,Maharashtra-410503",
        "license_number": "10012022001320",
        "license_type": "Central License",
        "status": "Active",
        "view_products_available": true
      }
    ],
    "product_details": {
      "company_name": "PARAG MILK FOODS LIMITED",
      "license_number": "10012022001320",
      "license_type": "Central License",
      "status": "Active",
      "products": [
        "01 - Dairy products and analogues, excluding products of food category 2.0",
        "05 - Confectionery",
        "18- Indian Sweets and Indian Snacks & Savouries products",
        "13 - Foodstuffs intended for particular nutritional uses",
        "06 - Cereals and cereal products",
        "07 - Bakery products",
        "16 - Prepared Foods",
        "Whey Based Drink",
        "Non Dairy Whitener",
        "Cheese Analogue"
      ]
    },
    "summary": {
      "search_successful": true,
      "products_extracted": true,
      "total_records_found": 1
    },
    "page_url": "https://foscos.fssai.gov.in/"
  };

  // Load existing results on mount
  useEffect(() => {
    loadLocalResults();
  }, []);

  const loadLocalResults = async () => {
    // Simulate loading existing results
    const existingResults = [
      {
        filename: 'result_parag_milk.json',
        source_license: '10012022001320',
        company: 'PARAG MILK FOODS LIMITED',
        status: 'Active',
        created: '2025-09-21T13:18:05.900132',
        size: 3245,
        products_count: 67,
        data: sampleResult
      }
    ];

    setAllResults(existingResults);
  };

  const handleStartScraping = async () => {
    // if (!url.trim()) {
    //   alert('Please enter a URL');
    //   return;
    // }

    setIsLoading(true);
    setPageState('normal');
    setScrapingProgress(0);

    // Generate session ID
    const sessionId = 'session_' + Date.now();
    setCurrentSession(sessionId);

    // Simulate scraping process with different stages
    const stages = [
      { status: 'initializing', message: 'Initializing scraping process...', progress: 10 },
      { status: 'checking_cache', message: 'Checking cache for existing data...', progress: 20 },
      { status: 'preparing', message: 'Preparing browser environment...', progress: 30 },
      { status: 'starting_python', message: 'Starting Python scraper...', progress: 40 },
      { status: 'extracting_license', message: 'Extracting license information...', progress: 55 },
      { status: 'running_foscos', message: 'Running FoSCoS queries...', progress: 70 },
      { status: 'navigating', message: 'Navigating website...', progress: 80 },
      { status: 'extracting_products', message: 'Extracting product details...', progress: 90 },
      { status: 'finalizing', message: 'Finalizing results...', progress: 95 },
      { status: 'completed', message: 'Scraping completed successfully!', progress: 100 }
    ];

    for (let i = 0; i < stages.length; i++) {
      const stage = stages[i];

      setCurrentStatus(stage.status);
      setScrapingProgress(stage.progress);
      setSessionData({
        sessionId: sessionId,
        status: stage.status,
        message: stage.message,
        progress: stage.progress,
        url: url
      });

      // Wait for realistic timing
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

      if (stage.status === 'completed') {
        // Create new result
        const newResult = {
          ...sampleResult,
          extraction_timestamp: new Date().toISOString(),
          source_license_number: `1001${Date.now().toString().slice(-8)}`,
          search_results: [{
            ...sampleResult.search_results[0],
            license_number: `1001${Date.now().toString().slice(-8)}`,
            company_name: `SAMPLE COMPANY ${Math.floor(Math.random() * 1000)}`
          }]
        };

        // Add to results
        const resultCard = {
          filename: `result_${Date.now()}.json`,
          source_license: newResult.source_license_number,
          company: newResult.search_results[0].company_name,
          status: 'Active',
          created: new Date().toISOString(),
          size: JSON.stringify(newResult).length,
          products_count: newResult.product_details.products.length,
          data: newResult
        };

        setAllResults(prev => [resultCard, ...prev]);

        // Show success
        setPageState('success');
        setSuccessMessage('Scraping completed successfully!');
        setTimeout(() => setPageState('normal'), 3000);
      }
    }

    setIsLoading(false);
  };

  const handleCardClick = (result) => {
    setSelectedResult(result.data);
    setShowDetailModal(true);
  };

  const handleDownloadJSON = (result) => {
    try {
      const blob = new Blob([JSON.stringify(result.data, null, 2)], {
        type: 'application/json'
      });

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', result.filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      alert('JSON downloaded successfully!');
    } catch (error) {
      alert('Error downloading file');
      console.error('Error downloading JSON:', error);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'inactive':
      case 'suspended':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  // Loading Spinner Component
  const LoadingSpinner = () => (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200"></div>
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent absolute top-0"></div>
      </div>

      {sessionData && (
        <div className="text-center space-y-2">
          <div className="text-lg font-semibold text-gray-900">{sessionData.message}</div>
          <div className="w-64 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${scrapingProgress}%` }}
            ></div>
          </div>
          <div className="text-sm text-gray-600">{scrapingProgress}% Complete</div>
          <div className="text-xs text-gray-500">Status: {currentStatus.replace('_', ' ').toUpperCase()}</div>
        </div>
      )}
    </div>
  );

  // Success Overlay Component
  const SuccessOverlay = () => (
    <div className="fixed inset-0 bg-green-500 bg-opacity-90 flex items-center justify-center z-50">
      <div className="text-center text-white">
        <div className="text-8xl mb-4">✅</div>
        <h2 className="text-4xl font-bold mb-2">Success!</h2>
        <p className="text-xl">{successMessage}</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Success Overlay */}
      {pageState === 'success' && <SuccessOverlay />}

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center space-x-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">FS</span>
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">VALIDEX - License Scraper</h1>
              <p className="text-gray-600">Extract license information and product details automatically</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* URL Input Section */}
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Start New Scraping Task </h2>
            <h4 className='text-red-800 font-semibold mb-4'>
              <span className='font-bold'>Note:</span>
              This is a sample demo version of our project, created only for presentation purposes.
              For the real implementation, you can kindly refer to our detailed video demonstration.
              At present, this website showcases a simplified demo flow so that you can easily explore the concept.
            </h4>
            <h3 className='text-lg'>
              <a href="https://youtu.be/prqmiPqlVlY" className="text-blue-500 hover:text-blue-700" target="_blank" rel="noopener noreferrer">
                Demo video URL
              </a>
            </h3>

            <div className="flex space-x-4">

              {/* <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter FoSCoS license URL or license number..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                disabled={isLoading}
              />
              <button
                onClick={handleStartScraping}
                disabled={isLoading}
                className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isLoading
                    ? 'bg-gray-400 cursor-not-allowed text-white'
                    : 'bg-blue-600 hover:bg-blue-700 text-white'
                }`}
              >
                {isLoading ? 'Scraping...' : 'Start Scraping'}
              </button> */}
              <URLInput
                onSubmit={handleStartScraping}
                isLoading={isLoading}
                cacheAvailable={NaN}
              />
            </div>
          </div>

          {/* Loading Section */}
          {isLoading && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Scraping Progress</h2>
                {sessionData && (
                  <span className="text-sm text-gray-500">
                    Session: {sessionData.sessionId.slice(0, 12)}...
                  </span>
                )}
              </div>
              <LoadingSpinner />
            </div>
          )}

          {/* Results Section */}
          {sessionData && sessionData.status === 'completed' && !isLoading && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Latest Scraping Results</h2>
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="flex items-center mb-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  <span className="font-semibold text-green-900">Scraping Completed Successfully</span>
                </div>
                <p className="text-green-800">
                  Found license information and extracted product details. Check the results below.
                </p>
              </div>
            </div>
          )}

          {/* Results Cards Section */}
          {allResults.length > 0 && (
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Scraped Results
                  <span className="ml-2 text-sm font-normal text-green-600">
                    ({allResults.length} files available)
                  </span>
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {allResults.map((result, index) => (
                  <div
                    key={result.filename}
                    className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-gray-50"
                    onClick={() => handleCardClick(result)}
                  >
                    {/* License Number */}
                    <div className="flex items-center mb-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-600 truncate" title={result.source_license}>
                        License: {result.source_license}
                      </span>
                    </div>

                    {/* Company Name */}
                    <div className="mb-2">
                      <span className="text-sm font-medium text-gray-900">
                        {result.company}
                      </span>
                    </div>

                    {/* Status and Action Buttons */}
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                        {result.status}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadJSON(result);
                        }}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                      >
                        Download JSON
                      </button>
                    </div>

                    {/* File info */}
                    <div className="pt-2 border-t border-gray-200">
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-gray-500">
                          {new Date(result.created).toLocaleDateString()}
                        </span>
                        <span className="text-xs text-gray-500">
                          {Math.round(result.size / 1024)}KB
                        </span>
                      </div>
                    </div>

                    {/* Products count if available */}
                    {result.products_count > 0 && (
                      <div className="mt-2 pt-2 border-t border-gray-200">
                        <span className="text-xs text-green-600 font-medium">
                          {result.products_count} products found
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {allResults.length === 0 && !isLoading && (
            <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Results Yet</h3>
              <p className="text-gray-600 mb-4">
                Start by entering a FoSCoS URL or license number above to begin scraping.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Detail Modal */}
      {showDetailModal && selectedResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Scraping Result Details</h2>
                <button
                  onClick={() => setShowDetailModal(false)}
                  className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
                >
                  ×
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Summary Section */}
              {selectedResult.summary && (
                <div className="bg-blue-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-blue-900 mb-3">Summary</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {selectedResult.summary.total_records_found || 0}
                      </div>
                      <div className="text-sm text-gray-600">Records Found</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {selectedResult.product_details?.products?.length || 0}
                      </div>
                      <div className="text-sm text-gray-600">Products</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {selectedResult.summary.search_successful ? 'SUCCESS' : 'FAILED'}
                      </div>
                      <div className="text-sm text-gray-600">Status</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Company Information */}
              {selectedResult.search_results && selectedResult.search_results[0] && (
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Company Information</h3>
                  <div className="space-y-3">
                    <div>
                      <span className="font-medium text-gray-700">Company Name:</span>
                      <span className="ml-2 text-gray-900">{selectedResult.search_results[0].company_name}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">License Number:</span>
                      <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_number}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">License Type:</span>
                      <span className="ml-2 text-gray-900">{selectedResult.search_results[0].license_type}</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Status:</span>
                      <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedResult.search_results[0].status)}`}>
                        {selectedResult.search_results[0].status}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Address:</span>
                      <span className="ml-2 text-gray-900">{selectedResult.search_results[0].premises_address}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Products List */}
              {selectedResult.product_details?.products && (
                <div className="bg-green-50 rounded-lg p-4">
                  <h3 className="text-lg font-semibold text-green-900 mb-3">
                    Authorized Products ({selectedResult.product_details.products.length})
                  </h3>
                  <div className="max-h-60 overflow-y-auto">
                    <div className="grid grid-cols-1 gap-2">
                      {selectedResult.product_details.products.map((product, index) => (
                        <div key={index} className="text-sm p-2 bg-white rounded border">
                          {product}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Raw JSON Data */}
              <div className="bg-gray-100 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Raw Data</h3>
                <pre className="text-xs text-gray-700 overflow-auto max-h-40 bg-white p-3 rounded border">
                  {JSON.stringify(selectedResult, null, 2)}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-50 border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              FoSCoS License Scraper - Automated license information extraction
            </p>
            <p className="text-xs mt-2">
              Built with React for license data extraction
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;