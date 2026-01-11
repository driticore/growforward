import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'
import { pillars, lessons } from '../data/lessons'
import { getProgress } from '../utils/progress'
import './Admin.css'

function Admin() {
  const { user, isAdmin } = useAuth()
  const { language } = useLanguage()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('stats')

  if (!user || !isAdmin()) {
    return (
      <div className="admin-error">
        <p>Access denied. Admin privileges required.</p>
        <button onClick={() => navigate('/')}>Go Home</button>
      </div>
    )
  }

  // Get all users from localStorage
  const users = JSON.parse(localStorage.getItem('growForward_users') || '[]')
  const userCount = users.length

  // Calculate statistics
  const allProgress = getProgress()
  let totalCompletions = 0
  Object.values(allProgress).forEach(pillarProgress => {
    totalCompletions += pillarProgress.length
  })

  const pillarStats = pillars.map(pillar => {
    const pillarLessons = lessons[pillar.id] || []
    const completed = allProgress[pillar.id] || []
    return {
      ...pillar,
      totalLessons: pillarLessons.length,
      completed: completed.length,
      completionRate: pillarLessons.length > 0 
        ? Math.round((completed.length / pillarLessons.length) * 100) 
        : 0
    }
  })

  return (
    <div className="admin-page">
      <header className="admin-header">
        <button onClick={() => navigate('/')} className="back-btn">← {t('nav.home', language)}</button>
        <h1>{t('admin.title', language)}</h1>
        <p>Welcome, {user.name || user.email}</p>
      </header>

      <main className="admin-content">
        <div className="admin-tabs">
          <button 
            className={`tab-btn ${activeTab === 'stats' ? 'active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            Statistics
          </button>
          <button 
            className={`tab-btn ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            {t('admin.users', language)}
          </button>
          <button 
            className={`tab-btn ${activeTab === 'lessons' ? 'active' : ''}`}
            onClick={() => setActiveTab('lessons')}
          >
            {t('admin.lessons', language)}
          </button>
        </div>

        {activeTab === 'stats' && (
          <>
            <section className="admin-stats">
              <div className="stat-card">
                <h3>{t('admin.users', language)}</h3>
                <p className="stat-number">{userCount}</p>
              </div>
              <div className="stat-card">
                <h3>Total Completions</h3>
                <p className="stat-number">{totalCompletions}</p>
              </div>
              <div className="stat-card">
                <h3>Active Users</h3>
                <p className="stat-number">{users.filter(u => {
                  const userProgress = getProgress()
                  return Object.keys(userProgress).length > 0
                }).length}</p>
              </div>
            </section>

            <section className="admin-pillars">
              <h2>Pillar Statistics</h2>
              <div className="pillar-stats-grid">
                {pillarStats.map(pillar => (
                  <div key={pillar.id} className="pillar-stat-card">
                    <h3>{pillar.title}</h3>
                    <div className="stat-details">
                      <p>Lessons: {pillar.totalLessons}</p>
                      <p>Completed: {pillar.completed}</p>
                      <p>Completion Rate: {pillar.completionRate}%</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {activeTab === 'users' && (
          <section className="admin-users">
            <h2>{t('admin.users', language)}</h2>
            <div className="users-list">
              {users.map(u => (
                <div key={u.id} className="user-card">
                  <div>
                    <p className="user-name">{u.name || u.email}</p>
                    <p className="user-email">{u.email}</p>
                    <p className="user-role">Role: {u.role}</p>
                    <p className="user-date">Joined: {new Date(u.createdAt).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'lessons' && (
          <section className="admin-lessons">
            <h2>{t('admin.lessons', language)}</h2>
            <div className="lessons-management">
              {pillars.map(pillar => {
                const pillarLessons = lessons[pillar.id] || []
                return (
                  <div key={pillar.id} className="pillar-lessons-group">
                    <h3 style={{ color: pillar.color }}>{pillar.title}</h3>
                    <div className="lessons-list-admin">
                      {pillarLessons.map(lesson => (
                        <div key={lesson.id} className="lesson-item-admin">
                          <div className="lesson-info-admin">
                            <h4>{lesson.title}</h4>
                            <p>Duration: {lesson.duration}</p>
                            <p>ID: {lesson.id}</p>
                          </div>
                          <div className="lesson-actions-admin">
                            <button className="edit-btn">Edit</button>
                            <button className="view-btn" onClick={() => navigate(`/lesson/${pillar.id}/${lesson.id}`)}>
                              View
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default Admin
