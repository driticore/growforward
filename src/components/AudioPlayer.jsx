import { useState, useRef, useEffect } from 'react'
import './AudioPlayer.css'

function AudioPlayer({ text, color = 'var(--terracotta)' }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const utteranceRef = useRef(null)
  const intervalRef = useRef(null)

  useEffect(() => {
    // Estimate duration (rough calculation: ~150 words per minute)
    if (text) {
      const wordCount = text.split(' ').length
      const estimatedMinutes = wordCount / 150
      setDuration(Math.round(estimatedMinutes * 60))
    }
  }, [text])

  useEffect(() => {
    // Cleanup on unmount
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel()
      }
    }
  }, [])

  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    
    if (isPlaying && !isPaused) {
      intervalRef.current = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= duration) {
            setIsPlaying(false)
            return duration
          }
          return prev + 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isPlaying, isPaused, duration])

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const speak = () => {
    if (!('speechSynthesis' in window)) {
      alert('Audio playback is not supported on your device.')
      return
    }

    // Cancel any ongoing speech
    window.speechSynthesis.cancel()
    
    // Wait a bit for cancellation to complete
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = 'en-ZA'
      utterance.rate = 0.85
      utterance.pitch = 1
      utterance.volume = 1

      utterance.onstart = () => {
        setIsPlaying(true)
        setIsPaused(false)
        setCurrentTime(0)
      }

      utterance.onend = () => {
        setIsPlaying(false)
        setIsPaused(false)
        setCurrentTime(duration)
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
      }

      utterance.onerror = (event) => {
        console.error('Speech synthesis error:', event)
        setIsPlaying(false)
        setIsPaused(false)
        if (intervalRef.current) {
          clearInterval(intervalRef.current)
        }
        alert('There was an error playing the audio. Please try again.')
      }

      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
    }, 100)
  }

  const pause = () => {
    if (window.speechSynthesis && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause()
      setIsPaused(true)
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }

  const resume = () => {
    if (window.speechSynthesis && window.speechSynthesis.paused) {
      window.speechSynthesis.resume()
      setIsPaused(false)
    }
  }

  const stop = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel()
    }
    setIsPlaying(false)
    setIsPaused(false)
    setCurrentTime(0)
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }

  const handleDownload = () => {
    // In a real app, this would download the audio file
    alert('Audio download feature coming soon!')
  }

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="audio-player" style={{ backgroundColor: color }}>
      <div className="audio-player-content">
        <button 
          className="audio-play-btn"
          onClick={isPlaying && !isPaused ? pause : (isPaused ? resume : speak)}
          aria-label={isPlaying && !isPaused ? "Pause" : "Play"}
        >
          {isPlaying && !isPaused ? '⏸' : '▶'}
        </button>
        <div className="audio-info">
          <p className="audio-label">Listen to this lesson</p>
          <div className="audio-progress-bar">
            <div 
              className="audio-progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="audio-time">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
        <button 
          className="audio-download-btn"
          onClick={handleDownload}
          aria-label="Download audio"
        >
          ⬇
        </button>
      </div>
    </div>
  )
}

export default AudioPlayer
