import { useState } from 'react'
import { Truck, AlertTriangle, BarChart3, ChevronDown, ChevronUp } from 'lucide-react'
import axios from 'axios'

const API_URL = 'http://localhost:8000'

function QuickActions({ tankers, stats, onRefresh, showToast }) {
  const [showStats, setShowStats] = useState(false)
  const [allocating, setAllocating] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const autoAllocate = async () => {
    setAllocating(true)
    try {
      const response = await axios.post(`${API_URL}/tankers/allocate`)
      const { assignments_created, villages_covered, tankers_dispatched } = response.data
      
      if (assignments_created > 0) {
        showToast(
          `✅ ${assignments_created} tanker(s) dispatched to: ${villages_covered.join(', ')}`,
          'success'
        )
      } else {
        showToast('ℹ️ All critical villages already have tankers assigned', 'success')
      }
      onRefresh()
    } catch (error) {
      console.error('Error allocating tankers:', error)
      showToast('Failed to allocate tankers', 'error')
    } finally {
      setAllocating(false)
    }
  }

  const generateAlerts = async () => {
    try {
      const response = await axios.post(`${API_URL}/alerts/generate`)
      showToast(`${response.data.alerts_created} new alert(s) generated`, 'success')
      onRefresh()
    } catch (error) {
      console.error('Error generating alerts:', error)
      showToast('Failed to generate alerts', 'error')
    }
  }

  const refreshLiveData = async () => {
    setRefreshing(true)
    try {
      await axios.post(`${API_URL}/villages/refresh-all`)
      showToast('✅ Live data updated from Open-Meteo API', 'success')
      onRefresh()
    } catch (error) {
      console.error('Error refreshing data:', error)
      showToast('Failed to refresh live data', 'error')
    } finally {
      setRefreshing(false)
    }
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case 'available': 
        return { bg: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', border: 'rgba(34, 197, 94, 0.3)' }
      case 'dispatched': 
        return { bg: 'rgba(249, 115, 22, 0.2)', color: '#f97316', border: 'rgba(249, 115, 22, 0.3)' }
      case 'returning': 
        return { bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' }
      default: 
        return { bg: 'rgba(255, 255, 255, 0.1)', color: 'rgba(255,255,255,0.7)', border: 'rgba(255, 255, 255, 0.2)' }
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
      <h3 style={{
        fontSize: '1.25rem',
        fontWeight: 600,
        marginBottom: '1rem',
        color: 'white',
        fontFamily: 'var(--font-heading)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em'
      }}>
        Quick Actions
      </h3>
      
      <div className="space-y-3 mb-6">
        <button
          onClick={refreshLiveData}
          disabled={refreshing}
          style={{
            width: '100%',
            background: refreshing ? 'rgba(34, 197, 94, 0.5)' : 'rgba(34, 197, 94, 0.2)',
            border: '1px solid rgba(34, 197, 94, 0.5)',
            color: 'white',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: refreshing ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => !refreshing && (e.target.style.background = 'rgba(34, 197, 94, 0.3)')}
          onMouseLeave={(e) => !refreshing && (e.target.style.background = 'rgba(34, 197, 94, 0.2)')}
        >
          {refreshing ? (
            <>
              <div className="animate-spin mr-2 h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
              Refreshing...
            </>
          ) : (
            <>🔄 Refresh Live Data</>
          )}
        </button>

        <button
          onClick={autoAllocate}
          disabled={allocating}
          style={{
            width: '100%',
            background: allocating ? 'rgba(255, 68, 68, 0.5)' : '#ff4444',
            border: 'none',
            color: 'white',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: allocating ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => !allocating && (e.target.style.background = '#cc0000')}
          onMouseLeave={(e) => !allocating && (e.target.style.background = '#ff4444')}
        >
          <Truck className="mr-2" size={20} />
          {allocating ? 'Allocating...' : '🚛 Auto-Allocate Tankers'}
        </button>

        <button
          onClick={generateAlerts}
          style={{
            width: '100%',
            background: 'rgba(249, 115, 22, 0.2)',
            border: '1px solid rgba(249, 115, 22, 0.5)',
            color: 'white',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.background = 'rgba(249, 115, 22, 0.3)'}
          onMouseLeave={(e) => e.target.style.background = 'rgba(249, 115, 22, 0.2)'}
        >
          <AlertTriangle className="mr-2" size={20} />
          ⚠️ Generate Alerts
        </button>

        <button
          onClick={() => setShowStats(!showStats)}
          style={{
            width: '100%',
            background: 'rgba(168, 85, 247, 0.2)',
            border: '1px solid rgba(168, 85, 247, 0.5)',
            color: 'white',
            padding: '0.75rem 1rem',
            borderRadius: '0.75rem',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.background = 'rgba(168, 85, 247, 0.3)'}
          onMouseLeave={(e) => e.target.style.background = 'rgba(168, 85, 247, 0.2)'}
        >
          <BarChart3 className="mr-2" size={20} />
          📊 Village Stats
          {showStats ? <ChevronUp className="ml-2" size={16} /> : <ChevronDown className="ml-2" size={16} />}
        </button>
      </div>

      {showStats && stats && (
        <div style={{
          background: 'rgba(168, 85, 247, 0.1)',
          border: '1px solid rgba(168, 85, 247, 0.3)',
          borderRadius: '0.75rem',
          padding: '1rem',
          marginBottom: '1.5rem'
        }}>
          <h4 style={{ fontWeight: 600, color: '#a855f7', marginBottom: '0.75rem' }}>
            System Statistics
          </h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>Total Villages:</span>
              <span style={{ fontWeight: 600, color: 'white' }}>{stats.total_villages}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>Critical:</span>
              <span style={{ fontWeight: 600, color: '#ff4444' }}>{stats.critical_count}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>High Risk:</span>
              <span style={{ fontWeight: 600, color: '#f97316' }}>{stats.high_count}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>Moderate:</span>
              <span style={{ fontWeight: 600, color: '#eab308' }}>{stats.moderate_count}</span>
            </div>
            <div className="flex justify-between">
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>Safe:</span>
              <span style={{ fontWeight: 600, color: '#22c55e' }}>{stats.safe_count}</span>
            </div>
            <div className="flex justify-between pt-2" style={{ borderTop: '1px solid rgba(168, 85, 247, 0.3)' }}>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>Average WSI:</span>
              <span style={{ fontWeight: 600, color: 'white' }}>{stats.avg_wsi}</span>
            </div>
            {stats.most_stressed_village && (
              <div className="pt-2" style={{ borderTop: '1px solid rgba(168, 85, 247, 0.3)' }}>
                <span style={{ color: 'rgba(255,255,255,0.7)' }}>Most Stressed:</span>
                <div style={{ fontWeight: 600, color: '#ff4444' }}>
                  {stats.most_stressed_village.name} ({stats.most_stressed_village.wsi})
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      <div>
        <h4 style={{ fontWeight: 600, color: 'white', marginBottom: '0.75rem' }}>
          Live Tanker Status
        </h4>
        <div className="space-y-2 max-h-[300px] overflow-y-auto">
          {tankers.map(tanker => {
            const statusStyle = getStatusStyle(tanker.status)
            return (
              <div
                key={tanker.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.5rem',
                  background: 'rgba(255, 255, 255, 0.05)',
                  borderRadius: '0.5rem',
                  border: '1px solid rgba(255, 255, 255, 0.1)'
                }}
              >
                <div className="flex-1">
                  <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'white' }}>
                    {tanker.vehicle_number}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.6)' }}>
                    {tanker.driver_name}
                  </p>
                </div>
                <span style={{
                  padding: '0.25rem 0.5rem',
                  borderRadius: '9999px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  background: statusStyle.bg,
                  color: statusStyle.color,
                  border: `1px solid ${statusStyle.border}`
                }}>
                  {tanker.status.toUpperCase()}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default QuickActions
