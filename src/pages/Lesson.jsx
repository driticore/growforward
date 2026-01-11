import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { pillars, lessons } from '../data/lessons'
import { markLessonComplete, isLessonComplete } from '../utils/progress'
import AudioPlayer from '../components/AudioPlayer'
import './Lesson.css'

function Lesson() {
  const { pillarId, lessonId } = useParams()
  const navigate = useNavigate()
  const [completed, setCompleted] = useState(false)
  
  const pillar = pillars.find(p => p.id === pillarId)
  const pillarLessons = lessons[pillarId] || []
  const lesson = pillarLessons.find(l => l.id === lessonId)
  
  useEffect(() => {
    if (lesson) {
      setCompleted(isLessonComplete(pillarId, lessonId))
    }
  }, [pillarId, lessonId, lesson])
  
  if (!lesson || !pillar) {
    return (
      <div className="lesson-error">
        <p>Lesson not found</p>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    )
  }

  const handleComplete = () => {
    const success = markLessonComplete(pillarId, lessonId)
    if (success) {
      setCompleted(true)
      // Navigate back to pillar page
      setTimeout(() => {
        navigate(`/pillar/${pillarId}`)
      }, 500)
    } else {
      alert('Could not save progress. Please try again.')
    }
  }

  return (
    <div className="lesson-page">
      <header className="lesson-header">
        <button 
          className="back-btn"
          onClick={() => navigate(`/pillar/${pillarId}`)}
          aria-label="Go back"
        >
          ←
        </button>
        <div className="lesson-meta">
          <span className="pillar-label">{pillar.title}</span>
          <h1 className="lesson-title">{lesson.title}</h1>
        </div>
      </header>

      <main className="lesson-content">
        <AudioPlayer text={lesson.content.audioScript} color={pillar.color} />

        <div className="content-section">
          {lesson.content.introduction && (
            <p className="content-text">{lesson.content.introduction}</p>
          )}
          
          {lesson.content.benefits && lesson.content.benefits.length > 0 && (
            <ul className="benefits-list">
              {lesson.content.benefits.map((benefit, index) => (
                <li key={index} className="benefit-item">
                  {benefit}
                </li>
              ))}
            </ul>
          )}

          {lesson.content.followUp && (
            <p className="content-text">{lesson.content.followUp}</p>
          )}
        </div>

        {lesson.content.realExample && (
          <div className="content-section highlight">
            <h2 className="section-heading">✨ Real Example</h2>
            <p className="content-text">{lesson.content.realExample.intro}</p>
            
            {lesson.content.realExample.before && (
              <>
                <h3 className="example-subheading">{lesson.content.realExample.before.title}</h3>
                <ul className="example-list">
                  {lesson.content.realExample.before.points.map((point, index) => (
                    <li key={index} className="example-item">
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}

            {lesson.content.realExample.after && (
              <>
                <p className="content-text">{lesson.content.realExample.transition}</p>
                <h3 className="example-subheading">{lesson.content.realExample.after.title}</h3>
                <ul className="example-list">
                  {lesson.content.realExample.after.points.map((point, index) => (
                    <li key={index} className="example-item">
                      {point}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        )}

        {lesson.content.tryThisToday && (
          <div className="content-section try-today">
            <div className="try-today-header">
              <span className="try-today-icon">🎯</span>
              <h2 className="section-heading">Try This Today</h2>
            </div>
            <div className="mission-box">
              <p className="mission-label">Today's Mission:</p>
              <p className="mission-text">{lesson.content.tryThisToday.mission}</p>
            </div>
            <div className="steps-container">
              {lesson.content.tryThisToday.steps.map((step, stepIndex) => (
                <div key={stepIndex} className="step-box">
                  <h3 className="step-title">{step.title}</h3>
                  <ul className="step-items">
                    {step.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="step-item">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            {lesson.content.tryThisToday.bonus && (
              <div className="bonus-box">
                <p className="bonus-label">Bonus Level:</p>
                <p className="bonus-text">{lesson.content.tryThisToday.bonus}</p>
              </div>
            )}
          </div>
        )}

        <div className="lesson-actions">
          <button 
            className="complete-btn"
            onClick={handleComplete}
            disabled={completed}
            style={{ backgroundColor: pillar.color }}
          >
            {completed ? '✓ Completed' : 'Mark as Complete'}
          </button>
        </div>
      </main>
    </div>
  )
}

export default Lesson
