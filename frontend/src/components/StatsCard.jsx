function StatsCard({ title, value, icon, color, pulse }) {
  const colorStyles = {
    blue: { bg: 'rgba(59, 130, 246, 0.2)', color: '#60a5fa', border: 'rgba(59, 130, 246, 0.3)' },
    red: { bg: 'rgba(255, 68, 68, 0.2)', color: '#ff4444', border: 'rgba(255, 68, 68, 0.3)' },
    green: { bg: 'rgba(34, 197, 94, 0.2)', color: '#22c55e', border: 'rgba(34, 197, 94, 0.3)' },
    yellow: { bg: 'rgba(234, 179, 8, 0.2)', color: '#eab308', border: 'rgba(234, 179, 8, 0.3)' },
    orange: { bg: 'rgba(249, 115, 22, 0.2)', color: '#f97316', border: 'rgba(249, 115, 22, 0.3)' },
    purple: { bg: 'rgba(168, 85, 247, 0.2)', color: '#a855f7', border: 'rgba(168, 85, 247, 0.3)' },
  }

  const style = colorStyles[color] || colorStyles.blue

  return (
    <div 
      className="rounded-lg p-6 transition-all duration-300"
      style={{
        background: 'rgba(0, 0, 0, 0.7)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        borderRadius: '1rem'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 68, 68, 0.5)'
        e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)'
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 68, 68, 0.3)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)'
        e.currentTarget.style.transform = 'translateY(0) scale(1)'
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.5)'
      }}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm mb-2 font-medium" style={{ 
            color: 'rgba(255,255,255,0.7)',
            fontFamily: 'var(--font-body)',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '0.75rem'
          }}>
            {title}
          </p>
          <div className="flex items-center space-x-2">
            <p className="text-4xl font-bold" style={{ 
              color: 'white',
              fontFamily: 'var(--font-heading)',
              textShadow: pulse ? '0 0 20px rgba(255,68,68,0.5)' : 'none'
            }}>
              {value}
            </p>
            {pulse && (
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
              </span>
            )}
          </div>
        </div>
        <div 
          className="p-4 rounded-full transition-all duration-300"
          style={{
            background: style.bg,
            color: style.color,
            filter: 'drop-shadow(0 0 10px ' + style.color + '40)'
          }}
        >
          {icon}
        </div>
      </div>
    </div>
  )
}

export default StatsCard
