import { useParams, useNavigate } from 'react-router-dom'
import { pillars, lessons } from '../data/lessons'
import { isLessonComplete } from '../utils/progress'
import './Pillar.css'

function Pillar() {
  const { pillarId } = useParams()
  const navigate = useNavigate()
  
  const pillar = pillars.find(p => p.id === pillarId)
  const pillarLessons = lessons[pillarId] || []
  
  if (!pillar) {
    return (
      <div className="pillar-error">
        <p>Pillar not found</p>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    )
  }

  const completedCount = pillarLessons.filter(l => isLessonComplete(pillarId, l.id)).length

  return (
    <div className="pillar-page">
      <header className="pillar-header">
        <button 
          className="back-btn"
          onClick={() => navigate('/')}
          aria-label="Go back"
        >
          ←
        </button>
        <div className="pillar-meta">
          <h1 className="pillar-title" style={{ color: pillar.color }}>
            {pillar.title}
          </h1>
          <p className="pillar-description">{pillar.description}</p>
          <p className="pillar-progress-text">
            {completedCount} of {pillarLessons.length} lessons completed
          </p>
        </div>
      </header>

      <main className="pillar-content">
        <div className="lessons-list">
          {pillarLessons.map((lesson, index) => {
            const completed = isLessonComplete(pillarId, lesson.id)
            return (
              <div
                key={lesson.id}
                className={`lesson-card ${completed ? 'completed' : ''}`}
                onClick={() => navigate(`/lesson/${pillarId}/${lesson.id}`)}
                style={{ borderLeftColor: pillar.color }}
              >
                <div className={`lesson-status-icon ${completed ? 'completed' : ''}`}>
                  {completed ? '✓' : '○'}
                </div>
                <div className="lesson-info">
                  <h3 className="lesson-title">{lesson.title}</h3>
                  <div className="lesson-duration">
                    <span className="clock-icon">🕐</span>
                    <span>{lesson.duration || '5 min'}</span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </main>
    </div>
  )
}

export default Pillar

