import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { MapPin, Briefcase, Calendar, Building2, Tag, ChevronLeft, CheckCircle } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import { useAuthStore } from '../../store/authStore'
import { useLanguageStore } from '../../store/languageStore'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function JobDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { isAuthenticated, user } = useAuthStore()
  const { t } = useLanguageStore()
  const [job, setJob] = useState(null)
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(false)
  const [applied, setApplied] = useState(false)
  const [showApplyForm, setShowApplyForm] = useState(false)
  const [coverLetter, setCoverLetter] = useState('')

  useEffect(() => {
    api.get(`/jobs/${id}`)
      .then(r => setJob(r.data))
      .catch(() => toast.error(t('error')))
      .finally(() => setLoading(false))
  }, [id])

  const handleApply = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) { navigate('/login'); return }
    if (user?.role !== 'candidate') { toast.error(t('error')); return }

    setApplying(true)
    try {
      await api.post(`/candidate/apply/${id}`, { cover_letter: coverLetter })
      setApplied(true)
      setShowApplyForm(false)
      toast.success(t('applied') + ' !')
    } catch (e) {
      toast.error(e.response?.data?.message || t('error'))
    } finally {
      setApplying(false)
    }
  }

  if (loading) return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="flex items-center justify-center py-24">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal"></div>
      </div>
    </div>
  )

  if (!job) return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-text-muted text-lg">Job offer not found.</p>
        <Link to="/jobs" className="btn-primary mt-4 inline-block">Browse Jobs</Link>
      </div>
    </div>
  )

  const isExpired = job.deadline && new Date(job.deadline) < new Date()

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Link to="/jobs" className="flex items-center gap-1 text-text-muted hover:text-navy dark:hover:text-white mb-6 transition-colors">
          <ChevronLeft className="w-4 h-4" /> {t('backToJobs')}
        </Link>

        <div className="card p-8 mb-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 flex-wrap mb-6">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-mid to-teal-light flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-white">{job.title?.[0]?.toUpperCase()}</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-navy dark:text-white">{job.title}</h1>
                <p className="text-text-muted mt-1">{job.company?.company_name || 'Company'}</p>
              </div>
            </div>
            <div>
              {applied ? (
                <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-lg">
                  <CheckCircle className="w-5 h-5" /> {t('applied')}
                </div>
              ) : isExpired ? (
                <span className="px-4 py-2 bg-red-100 text-red-700 rounded-lg text-sm">{t('expired')}</span>
              ) : isAuthenticated && user?.role === 'candidate' ? (
                <button onClick={() => setShowApplyForm(!showApplyForm)} className="btn-primary">
                  {t('applyNow')}
                </button>
              ) : !isAuthenticated ? (
                <Link to="/login" className="btn-primary">{t('loginToApply')}</Link>
              ) : null}
            </div>
          </div>

          {/* Meta */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-bg dark:bg-gray-800 rounded-lg">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal" />
              <div>
                <p className="text-xs text-text-muted">{t('location')}</p>
                <p className="text-sm font-medium text-navy dark:text-white">{job.city}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-teal" />
              <div>
                <p className="text-xs text-text-muted">{t('contract')}</p>
                <p className="text-sm font-medium text-navy dark:text-white">{job.type}</p>
              </div>
            </div>
            {job.category && (
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-teal" />
                <div>
                  <p className="text-xs text-text-muted">{t('category')}</p>
                  <p className="text-sm font-medium text-navy dark:text-white">{job.category.name}</p>
                </div>
              </div>
            )}
            {job.deadline && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal" />
                <div>
                  <p className="text-xs text-text-muted">{t('deadline')}</p>
                  <p className={`text-sm font-medium ${isExpired ? 'text-red-500' : 'text-navy dark:text-white'}`}>
                    {new Date(job.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Apply form */}
          {showApplyForm && (
            <form onSubmit={handleApply} className="mb-6 p-4 border border-border dark:border-gray-700 rounded-lg">
              <h3 className="font-semibold text-navy dark:text-white mb-3">{t('yourApplication')}</h3>
              <div className="mb-3">
                <label className="block text-sm text-text-muted mb-1">{t('coverLetter')}</label>
                <textarea
                  value={coverLetter}
                  onChange={e => setCoverLetter(e.target.value)}
                  rows={4}
                  className="input resize-none"
                  placeholder={t('coverLetterPlaceholder')}
                />
              </div>
              <div className="flex gap-3">
                <button type="submit" disabled={applying} className="btn-primary">
                  {applying ? t('submitting') : t('submitApplication')}
                </button>
                <button type="button" onClick={() => setShowApplyForm(false)} className="btn-outline">{t('cancel')}</button>
              </div>
            </form>
          )}

          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-navy dark:text-white mb-3">{t('jobDescription')}</h2>
            <div className="text-text dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
              {job.description}
            </div>
          </div>

          {/* Skills */}
          {job.skills_required?.length > 0 && (
            <div className="mt-6">
              <h2 className="text-lg font-semibold text-navy dark:text-white mb-3">{t('requiredSkills')}</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills_required.map((skill, i) => (
                  <span key={i} className="px-3 py-1 bg-teal/10 text-teal rounded-full text-sm">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Company info */}
        {job.company && (
          <div className="card p-6">
            <div className="flex items-center gap-3 mb-3">
              <Building2 className="w-5 h-5 text-teal" />
              <h2 className="font-semibold text-navy dark:text-white">{t('aboutCompany')}</h2>
            </div>
            <p className="font-medium text-navy dark:text-white">{job.company.company_name}</p>
            {job.company.sector && <p className="text-sm text-text-muted mt-1">{job.company.sector}</p>}
            {job.company.description && <p className="text-sm text-text-muted mt-2">{job.company.description}</p>}
            {job.company.city && (
              <p className="text-sm text-text-muted mt-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />{job.company.city}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
