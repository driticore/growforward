import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'
import './Login.css'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSignup, setIsSignup] = useState(false)
  const [name, setName] = useState('')
  const { login, signup, loginWithGoogle, loginWithApple } = useAuth()
  const { language } = useLanguage()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (isSignup) {
      if (!name || !email || !password) {
        setError('Please fill in all fields')
        return
      }
      const result = await signup(email, password, name)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error)
      }
    } else {
      const result = await login(email, password)
      if (result.success) {
        navigate('/')
      } else {
        setError(result.error)
      }
    }
  }

  const handleGoogleLogin = async () => {
    const result = await loginWithGoogle()
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error || 'Google sign-in failed')
    }
  }

  const handleAppleLogin = async () => {
    const result = await loginWithApple()
    if (result.success) {
      navigate('/')
    } else {
      setError(result.error || 'Apple sign-in failed')
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1 className="auth-title">{isSignup ? t('auth.signup', language) : t('auth.login', language)}</h1>
        
        <div className="oauth-buttons">
          <button 
            type="button"
            className="oauth-btn google-btn"
            onClick={handleGoogleLogin}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"/>
              <path d="M9 18c2.43 0 4.467-.806 5.965-2.184l-2.908-2.258c-.806.54-1.837.86-3.057.86-2.35 0-4.34-1.587-5.053-3.72H.957v2.331C2.438 15.983 5.482 18 9 18z" fill="#34A853"/>
              <path d="M3.947 10.698c-.18-.54-.282-1.117-.282-1.698s.102-1.158.282-1.698V4.971H.957C.348 6.175 0 7.55 0 9s.348 2.825.957 4.029l2.99-2.331z" fill="#FBBC05"/>
              <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.438 2.017.957 4.971L3.947 7.3C4.66 5.163 6.65 3.58 9 3.58z" fill="#EA4335"/>
            </svg>
            Continue with Google
          </button>
          <button 
            type="button"
            className="oauth-btn apple-btn"
            onClick={handleAppleLogin}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
              <path d="M13.562 1.58c.936 1.006 1.562 2.4 1.456 3.8-.12 1.4-.936 2.6-1.872 3.606-.936 1.006-2.184 1.68-3.432 1.574-.12-1.006.12-2.012.936-2.812 1.044-.8 2.304-1.4 3.912-1.168zm.936 11.988c1.248.8 1.68 2.012 1.68 3.224 0 1.212-.432 2.424-1.248 3.424-.936 1.2-2.52 2.012-4.104 2.012-1.248 0-2.184-.4-3.12-.8-.936-.4-1.872-.8-3.12-.8-1.68.106-3.36 1.006-4.296 2.206-.936 1.2-1.248 2.4-1.128 3.8.12 1.4.936 2.6 1.872 3.606.936 1.006 2.184 1.68 3.432 1.574 1.248-.106 2.496-.212 3.744-.318 1.248-.106 2.496-.212 3.744-.106 1.68.106 3.36-.568 4.296-1.574 1.044-1.006 1.68-2.4 1.68-3.8 0-1.4-.636-2.794-1.68-3.8-.936-1.006-2.184-1.68-3.432-1.574z"/>
            </svg>
            Continue with Apple
          </button>
        </div>

        <div className="divider">
          <span>or</span>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          {isSignup && (
            <div className="form-group">
              <label>{t('auth.name', language)}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          )}
          
          <div className="form-group">
            <label>{t('auth.email', language)}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div className="form-group">
            <label>{t('auth.password', language)}</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="auth-submit-btn">
            {isSignup ? t('auth.signup', language) : t('auth.login', language)}
          </button>
        </form>

        <div className="auth-switch">
          {isSignup ? (
            <p>
              {t('auth.hasAccount', language)}{' '}
              <button onClick={() => setIsSignup(false)} className="link-btn">
                {t('auth.login', language)}
              </button>
            </p>
          ) : (
            <p>
              {t('auth.noAccount', language)}{' '}
              <button onClick={() => setIsSignup(true)} className="link-btn">
                {t('auth.signup', language)}
              </button>
            </p>
          )}
        </div>

        <Link to="/" className="back-link">← {t('nav.home', language)}</Link>
      </div>
    </div>
  )
}

export default Login
