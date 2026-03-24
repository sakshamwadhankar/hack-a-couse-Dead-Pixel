import { useState, useEffect } from 'react'
import axios from 'axios'
import VillageMap from '../components/VillageMap'
import StatsCard from '../components/StatsCard'
import AlertsList from '../components/AlertsList'
import QuickActions from '../components/QuickActions'
import Toast from '../components/Toast'
import { useDistrict } from '../context/DistrictContext'
import { AlertTriangle, Droplets, Truck, MapPin, TrendingUp } from 'lucide-react'

const API_URL = 'http://localhost:8000'

function Dashboard() {
  const { district, state, center_lat, center_lng, districtInfo } = useDistrict()
  const [stats, setStats] = useState(null)
  const [villages, setVillages] = useState([])
  const [tankers, setTankers] = useState([])
  const [alerts, setAlerts] = useState([])
  const [assignments, setAssignments] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchData()
  }, [district])

  useEffect(() => {
    const dataInterval = setInterval(() => fetchData(), 30000)
    const timeInterval = setInterval(() => setCurrentTime(new Date()), 1000)
    
    return () => {
      clearInterval(dataInterval)
      clearInterval(timeInterval)
    }
  }, [district])

  const fetchData = async () => {
    try {
      const params = district ? `?district=${district}` : ''
      const [villagesRes, tankersRes, alertsRes, assignmentsRes] = await Promise.all([
        axios.get(`${API_URL}/villages/${params}`),
        axios.get(`${API_URL}/tankers/${params}`),
        axios.get(`${API_URL}/alerts/`),
        axios.get(`${API_URL}/tankers/assignments/active`)
      ])
      
      const districtVillages = villagesRes.data
      
      const critical_count = districtVillages.filter(v => v.stress_level === 'critical').length
      const high_count = districtVillages.filter(v => v.stress_level === 'high').length
      const moderate_count = districtVillages.filter(v => v.stress_level === 'moderate').length
      const safe_count = districtVillages.filter(v => v.stress_level === 'safe').length
      const avg_wsi = districtVillages.length > 0 
        ? districtVillages.reduce((sum, v) => sum + v.water_stress_index, 0) / districtVillages.length
        : 0
      
      setStats({
        total_villages: districtVillages.length,
        critical_count,
        high_count,
        moderate_count,
        safe_count,
        avg_wsi
      })
      
      setVillages(districtVillages)
      setTankers(tankersRes.data)
      setAlerts(alertsRes.data)
      setAssignments(assignmentsRes.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching data:', error)
      showToast('Error loading data', 'error')
      setLoading(false)
    }
  }

  const showToast = (message, type = 'success') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const formatDateTime = (date) => {
    return date.toLocaleString('en-IN', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const tankersActive = tankers.filter(t => t.status === 'dispatched').length

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen" style={{ background: '#0a0a0a' }}>
        <div className="text-center">
          <Droplets size={48} className="mx-auto animate-pulse mb-4" style={{ color: '#ff4444' }} />
          <div className="text-xl font-semibold" style={{ color: 'white' }}>Loading Dashboard...</div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pb-24" style={{ 
      background: 'transparent',
      position: 'relative',
      zIndex: 1,
      padding: 'var(--border-width)'
    }}>
      <nav style={{
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,68,68,0.3)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        borderRadius: '1.5rem',
        margin: '1rem',
        overflow: 'hidden'
      }}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Droplets size={32} style={{ color: '#ff4444', filter: 'drop-shadow(0 0 10px rgba(255,68,68,0.5))' }} />
              <h1 style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                fontFamily: 'var(--font-heading)',
                color: 'white',
                textShadow: '0 0 20px rgba(255,68,68,0.3)'
              }}>
                <span style={{ color: '#ff4444' }}>💧</span> AQUASYNERGY {district && `| 📍 ${district}`}
              </h1>
            </div>

            <div className="text-right">
              <div className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)' }}>Live System Time</div>
              <div className="text-lg font-mono" style={{ color: 'white' }}>{formatDateTime(currentTime)}</div>
            </div>
          </div>
        </div>
        {district && state && (
          <div style={{
            background: 'rgba(255,68,68,0.1)',
            borderTop: '1px solid rgba(255,68,68,0.3)',
            padding: '0.5rem 1.5rem'
          }}>
            <p className="text-sm text-center" style={{ color: 'rgba(255,255,255,0.8)', fontFamily: 'var(--font-body)' }}>
              🌍 {district} District, {state} | {districtInfo?.normal_rainfall}mm Normal Rainfall
            </p>
          </div>
        )}
      </nav>

      <div className="container mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <StatsCard
            title="Total Villages"
            value={stats?.total_villages || 0}
            icon={<MapPin size={24} />}
            color="blue"
          />
          <StatsCard
            title="Critical Villages"
            value={stats?.critical_count || 0}
            icon={<AlertTriangle size={24} />}
            color="red"
            pulse={stats?.critical_count > 0}
          />
          <StatsCard
            title="Tankers Active"
            value={tankersActive}
            icon={<Truck size={24} />}
            color="orange"
          />
          <StatsCard
            title="Avg WSI Score"
            value={stats?.avg_wsi?.toFixed(1) || '0.0'}
            icon={<TrendingUp size={24} />}
            color="purple"
          />
        </div>

        <div className="text-center mb-6">
          <p className="text-sm" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--font-body)' }}>
            Last Updated: {formatDateTime(currentTime)} • Auto-refresh every 30 seconds
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div style={{
              background: 'rgba(0, 0, 0, 0.7)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '1.5rem',
              padding: '1.5rem',
              boxShadow: '0 10px 40px rgba(0,0,0,0.5)',
              transition: 'all 0.3s ease'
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
                {district ? `${district} District` : 'All India'} - Village Water Stress Map
              </h3>
              <div style={{
                height: '600px',
                borderRadius: '0.75rem',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}>
                <VillageMap 
                  villages={villages} 
                  tankers={tankers}
                  assignments={assignments}
                  center={center_lat && center_lng ? [center_lat, center_lng] : null}
                  zoom={district ? 10 : 5}
                  onRefresh={fetchData}
                  showToast={showToast}
                />
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1 space-y-6">
            <AlertsList 
              alerts={alerts} 
              onRefresh={fetchData}
              showToast={showToast}
            />
            <QuickActions 
              tankers={tankers}
              stats={stats}
              onRefresh={fetchData}
              showToast={showToast}
            />
          </div>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  )
}

export default Dashboard
