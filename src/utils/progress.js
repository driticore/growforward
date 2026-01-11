// Progress tracking using localStorage
const STORAGE_KEY = 'growForward_progress'

export function getProgress() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    return stored ? JSON.parse(stored) : {}
  } catch (error) {
    console.error('Error reading progress:', error)
    return {}
  }
}

export function markLessonComplete(pillarId, lessonId) {
  try {
    const progress = getProgress()
    if (!progress[pillarId]) {
      progress[pillarId] = []
    }
    if (!progress[pillarId].includes(lessonId)) {
      progress[pillarId].push(lessonId)
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    }
    return true
  } catch (error) {
    console.error('Error saving progress:', error)
    return false
  }
}

export function isLessonComplete(pillarId, lessonId) {
  const progress = getProgress()
  return progress[pillarId]?.includes(lessonId) || false
}

export function getCompletedLessonsForPillar(pillarId) {
  const progress = getProgress()
  return progress[pillarId] || []
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY)
    return true
  } catch (error) {
    console.error('Error clearing progress:', error)
    return false
  }
}

