


import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast, Toaster } from 'react-hot-toast';
import URLInput from './components/URLInput';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import SessionManager from './components/SessionManager';

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

function App() {
  const [currentSession, setCurrentSession] = useState(null);
  const [sessionData, setSessionData] = useState(null);
  const [activeSessions, setActiveSessions] = useState([]);
  const [allResults, setAllResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedResult, setSelectedResult] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [cacheStats, setCacheStats] = useState({ available: false });
  const [showCachePanel, setShowCachePanel] = useState(false);

  // Poll for session updates
  useEffect(() => {
    if (!currentSession) return;

    const pollInterval = setInterval(async () => {
      try {
        const response = await axios.get(`${API_BASE}/status/${currentSession}`);
        setSessionData(response.data);

        // Stop polling if completed or error
        if (['completed', 'error', 'completed_no_result'].includes(response.data.status)) {
          clearInterval(pollInterval);
          setIsLoading(false);

          if (response.data.status === 'completed') {
            toast.success('Scraping completed successfully!');
          }

          // Refresh results when completed
          loadAllResults();
          // Refresh cache stats
          loadCacheStats();
        }
      } catch (error) {
        console.error('Error polling session status:', error);

        // Handle different error types
        if (error.response?.status === 404) {
          toast.error('Session expired or terminated. Please start a new scraping task.');
          setCurrentSession(null);
          setSessionData(null);
        } else if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
          toast.error('Server connection lost. Please check if the server is running.');
        } else {
          toast.error('Connection error. Please refresh the page.');
        }

        clearInterval(pollInterval);
        setIsLoading(false);
        loadActiveSessions();
      }
    }, 2000);

    return () => clearInterval(pollInterval);
  }, [currentSession]);

  // Load active sessions, results and cache stats on component mount
  useEffect(() => {
    // checkServerHealth();
    // loadActiveSessions();
    // loadAllResults();
    // loadCacheStats();
    const initializeApp = async () => {
      try {
        await checkServerHealth();
        await loadActiveSessions();
        await loadAllResults();
        await loadCacheStats();
      } catch (error) {
        console.error('App initialization error:', error);
      }
    };

    initializeApp();
  }, []);

  const checkServerHealth = async () => {
    try {
      await axios.get(`${API_BASE}/health`, { timeout: 5000 });
    } catch (error) {
      toast.error('Server is not responding. Please start the server and refresh the page.');
      console.error('Server health check failed:', error);
    }
  };

  const loadCacheStats = async () => {
    try {
      const response = await axios.get(`${API_BASE}/cache/stats`);
      setCacheStats(response.data);
    } catch (error) {
      console.error('Error loading cache stats:', error);
      setCacheStats({ available: false, error: error.message });
    }
  };

  const clearAllCache = async () => {
    if (!window.confirm('Are you sure you want to clear all cached data?')) {
      return;
    }

    try {
      await axios.delete(`${API_BASE}/cache`);
      toast.success('All cache cleared successfully');
      loadCacheStats();
    } catch (error) {
      console.error('Error clearing cache:', error);
      if (error.response?.status === 503) {
        toast.error('Cache service not available');
      } else {
        toast.error('Failed to clear cache');
      }
    }
  };

  const clearUrlCache = async (url) => {
    try {
      await axios.delete(`${API_BASE}/cache/${encodeURIComponent(url)}`);
      toast.success('Cache cleared for URL');
      loadCacheStats();
    } catch (error) {
      console.error('Error clearing URL cache:', error);
      toast.error('Failed to clear URL cache');
    }
  };

  const loadActiveSessions = async () => {
    try {
      const response = await axios.get(`${API_BASE}/sessions`);
      const sessions = response.data.sessions || [];
      setActiveSessions(sessions);

      // Clean up if current session no longer exists
      if (currentSession && !sessions.find(s => s.sessionId === currentSession)) {
        setCurrentSession(null);
        setSessionData(null);
        setIsLoading(false);
        // toast.info('Previous session was cleaned up by the server.');
      }

      loadAllResults();
    } catch (error) {
      console.error('Error loading sessions:', error);
      if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        toast.error('Cannot connect to server. Please check if the server is running.');
      }
    }
  };

  const loadAllResults = async () => {
    try {
      const response = await axios.get(`${API_BASE}/results`);
      setAllResults(response.data.files || []);
    } catch (error) {
      console.error('Error loading results:', error);
      if (error.response?.status === 404) {
        setAllResults([]);
      } else if (error.code === 'NETWORK_ERROR' || error.message.includes('Network Error')) {
        toast.error('Cannot load results. Server connection failed.');
      }
    }
  };

  const handleStartScraping = async (url, skipCache = false) => {
    try {
      setIsLoading(true);
      setCurrentSession(null);
      setSessionData(null);

      const response = await axios.post(`${API_BASE}/scrape`, { url, skipCache });

      if (response.data.sessionId) {
        setCurrentSession(response.data.sessionId);
        if (skipCache) {
          toast.success('Fresh scraping started (cache bypassed)!');
        } else {
          toast.success('Scraping started successfully!');
        }
        loadActiveSessions();
      } else {
        throw new Error('No session ID received');
      }
    } catch (error) {
      setIsLoading(false);
      const errorMessage = error.response?.data?.error || 'Failed to start scraping';
      toast.error(errorMessage);
      console.error('Error starting scraping:', error);
    }
  };

  const handleSelectSession = async (sessionId) => {
    try {
      const response = await axios.get(`${API_BASE}/status/${sessionId}`);
      setCurrentSession(sessionId);
      setSessionData(response.data);

      if (['initializing', 'checking_cache', 'running', 'extracting_license', 'running_foscos', 'searching', 'extracting_products'].includes(response.data.status)) {
        setIsLoading(true);
      } else {
        setIsLoading(false);
      }
    } catch (error) {
      if (error.response?.status === 404) {
        toast.error('Session not found. It may have been terminated or expired.');
        loadActiveSessions();
      } else {
        toast.error('Failed to load session data');
      }
      console.error('Error loading session:', error);
    }
  };

  const handleDeleteSession = async (sessionId) => {
    try {
      await axios.delete(`${API_BASE}/sessions/${sessionId}`);
      toast.success('Session deleted successfully');

      if (currentSession === sessionId) {
        setCurrentSession(null);
        setSessionData(null);
        setIsLoading(false);
      }

      loadActiveSessions();
    } catch (error) {
      if (error.response?.status === 404) {
        toast.info('Session was already removed');
        loadActiveSessions();
      } else {
        toast.error('Failed to delete session');
      }
      console.error('Error deleting session:', error);
    }
  };

  const handleCardClick = async (filename) => {
    try {
      const response = await axios.get(`${API_BASE}/results/${filename}`);
      setSelectedResult(response.data);
      setShowDetailModal(true);
    } catch (error) {
      if (error.response?.status === 404) {
        toast.error('Result file not found. It may have been deleted.');
        loadAllResults();
      } else {
        toast.error('Failed to load result details');
      }
      console.error('Error loading result details:', error);
    }
  };

  const handleDownloadJSON = async (filename) => {
    try {
      const response = await axios.get(`${API_BASE}/results/${filename}`, {
        responseType: 'blob'
      });

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${filename}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);

      toast.success('JSON downloaded successfully!');
    } catch (error) {
      if (error.response?.status === 404) {
        toast.error('File not found. It may have been deleted.');
        loadAllResults();
      } else {
        toast.error('Failed to download JSON');
      }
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


  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      <Toaster position="top-right" />

      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-lg">FS</span>
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">FoSCoS License Scraper</h1>
                <p className="text-gray-600">Extract license information and product details automatically with Redis caching</p>
              </div>
            </div>

        
          </div>

          {/* Cache Panel */}
          {showCachePanel && (
            <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-semibold text-blue-900">Cache Management</h3>
                <button
                  onClick={() => setShowCachePanel(false)}
                  className="text-blue-700 hover:text-blue-800"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-white rounded-md p-3 text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {cacheStats.available ? cacheStats.keyCount : 'N/A'}
                  </div>
                  <div className="text-sm text-gray-600">Cached URLs</div>
                </div>
                <div className="bg-white rounded-md p-3 text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {cacheStats.available ? cacheStats.memoryUsage : 'N/A'}
                  </div>
                  <div className="text-sm text-gray-600">Memory Used</div>
                </div>
                <div className="bg-white rounded-md p-3 text-center">
                  <div className={`text-2xl font-bold ${cacheStats.available ? 'text-green-600' : 'text-red-600'}`}>
                    {cacheStats.available ? '🟢' : '🔴'}
                  </div>
                  <div className="text-sm text-gray-600">Status</div>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Session Manager */}
          <div className="lg:col-span-1">
            <SessionManager
              sessions={activeSessions}
              currentSession={currentSession}
              onSelectSession={handleSelectSession}
              onDeleteSession={handleDeleteSession}
              onRefresh={loadActiveSessions}
            />
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-8">
            {/* URL Input Section */}
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Start New Scraping Task</h2>
              <URLInput
                onSubmit={handleStartScraping}
                isLoading={isLoading}
                cacheAvailable={cacheStats.available}
              />
            </div>

            {/* Results Cards Section */}
            {allResults.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Scraped Results</h2>
                  <button
                    onClick={loadAllResults}
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium"
                  >
                    Refresh
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allResults.map((result, index) => (
                    <div
                      key={result.filename}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer bg-gray-50"
                      onClick={() => handleCardClick(result.filename)}
                    >
                      {/* URL with green dot */}
                      <div className="flex items-center mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
                        <span className="text-sm text-gray-600 truncate" title={result.source_url || 'No URL available'}>
                          {result.source_url || ''}
                        </span>
                      </div>

                      {/* FSSAI License */}
                      <div className="mb-2">
                        <span className="text-sm font-medium text-gray-900">
                          FSSAI License: {result.source_license || 'N/A'}
                        </span>
                      </div>

                      {/* Status and Action Buttons */}
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(result.status)}`}>
                          Status: {result.status || 'completed'}
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDownloadJSON(result.filename);
                          }}
                          className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-xs font-medium transition-colors"
                        >
                          Download JSON
                        </button>
                      </div>

                      {/* Cache Control */}
                      {result.source_url && cacheStats.available && (
                        <div className="pt-2 border-t border-gray-200">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              clearUrlCache(result.source_url);
                            }}
                            className="text-xs text-red-600 hover:text-red-700 font-medium"
                          >
                            Clear Cache
                          </button>
                        </div>
                      )}

                      {/* Company name if available */}
                      {result.company && (
                        <div className="mt-2 pt-2 border-t border-gray-200">
                          <span className="text-xs text-gray-500">
                            Company: {result.company}
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Status Section */}
            {(isLoading || sessionData) && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Scraping Progress
                    {sessionData && (
                      <span className="ml-2 text-sm font-normal text-gray-500">
                        Session: {sessionData.sessionId.slice(0, 8)}...
                      </span>
                    )}
                  </h2>

                  {/* Cache indicator */}
                  {sessionData?.fromCache && (
                    <div className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      📦 From Cache
                    </div>
                  )}
                </div>

                {isLoading && <LoadingSpinner sessionData={sessionData} />}
              </div>
            )}

            {/* Results Section */}
            {sessionData && sessionData.result && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">Scraping Results</h2>
                  {sessionData.fromCache && (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800">
                      📦 Loaded from Cache
                    </span>
                  )}
                </div>
                <ResultsDisplay data={sessionData.result} sessionData={sessionData} />
              </div>
            )}

            {/* Logs Section */}
            {sessionData && sessionData.logs && sessionData.logs.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Process Logs</h2>
                <div className="bg-gray-50 rounded-lg p-4 max-h-60 overflow-y-auto">
                  <div className="space-y-1">
                    {sessionData.logs.map((log, index) => (
                      <div key={index} className="text-sm font-mono">
                        <span className="text-gray-500">
                          {new Date(log.timestamp).toLocaleTimeString()}
                        </span>
                        <span className="ml-2 text-gray-800">{log.message}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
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
              {/* Cache Information */}
              {selectedResult.fromCache && (
                <div className="bg-yellow-50 rounded-lg p-4 border border-yellow-200">
                  <div className="flex items-center">
                    <span className="text-lg">📦</span>
                    <div className="ml-3">
                      <h3 className="text-lg font-semibold text-yellow-900">Cached Result</h3>
                      <p className="text-sm text-yellow-800">This result was loaded from cache to provide faster response times.</p>
                    </div>
                  </div>
                </div>
              )}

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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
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
              FoSCoS License Scraper - Automated license information extraction with Redis caching
            </p>
            <p className="text-xs mt-2">
              Built with React, Node.js, Python, and Redis
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;


