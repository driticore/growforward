import { useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { t } from '../utils/translations'
import './Help.css'

function Help() {
  const navigate = useNavigate()
  const { language } = useLanguage()

  const helplines = [
    {
      category: 'Emergency Services',
      items: [
        { name: 'Emergency Services', number: '10111', description: 'Police, Fire, Ambulance' },
        { name: 'Ambulance', number: '10177', description: 'Medical emergencies' },
        { name: 'Cellphone Emergency', number: '112', description: 'From any cellphone' }
      ]
    },
    {
      category: 'Mental Health Support',
      items: [
        { name: 'SADAG Mental Health Line', number: '011 234 4837', description: '24/7 mental health support' },
        { name: 'Suicide Crisis Line', number: '0800 567 567', description: 'Free, confidential support' },
        { name: 'Lifeline', number: '0861 322 322', description: 'Crisis counseling' },
        { name: 'Childline', number: '0800 055 555', description: 'Help for children and teens' }
      ]
    },
    {
      category: 'Financial Support',
      items: [
        { name: 'National Credit Regulator', number: '0860 627 627', description: 'Credit and debt advice' },
        { name: 'Consumer Protection', number: '012 428 7000', description: 'Consumer rights and complaints' }
      ]
    },
    {
      category: 'Education Support',
      items: [
        { name: 'Department of Education', number: '0800 202 933', description: 'Education queries' },
        { name: 'NSFAS', number: '0800 067 327', description: 'Student financial aid' }
      ]
    },
    {
      category: 'Other Support Services',
      items: [
        { name: 'Gender-Based Violence', number: '0800 428 428', description: 'GBV support line' },
        { name: 'AIDS Helpline', number: '0800 012 322', description: 'HIV/AIDS support' },
        { name: 'Substance Abuse', number: '0800 12 13 14', description: 'Drug and alcohol support' }
      ]
    }
  ]

  return (
    <div className="help-page">
      <header className="help-header">
        <button onClick={() => navigate('/')} className="back-btn">← {t('nav.home', language)}</button>
        <h1>{t('help.title', language)}</h1>
      </header>

      <main className="help-content">
        <section className="help-intro">
          <p>If you need help, support, or someone to talk to, these South African helplines are available 24/7. All services are free and confidential.</p>
        </section>

        <section className="helplines-section">
          <h2>{t('help.helplines', language)}</h2>
          {helplines.map((category, index) => (
            <div key={index} className="helpline-category">
              <h3 className="category-title">{category.category}</h3>
              <div className="helpline-items">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="helpline-card">
                    <div className="helpline-info">
                      <h4 className="helpline-name">{item.name}</h4>
                      <p className="helpline-description">{item.description}</p>
                    </div>
                    <a href={`tel:${item.number.replace(/\s/g, '')}`} className="helpline-number">
                      {item.number}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="help-footer">
          <p><strong>Remember:</strong> If you're in immediate danger, call 10111 or 112.</p>
          <p>All these services are free, confidential, and available to help you.</p>
        </section>
      </main>
    </div>
  )
}

export default Help

