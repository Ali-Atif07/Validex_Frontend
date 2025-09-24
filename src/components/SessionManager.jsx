import React from 'react';
import { 
  RefreshCw, 
  Trash2, 
  Clock, 
  CheckCircle, 
  XCircle, 
  AlertTriangle,
  Loader2,
  Monitor
} from 'lucide-react';

const SessionManager = ({ 
  sessions, 
  currentSession, 
  onSelectSession, 
  onDeleteSession, 
  onRefresh 
}) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'completed_no_result':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'initializing':
      case 'running':
      case 'extracting_license':
      case 'running_foscos':
      case 'searching':
      case 'extracting_products':
        return <Loader2 className="h-4 w-4 text-blue-500 animate-spin" />;
      default:
        return <Clock className="h-4 w-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'border-green-200 bg-green-50';
      case 'error':
        return 'border-red-200 bg-red-50';
      case 'completed_no_result':
        return 'border-yellow-200 bg-yellow-50';
      case 'initializing':
      case 'running':
      case 'extracting_license':
      case 'running_foscos':
      case 'searching':
      case 'extracting_products':
        return 'border-blue-200 bg-blue-50';
      default:
        return 'border-gray-200 bg-gray-50';
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      initializing: 'Initializing',
      running: 'Running',
      extracting_license: 'Extracting License',
      running_foscos: 'Accessing FoSCoS',
      searching: 'Searching',
      extracting_products: 'Extracting Products',
      completed: 'Completed',
      error: 'Error',
      completed_no_result: 'Completed (No Result)'
    };
    return statusMap[status] || status;
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const startTime = new Date(dateString);
    const diffInMinutes = Math.floor((now - startTime) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes === 1) return '1 minute ago';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours === 1) return '1 hour ago';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    return startTime.toLocaleDateString();
  };

  const truncateUrl = (url, maxLength = 30) => {
    if (!url) return 'Unknown URL';
    if (url.length <= maxLength) return url;
    return url.substring(0, maxLength) + '...';
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 h-fit">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900">Active Sessions</h2>
        <button
          onClick={onRefresh}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          title="Refresh sessions"
        >
          <RefreshCw className="h-4 w-4 text-gray-600" />
        </button>
      </div>

      <div className="space-y-3">
        {sessions.length === 0 ? (
          <div className="text-center py-8">
            <Monitor className="h-8 w-8 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-500">No active sessions</p>
            <p className="text-xs text-gray-400 mt-1">Start a new scraping task to see sessions here</p>
          </div>
        ) : (
          sessions.map((session) => (
            <div
              key={session.sessionId}
              className={`border rounded-lg p-3 cursor-pointer transition-all hover:shadow-md ${
                currentSession === session.sessionId 
                  ? 'ring-2 ring-blue-500 border-blue-300' 
                  : getStatusColor(session.status)
              }`}
              onClick={() => onSelectSession(session.sessionId)}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(session.status)}
                  <span className="text-sm font-medium text-gray-900">
                    {getStatusText(session.status)}
                  </span>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteSession(session.sessionId);
                  }}
                  className="p-1 hover:bg-red-100 rounded text-red-600 transition-colors"
                  title="Delete session"
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-gray-600">
                  <span className="font-medium">URL:</span>
                  <div className="break-all">{truncateUrl(session.url)}</div>
                </div>
                
                <div className="text-xs text-gray-500">
                  <span className="font-medium">ID:</span> {session.sessionId.slice(0, 8)}...
                </div>
                
                <div className="text-xs text-gray-500">
                  <span className="font-medium">Started:</span> {formatTimeAgo(session.startTime)}
                </div>

                {/* Progress bar for running sessions */}
                {['initializing', 'running', 'extracting_license', 'running_foscos', 'searching', 'extracting_products'].includes(session.status) && (
                  <div className="mt-2">
                    <div className="w-full bg-gray-200 rounded-full h-1.5">
                      <div 
                        className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
                        style={{ width: `${Math.max(session.progress || 0, 5)}%` }}
                      ></div>
                    </div>
                  </div>
                )}
              </div>

              {currentSession === session.sessionId && (
                <div className="mt-2 text-xs text-blue-600 font-medium">
                   Currently viewing
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {sessions.length > 0 && (
        <div className="mt-4 pt-4 border-t">
          <div className="text-xs text-gray-500 space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Completed</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Running</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span>Error</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SessionManager;