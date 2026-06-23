import { useState, useEffect } from 'react'
import { MapPin, Briefcase, Calendar, Bookmark, BookmarkCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguageStore } from '../../store/languageStore'
import toast from 'react-hot-toast'

export default function JobCard({ id, letter, title, company, city, type, deadline, salary }) {
  const { t } = useLanguageStore()
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    if (!id) return
    const savedJobs = JSON.parse(localStorage.getItem('saved-jobs') || '[]')
    setSaved(savedJobs.includes(id))
  }, [id])

  const toggleSave = (e) => {
    e.preventDefault()
    if (!id) return
    const savedJobs = JSON.parse(localStorage.getItem('saved-jobs') || '[]')
    let updated
    if (saved) {
      updated = savedJobs.filter(j => j !== id)
      toast.success(t('jobOffers') + ' retiré des favoris')
    } else {
      updated = [...savedJobs, id]
      toast.success(t('save') + ' !')
    }
    localStorage.setItem('saved-jobs', JSON.stringify(updated))
    setSaved(!saved)
  }

  return (
    <div className="card card-hover p-6 bg-white dark:bg-gray-800 transition-colors">
      <div className="flex items-start gap-4 mb-4">
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center flex-shrink-0">
          <span className="text-2xl font-bold text-white">{letter}</span>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-navy dark:text-white mb-1 truncate">{title}</h3>
          <p className="text-sm text-text-muted dark:text-gray-400">{company}</p>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-text-muted dark:text-gray-400">
          <MapPin className="w-4 h-4" /><span>{city}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-text-muted dark:text-gray-400">
          <Briefcase className="w-4 h-4" /><span>{type}</span>
        </div>
        {deadline && (
          <div className="flex items-center gap-2 text-sm text-text-muted dark:text-gray-400">
            <Calendar className="w-4 h-4" /><span>{t('deadline')}: {deadline}</span>
          </div>
        )}
      </div>

      {salary && <div className="mb-4"><span className="text-lg font-semibold text-teal dark:text-teal-light">{salary}</span></div>}

      <div className="flex gap-2">
        <Link to={id ? `/jobs/${id}` : '#'} className="btn-primary flex-1 text-center">
          {t('apply')}
        </Link>
        <button
          onClick={toggleSave}
          className={`px-3 rounded-lg border transition-colors ${
            saved
              ? 'border-teal bg-teal/10 text-teal'
              : 'border-border dark:border-gray-600 text-text-muted dark:text-gray-300 hover:border-teal hover:text-teal'
          }`}
          title={saved ? 'Retirer des favoris' : t('save')}
        >
          {saved ? <BookmarkCheck className="w-5 h-5" /> : <Bookmark className="w-5 h-5" />}
        </button>
      </div>
    </div>
  )
}
