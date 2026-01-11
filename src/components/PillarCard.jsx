import { useNavigate } from 'react-router-dom'
import { isLessonComplete } from '../utils/progress'
import './PillarCard.css'

function PillarCard({ pillar }) {
  const navigate = useNavigate()
  const lessonsForPillar = pillar.lessons || []
  const completedCount = lessonsForPillar.filter(l => isLessonComplete(pillar.id, l.id)).length
  const totalCount = lessonsForPillar.length
  const percentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  const handleCardClick = () => {
    // Navigate to pillar page showing all lessons
    navigate(`/pillar/${pillar.id}`)
  }

  return (
    <div 
      className="pillar-card"
      onClick={handleCardClick}
      style={{ 
        borderLeftColor: pillar.color,
        backgroundColor: getLightColor(pillar.color)
      }}
    >
      <div className="pillar-content">
        <div className="pillar-icon-wrapper" style={{ backgroundColor: pillar.color }}>
          <span className="pillar-icon">{pillar.icon}</span>
        </div>
        
        <div className="pillar-info">
          <h2 className="pillar-title">{pillar.title}</h2>
          <p className="pillar-description">{pillar.description}</p>
          
          <div className="pillar-progress">
            <span className="lesson-count">
              {completedCount}/{totalCount} lessons
            </span>
            <div className="progress-bar-wrapper">
              <div className="progress-bar">
                <div 
                  className="progress-fill"
                  style={{ 
                    width: `${percentage}%`,
                    backgroundColor: pillar.color
                  }}
                />
              </div>
              <span className="progress-percentage">
                {Math.round(percentage)}%
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Helper function to get light version of color
function getLightColor(color) {
  const colorMap = {
    'var(--terracotta)': '#F5E6E0',
    'var(--forest-green)': '#E8F0E5',
    'var(--golden)': '#F5EDE0',
    'var(--burnt-orange)': '#F5E6E0'
  }
  return colorMap[color] || '#F8F8F8'
}

export default PillarCard
