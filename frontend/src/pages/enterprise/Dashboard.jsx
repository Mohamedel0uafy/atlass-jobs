import { useState, useEffect } from 'react'
import { Briefcase, Plus, Users, CheckCircle, XCircle, Trash2, Edit2, FileText, X, MapPin, Calendar } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import { useAuthStore } from '../../store/authStore'
import { useLanguageStore } from '../../store/languageStore'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const TABS = ['job-offers', 'pending', 'accepted', 'rejected', 'interviews']

const STATUS_BADGE = {
  pending:        'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  accepted:       'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  rejected:       'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  staff_approved: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  admin_approved: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
}

export default function EnterpriseDashboard() {
  const { user } = useAuthStore()
  const { t } = useLanguageStore()

  const [tab, setTab] = useState('job-offers')
  const [jobs, setJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [editJob, setEditJob] = useState(null)
  const [rejectModal, setRejectModal] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [scheduleModal, setScheduleModal] = useState(null)
  const [scheduleData, setScheduleData] = useState({ scheduled_at: '', location: '', notes: '' })
  const [form, setForm] = useState({
    title: '', description: '', category_id: '', city: '', type: 'CDI', deadline: '', skills_required: ''
  })

  const TAB_LABELS = {
    'job-offers': t('myJobOffers'),
    pending: 'En attente',
    accepted: 'Acceptés',
    rejected: 'Refusés',
    interviews: 'Entretiens',
  }

  useEffect(() => {
    api.get('/categories').then(r => setCategories(r.data.data || r.data))
  }, [])

  useEffect(() => { fetchData() }, [tab])

  const fetchData = async () => {
    setLoading(true)
    try {
      if (tab === 'job-offers') {
        const r = await api.get('/enterprise/job-offers')
        setJobs(r.data.data || [])
      } else if (tab === 'interviews') {
        const r = await api.get('/enterprise/applications?status=interview_scheduled')
        setApplications(r.data.data || [])
      } else {
        const r = await api.get(`/enterprise/applications?status=${tab}`)
        setApplications(r.data.data || [])
      }
    } catch {
      toast.error(t('error'))
    } finally {
      setLoading(false)
    }
  }

  const openCreate = () => {
    setEditJob(null)
    setForm({ title: '', description: '', category_id: '', city: '', type: 'CDI', deadline: '', skills_required: '' })
    setShowForm(true)
  }

  const openEdit = (job) => {
    setEditJob(job)
    setForm({
      title: job.title,
      description: job.description,
      category_id: job.category_id,
      city: job.city,
      type: job.type,
      deadline: job.deadline?.split('T')[0] || job.deadline || '',
      skills_required: (job.skills_required || []).join(', '),
    })
    setShowForm(true)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      ...form,
      skills_required: form.skills_required ? form.skills_required.split(',').map(s => s.trim()).filter(Boolean) : [],
    }
    try {
      if (editJob) {
        await api.put(`/enterprise/job-offers/${editJob.id}`, payload)
        toast.success(t('success'))
      } else {
        await api.post('/enterprise/job-offers', payload)
        toast.success(t('success'))
      }
      setShowForm(false)
      fetchData()
    } catch (err) {
      const errors = err.response?.data?.errors
      if (errors) Object.values(errors).flat().forEach(e => toast.error(e))
      else toast.error(err.response?.data?.message || t('error'))
    }
  }

  const handleDelete = async (id) => {
    if (!confirm(t('deleteJobConfirm'))) return
    try {
      await api.delete(`/enterprise/job-offers/${id}`)
      toast.success(t('success'))
      setJobs(prev => prev.filter(j => j.id !== id))
    } catch {
      toast.error(t('error'))
    }
  }

  const handleAccept = async (id) => {
    setProcessing(id)
    try {
      await api.post(`/enterprise/applications/${id}/accept`)
      toast.success(t('applicationAccepted'))
      setApplications(prev => prev.filter(a => a.id !== id))
    } catch (err) {
      toast.error(err.response?.data?.message || t('error'))
    } finally {
      setProcessing(null)
    }
  }

  const handleReject = async () => {
    setProcessing(rejectModal)
    try {
      await api.post(`/enterprise/applications/${rejectModal}/reject`, { reason: rejectReason })
      toast.success(t('applicationRejected'))
      setApplications(prev => prev.filter(a => a.id !== rejectModal))
      setRejectModal(null)
      setRejectReason('')
    } catch (err) {
      toast.error(err.response?.data?.message || t('error'))
    } finally {
      setProcessing(null)
    }
  }

  const handleScheduleInterview = async () => {
    if (!scheduleData.scheduled_at) { toast.error('Veuillez choisir une date'); return }
    setProcessing(scheduleModal)
    try {
      await api.post(`/enterprise/applications/${scheduleModal}/schedule-interview`, scheduleData)
      toast.success('Entretien planifié !')
      setScheduleModal(null)
      setScheduleData({ scheduled_at: '', location: '', notes: '' })
      fetchData()
    } catch (err) {
      toast.error(err.response?.data?.message || t('error'))
    } finally {
      setProcessing(null)
    }
  }

  const handleCloseJob = async (id) => {
    if (!confirm('Clôturer cette offre ? Elle ne sera plus visible pour les candidats.')) return
    try {
      await api.post(`/enterprise/job-offers/${id}/close`)
      toast.success('Offre clôturée')
      setJobs(prev => prev.map(j => j.id === id ? { ...j, status: 'expired' } : j))
    } catch {
      toast.error(t('error'))
    }
  }

  const emptyMessages = {
    'job-offers': t('noJobOffers'),
    pending: 'Aucune candidature en attente.',
    accepted: 'Aucun candidat accepté.',
    rejected: 'Aucun candidat refusé.',
    interviews: 'Aucun entretien planifié.',
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy dark:text-white">{t('enterpriseDashboard')}</h1>
            <p className="text-text-muted text-sm mt-1">{t('welcome')}, {user?.name}</p>
          </div>
          {tab === 'job-offers' && (
            <button onClick={openCreate} className="btn-primary flex items-center gap-2">
              <Plus className="w-4 h-4" /> {t('newJobOffer')}
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 border-b border-border dark:border-gray-700 overflow-x-auto">
          {TABS.map(tabKey => (
            <button
              key={tabKey}
              onClick={() => setTab(tabKey)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-px ${
                tab === tabKey
                  ? 'border-blue-primary text-blue-primary'
                  : 'border-transparent text-text-muted hover:text-navy dark:hover:text-white'
              }`}
            >
              {TAB_LABELS[tabKey]}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : tab === 'job-offers' ? (
          jobs.length === 0 ? (
            <div className="card p-12 text-center">
              <Briefcase className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted mb-4">{t('noJobOffers')}</p>
              <button onClick={openCreate} className="btn-primary">{t('createFirstJob')}</button>
            </div>
          ) : (
            <div className="space-y-4">
              {jobs.map(job => (
                <div key={job.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-navy dark:text-white text-lg">{job.title}</h3>
                        <span className={`px-2 py-0.5 text-xs rounded-full ${job.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                          {job.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                        <span className="flex items-center gap-1 text-sm text-text-muted"><MapPin className="w-3.5 h-3.5" />{job.city}</span>
                        <span className="flex items-center gap-1 text-sm text-text-muted"><Briefcase className="w-3.5 h-3.5" />{job.type}</span>
                        {job.deadline && <span className="flex items-center gap-1 text-sm text-text-muted"><Calendar className="w-3.5 h-3.5" />{t('deadline')}: {new Date(job.deadline).toLocaleDateString()}</span>}
                        {job.category && <span className="text-sm text-teal">{job.category.name}</span>}
                      </div>
                      {job.skills_required?.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {job.skills_required.map((s, i) => (
                            <span key={i} className="px-2 py-0.5 bg-bg dark:bg-gray-800 text-xs text-text-muted rounded">{s}</span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-sm text-text-muted">
                        <Users className="w-4 h-4" />{job.applications_count || 0}
                      </span>
                      <button onClick={() => openEdit(job)} className="p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-lg transition-colors" title={t('edit')}>
                        <Edit2 className="w-4 h-4 text-text-muted" />
                      </button>
                      <button onClick={() => handleDelete(job.id)} className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors" title={t('delete')}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                      {job.status !== 'expired' && (
                        <button
                          onClick={() => handleCloseJob(job.id)}
                          className="px-3 py-1.5 text-xs font-medium bg-orange-100 text-orange-700 hover:bg-orange-200 rounded-lg transition-colors"
                          title="Clôturer l'offre"
                        >
                          Clôturer
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          applications.length === 0 ? (
            <div className="card p-12 text-center">
              <Users className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">{emptyMessages[tab]}</p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map(app => (
                <div key={app.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-primary/10 flex items-center justify-center flex-shrink-0">
                        <span className="font-bold text-blue-primary">{app.user?.name?.[0]?.toUpperCase()}</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white">
                          {app.user?.profile?.full_name || app.user?.name}
                        </h3>
                        <p className="text-sm text-text-muted">{app.user?.email}</p>
                        <p className="text-sm text-teal mt-0.5">{t('appliedFor')}: {app.job_offer?.title}</p>
                        {app.user?.profile?.city && (
                          <p className="text-xs text-text-muted mt-0.5 flex items-center gap-1">
                            <MapPin className="w-3 h-3" />{app.user.profile.city}
                          </p>
                        )}
                        {app.user?.profile?.skills?.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {app.user.profile.skills.slice(0, 5).map((s, i) => (
                              <span key={i} className="px-2 py-0.5 bg-bg dark:bg-gray-800 text-xs text-text-muted rounded">{s}</span>
                            ))}
                          </div>
                        )}
                        {app.cover_letter && (
                          <p className="text-sm text-text-muted mt-2 line-clamp-2 max-w-md italic">"{app.cover_letter}"</p>
                        )}
                        <div className="flex gap-3 mt-2">
                          {app.cv_file && (
                            <a href={`/storage/${app.cv_file.storage_path}`} target="_blank" rel="noreferrer"
                              className="flex items-center gap-1 text-xs text-blue-primary hover:underline">
                              <FileText className="w-3.5 h-3.5" /> {t('viewCV')}
                            </a>
                          )}
                          <span className="text-xs text-text-muted">
                            {t('appliedOn')} {new Date(app.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span className={`px-2 py-0.5 text-xs rounded-full ${STATUS_BADGE[app.status] || ''}`}>
                        {app.status?.replace('_', ' ')}
                      </span>
                      {tab === 'pending' && (
                        <div className="flex gap-2">
                          <button onClick={() => handleAccept(app.id)} disabled={processing === app.id}
                            className="flex items-center gap-1 px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-medium rounded-lg disabled:opacity-50">
                            <CheckCircle className="w-3.5 h-3.5" /> {t('accept')}
                          </button>
                          <button
                            onClick={() => { setScheduleModal(app.id); setScheduleData({ scheduled_at: '', location: '', notes: '' }) }}
                            disabled={processing === app.id}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-primary hover:bg-blue-700 text-white text-xs font-medium rounded-lg disabled:opacity-50">
                            <Calendar className="w-3.5 h-3.5" /> Entretien
                          </button>
                          <button onClick={() => { setRejectModal(app.id); setRejectReason('') }} disabled={processing === app.id}
                            className="flex items-center gap-1 px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-medium rounded-lg disabled:opacity-50">
                            <XCircle className="w-3.5 h-3.5" /> {t('reject')}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>

      {/* Job Offer Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-border dark:border-gray-700">
              <h2 className="text-lg font-bold text-navy dark:text-white">
                {editJob ? t('editJobOffer') : t('createJobOffer')}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 hover:bg-bg dark:hover:bg-gray-800 rounded-lg">
                <X className="w-5 h-5 text-text-muted" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('jobTitle')} *</label>
                <input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required className="input" placeholder={t('jobTitlePlaceholder')} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('description')} *</label>
                <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required rows={4} className="input resize-none" placeholder={t('descriptionPlaceholder')} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('category')} *</label>
                  <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))} required className="input">
                    <option value="">{t('category')}</option>
                    {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('contractType')} *</label>
                  <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="input">
                    <option value="CDI">CDI</option>
                    <option value="CDD">CDD</option>
                    <option value="Stage">Stage</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('city')} *</label>
                  <input value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} required className="input" placeholder="ex. Casablanca" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('deadline')} *</label>
                  <input type="date" value={form.deadline} onChange={e => setForm(f => ({ ...f, deadline: e.target.value }))} required className="input" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-text dark:text-gray-300 mb-1">{t('skillsRequired')}</label>
                <input value={form.skills_required} onChange={e => setForm(f => ({ ...f, skills_required: e.target.value }))} className="input" placeholder={t('skillsPlaceholder')} />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" className="btn-primary flex-1">
                  {editJob ? t('saveChanges') : t('createJobOffer')}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-outline flex-1">{t('cancel')}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {scheduleModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-navy dark:text-white mb-4">Planifier un entretien</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-text-muted mb-1">Date et heure *</label>
                <input type="datetime-local" value={scheduleData.scheduled_at}
                  onChange={e => setScheduleData(d => ({ ...d, scheduled_at: e.target.value }))}
                  className="input" />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1">Lieu</label>
                <input type="text" placeholder="Bureau / En ligne" value={scheduleData.location}
                  onChange={e => setScheduleData(d => ({ ...d, location: e.target.value }))}
                  className="input" />
              </div>
              <div>
                <label className="block text-sm text-text-muted mb-1">Notes</label>
                <textarea rows={2} value={scheduleData.notes}
                  onChange={e => setScheduleData(d => ({ ...d, notes: e.target.value }))}
                  className="input resize-none" placeholder="Instructions, lien visio..." />
              </div>
            </div>
            <div className="flex gap-3 mt-4">
              <button onClick={handleScheduleInterview} disabled={processing === scheduleModal}
                className="flex-1 btn-primary disabled:opacity-50">
                Confirmer
              </button>
              <button onClick={() => setScheduleModal(null)} className="flex-1 btn-outline">Annuler</button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Modal */}
      {rejectModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-900 rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-lg font-bold text-navy dark:text-white mb-4">{t('rejectApplication')}</h2>
            <textarea value={rejectReason} onChange={e => setRejectReason(e.target.value)} rows={3} className="input resize-none mb-4" placeholder={t('rejectionReason')} />
            <div className="flex gap-3">
              <button onClick={handleReject} disabled={processing === rejectModal}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg disabled:opacity-50">
                {t('confirmReject')}
              </button>
              <button onClick={() => setRejectModal(null)} className="flex-1 btn-outline">{t('cancel')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
