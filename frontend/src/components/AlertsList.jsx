import { useEffect } from 'react'
import { AlertTriangle, X, CheckCircle } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function AlertsList({ alerts, onRefresh, showToast }) {
  useEffect(() => {
    if (alerts.length === 0) {
      generateAlerts()
    }
  }, [])

  const generateAlerts = async () => {
    try {
      await axios.post(`${API_URL}/alerts/generate`)
      onRefresh()
    } catch (error) {
      console.error('Error generating alerts:', error)
    }
  }

  const resolveAlert = async (alertId) => {
    try {
      await axios.put(`${API_URL}/alerts/${alertId}/resolve`)
      showToast('Alert resolved successfully', 'success')
      onRefresh()
    } catch (error) {
      console.error('Error resolving alert:', error)
      showToast('Failed to resolve alert', 'error')
    }
  }

  const getSeverityStyle = (severity) => {
    switch (severity) {
      case 'high': 
        return { 
          border: '#ff4444', 
          bg: 'rgba(255, 68, 68, 0.1)',
          badge: { bg: 'rgba(255, 68, 68, 0.2)', color: '#ff4444', border: 'rgba(255, 68, 68, 0.3)' }
        }
      case 'medium': 
        return { 
          border: '#f97316', 
          bg: 'rgba(249, 115, 22, 0.1)',
          badge: { bg: 'rgba(249, 115, 22, 0.2)', color: '#f97316', border: 'rgba(249, 115, 22, 0.3)' }
        }
      case 'low': 
        return { 
          border: '#eab308', 
          bg: 'rgba(234, 179, 8, 0.1)',
          badge: { bg: 'rgba(234, 179, 8, 0.2)', color: '#eab308', border: 'rgba(234, 179, 8, 0.3)' }
        }
      default: 
        return { 
          border: 'rgba(255, 255, 255, 0.2)', 
          bg: 'rgba(255, 255, 255, 0.05)',
          badge: { bg: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255,255,255,0.7)', border: 'rgba(255, 255, 255, 0.2)' }
        }
    }
  }

  return (
    <div style={{
      background: 'rgba(0, 0, 0, 0.7)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(255, 255, 255, 0.2)',
      borderRadius: '1.5rem',
      padding: '1.5rem',
      boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
    }}>
      <div className="flex items-center justify-between mb-4">
        <h3 style={{
          fontSize: '1.25rem',
          fontWeight: 600,
          display: 'flex',
          alignItems: 'center',
          color: 'white',
          fontFamily: 'var(--font-heading)',
          textTransform: 'uppercase',
          letterSpacing: '0.05em'
        }}>
          <AlertTriangle className="mr-2" size={24} style={{ color: '#ff4444', filter: 'drop-shadow(0 0 10px rgba(255,68,68,0.5))' }} />
          Active Alerts
        </h3>
        <span style={{
          background: 'rgba(255, 68, 68, 0.2)',
          color: '#ff4444',
          padding: '0.25rem 0.75rem',
          borderRadius: '9999px',
          fontSize: '0.875rem',
          fontWeight: 600,
          border: '1px solid rgba(255, 68, 68, 0.3)',
          fontFamily: 'var(--font-body)'
        }}>
          {alerts.length}
        </span>
      </div>
      
      <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2">
        {alerts.length === 0 ? (
          <div className="text-center py-8">
            <CheckCircle size={48} className="mx-auto mb-2" style={{ color: '#22c55e' }} />
            <p style={{ color: 'rgba(255,255,255,0.7)' }}>No active alerts</p>
            <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)' }}>
              All villages are being monitored
            </p>
          </div>
        ) : (
          alerts.map(alert => {
            const style = getSeverityStyle(alert.severity)
            return (
              <div
                key={alert.id}
                style={{
                  borderLeft: `4px solid ${style.border}`,
                  padding: '0.75rem',
                  borderRadius: '0 0.5rem 0.5rem 0',
                  background: style.bg
                }}
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-1">
                      <span style={{
                        padding: '0.25rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        background: style.badge.bg,
                        color: style.badge.color,
                        border: `1px solid ${style.badge.border}`
                      }}>
                        {alert.severity.toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                        {new Date(alert.created_at).toLocaleTimeString()}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.875rem', color: 'white', fontWeight: 500, marginBottom: '0.25rem' }}>
                      {alert.alert_type.replace('_', ' ').toUpperCase()}
                    </p>
                    <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)' }}>
                      {alert.message}
                    </p>
                  </div>
                  <button
                    onClick={() => resolveAlert(alert.id)}
                    style={{
                      marginLeft: '0.5rem',
                      color: 'rgba(255,255,255,0.5)',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'color 0.3s'
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#22c55e'}
                    onMouseLeave={(e) => e.target.style.color = 'rgba(255,255,255,0.5)'}
                    title="Resolve alert"
                  >
                    <CheckCircle size={20} />
                  </button>
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}

export default AlertsList
