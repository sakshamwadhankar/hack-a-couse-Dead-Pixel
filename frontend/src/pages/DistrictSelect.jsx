import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Droplets, MapPin, ArrowRight, Loader } from 'lucide-react'
import { useDistrict } from '../context/DistrictContext'

const API_URL = 'http://localhost:8000'

function DistrictSelect() {
  const navigate = useNavigate()
  const { setDistrict, clearDistrict } = useDistrict()
  const [states, setStates] = useState([])
  const [selectedState, setSelectedState] = useState('')
  const [selectedDistrict, setSelectedDistrict] = useState('')
  const [districtData, setDistrictData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [loadingVillages, setLoadingVillages] = useState(false)

  useEffect(() => {
    fetchStates()
  }, [])

  const fetchStates = async () => {
    try {
      const response = await axios.get(`${API_URL}/villages/districts/all`)
      setStates(response.data.states)
    } catch (error) {
      console.error('Error fetching states:', error)
    }
  }

  const handleStateChange = (stateName) => {
    setSelectedState(stateName)
    setSelectedDistrict('')
    setDistrictData(null)
  }

  const handleDistrictChange = (districtName) => {
    setSelectedDistrict(districtName)
    const state = states.find(s => s.name === selectedState)
    const district = state?.districts.find(d => d.name === districtName)
    setDistrictData(district)
  }

  const handleEnterDashboard = async () => {
    if (!districtData) return

    setLoading(true)

    // Save to context (which also saves to localStorage)
    const districtInfo = {
      state: selectedState,
      district: selectedDistrict,
      center_lat: districtData.lat,
      center_lng: districtData.lng,
      normal_rainfall: districtData.normal_rainfall,
      village_count: districtData.village_count,
      enteredAt: new Date().toISOString()
    }
    setDistrict(districtInfo)

    // If no villages, load from OSM
    if (districtData.village_count === 0) {
      setLoadingVillages(true)
      try {
        await axios.post(`${API_URL}/villages/districts/load-real`, {
          state: selectedState,
          district: selectedDistrict,
          center_lat: districtData.lat,
          center_lng: districtData.lng
        })
      } catch (error) {
        console.error('Error loading villages:', error)
      }
      setLoadingVillages(false)
    }

    setLoading(false)
    navigate('/dashboard')
  }

  const currentStateDistricts = states.find(s => s.name === selectedState)?.districts || []

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #0a0a0a 100%)'
    }}>
      <div className="max-w-2xl w-full">
        {/* Logo and Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Droplets size={64} style={{ color: '#ff4444' }} />
          </div>
          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '3.5rem',
            fontWeight: 700,
            color: 'white',
            marginBottom: '0.5rem'
          }}>
            AquaSynergy
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.125rem' }}>
            Powered by real-time water data across India
          </p>
        </div>

        {/* Selection Card */}
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '1.5rem',
          padding: '2rem',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)'
        }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.875rem',
            fontWeight: 700,
            color: 'white',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            Select Your District
          </h2>

          {/* State Selection */}
          <div className="mb-6">
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: 600,
              color: 'rgba(255,255,255,0.9)',
              marginBottom: '0.5rem'
            }}>
              Step 1: Select State
            </label>
            <select
              value={selectedState}
              onChange={(e) => handleStateChange(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem 1rem',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                borderRadius: '0.75rem',
                color: 'white',
                fontSize: '1.125rem',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              onFocus={(e) => e.target.style.borderColor = '#ff4444'}
              onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
            >
              <option value="" style={{ background: '#1a1a2e', color: 'white' }}>Choose a state...</option>
              {states.map(state => (
                <option key={state.name} value={state.name} style={{ background: '#1a1a2e', color: 'white' }}>
                  🇮🇳 {state.name} ({state.districts.length} districts)
                </option>
              ))}
            </select>
          </div>

          {/* District Selection */}
          {selectedState && (
            <div className="mb-6 animate-fadeIn">
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '0.5rem'
              }}>
                Step 2: Select District
              </label>
              <select
                value={selectedDistrict}
                onChange={(e) => handleDistrictChange(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  background: 'rgba(255, 255, 255, 0.1)',
                  border: '2px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '0.75rem',
                  color: 'white',
                  fontSize: '1.125rem',
                  outline: 'none',
                  transition: 'all 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = '#ff4444'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.2)'}
              >
                <option value="" style={{ background: '#1a1a2e', color: 'white' }}>Choose a district...</option>
                {currentStateDistricts.map(district => (
                  <option key={district.name} value={district.name} style={{ background: '#1a1a2e', color: 'white' }}>
                    📍 {district.name} ({district.village_count} villages)
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Quick Select Buttons */}
          {!selectedDistrict && (
            <div className="mb-6 animate-fadeIn">
              <label style={{
                display: 'block',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '0.5rem'
              }}>
                Quick Demo Districts
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['Nagpur', 'Latur', 'Osmanabad'].map(district => (
                  <button
                    key={district}
                    onClick={() => {
                      handleStateChange('Maharashtra')
                      setTimeout(() => handleDistrictChange(district), 100)
                    }}
                    style={{
                      background: 'rgba(255, 68, 68, 0.1)',
                      border: '1px solid rgba(255, 68, 68, 0.3)',
                      color: 'white',
                      padding: '0.75rem 1rem',
                      borderRadius: '0.75rem',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      transition: 'all 0.3s',
                      cursor: 'pointer'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'rgba(255, 68, 68, 0.2)'
                      e.target.style.borderColor = '#ff4444'
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'rgba(255, 68, 68, 0.1)'
                      e.target.style.borderColor = 'rgba(255, 68, 68, 0.3)'
                    }}
                  >
                    🎯 Try {district}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* District Info Card */}
          {districtData && (
            <div style={{
              marginBottom: '1.5rem',
              padding: '1.5rem',
              background: 'rgba(255, 68, 68, 0.1)',
              border: '1px solid rgba(255, 68, 68, 0.3)',
              borderRadius: '0.75rem'
            }} className="animate-fadeIn">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'white' }}>
                    {selectedDistrict}
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.7)' }}>{selectedState}</p>
                </div>
                <MapPin size={32} style={{ color: '#ff4444' }} />
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.6)' }}>Normal Rainfall</p>
                  <p style={{ fontWeight: 600, color: 'white' }}>{districtData.normal_rainfall}mm</p>
                </div>
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.6)' }}>Villages Available</p>
                  <p style={{ fontWeight: 600, color: 'white' }}>
                    {districtData.village_count > 0 ? districtData.village_count : 'Will load from OSM'}
                  </p>
                </div>
                <div>
                  <p style={{ color: 'rgba(255,255,255,0.6)' }}>Coordinates</p>
                  <p style={{ fontWeight: 600, color: 'white', fontSize: '0.75rem' }}>
                    {districtData.lat.toFixed(4)}°N, {districtData.lng.toFixed(4)}°E
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Enter Button */}
          {districtData && (
            <button
              onClick={handleEnterDashboard}
              disabled={loading || loadingVillages}
              style={{
                width: '100%',
                background: loading || loadingVillages ? 'rgba(255, 68, 68, 0.5)' : '#ff4444',
                color: 'white',
                padding: '1rem 1.5rem',
                borderRadius: '0.75rem',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '1.125rem',
                border: 'none',
                cursor: loading || loadingVillages ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
              onMouseEnter={(e) => {
                if (!loading && !loadingVillages) e.target.style.background = '#cc0000'
              }}
              onMouseLeave={(e) => {
                if (!loading && !loadingVillages) e.target.style.background = '#ff4444'
              }}
            >
              {loadingVillages ? (
                <>
                  <Loader size={24} className="animate-spin" />
                  <span>Loading villages from OpenStreetMap...</span>
                </>
              ) : loading ? (
                <>
                  <Loader size={24} className="animate-spin" />
                  <span>Loading...</span>
                </>
              ) : (
                <>
                  <span>Enter Dashboard</span>
                  <ArrowRight size={24} />
                </>
              )}
            </button>
          )}

          {/* All India Overview Link */}
          <div className="mt-6 text-center">
            <button
              onClick={() => {
                clearDistrict()
                navigate('/dashboard')
              }}
              style={{
                color: '#ff4444',
                fontWeight: 600,
                fontSize: '0.875rem',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'color 0.3s'
              }}
              onMouseEnter={(e) => e.target.style.color = '#ff6666'}
              onMouseLeave={(e) => e.target.style.color = '#ff4444'}
            >
              View All India Overview →
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.875rem' }}>
          <p>Real data from IMD, CGWB, Census India & OpenStreetMap</p>
        </div>
      </div>
    </div>
  )
}

export default DistrictSelect
