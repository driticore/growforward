import { useNavigate, Link } from 'react-router-dom'
import { pillars, lessons } from '../data/lessons'
import { isLessonComplete } from '../utils/progress'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'
import PillarCard from '../components/PillarCard'
import LanguageSelector from '../components/LanguageSelector'
import './Home.css'

function Home() {
  const navigate = useNavigate()
  const { user, logout, isAdmin } = useAuth()
  const { language } = useLanguage()

  // Combine pillars with their lessons
  const pillarsWithLessons = pillars.map(pillar => ({
    ...pillar,
    lessons: lessons[pillar.id] || []
  }))

  // Calculate total progress
  const totalLessons = pillarsWithLessons.reduce((sum, pillar) => sum + pillar.lessons.length, 0)
  const completedLessons = pillarsWithLessons.reduce((sum, pillar) => {
    const completed = pillar.lessons.filter(l => isLessonComplete(pillar.id, l.id)).length
    return sum + completed
  }, 0)

  return (
    <div className="home">
      <header className="home-header">
        <div className="header-top">
          <div className="logo-section">
            <h1 className="app-title">{t('home.title', language)}</h1>
            <p className="app-tagline">
              {t('home.tagline', language)}
            </p>
          </div>
          <div className="header-actions">
            <LanguageSelector />
            {user ? (
              <div className="user-menu">
                <span className="user-name">{user.name || user.email}</span>
                {isAdmin() && (
                  <Link to="/admin" className="admin-link">Admin</Link>
                )}
                <button className="sign-in-btn" onClick={logout}>
                  {t('nav.logout', language)}
                </button>
              </div>
            ) : (
              <button 
                className="sign-in-btn"
                onClick={() => navigate('/login')}
              >
                {t('nav.login', language)}
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="home-main">
        <section className="progress-section">
          <div className="progress-card">
            <div className="progress-content">
              <div className="progress-info">
                <h3 className="progress-title">{t('home.progress.title', language)}</h3>
                <div className="progress-stats">
                  <span className="progress-count">
                    {completedLessons} of {totalLessons} {t('home.progress.lessons', language)}
                  </span>
                  <span className="help-icon" title="Your progress is saved locally">?</span>
                </div>
                {!user && (
                  <div className="progress-cta">
                    <button 
                      className="sign-in-link"
                      onClick={() => navigate('/login')}
                    >
                      {t('home.progress.signIn', language)}
                    </button>
                    <span className="sign-in-text">{t('home.progress.signInText', language)}</span>
                  </div>
                )}
              </div>
              <div className="progress-icon">📚</div>
            </div>
          </div>
        </section>

        <section className="pillars-section">
          <h2 className="section-title">
            {t('home.chooseTopic', language)}
            <span className="help-icon" title="Select a topic to start learning">?</span>
          </h2>
          
          <div className="pillars-grid">
            {pillarsWithLessons.map(pillar => (
              <PillarCard 
                key={pillar.id} 
                pillar={pillar}
              />
            ))}
          </div>
        </section>

        <section className="donation-section">
          <div className="donation-card">
            <h3>💚 Support Grow Forward</h3>
            <p>Help us reach more South African youth with free education</p>
            <a 
              href="https://www.payfast.co.za/donate/go/growforward" 
              target="_blank" 
              rel="noopener noreferrer"
              className="donate-btn"
            >
              {t('common.donate', language)}
            </a>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <div className="footer-content">
          <Link to="/help" className="help-support">
            <span className="help-icon">?</span>
            <span>{t('nav.help', language)}</span>
          </Link>
          <p className="footer-text">
            {t('home.footer.text', language)}
          </p>
        </div>
      </footer>
    </div>
  )
}

export default Home
