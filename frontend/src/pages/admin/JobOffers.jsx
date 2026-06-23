import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Briefcase, MapPin, Calendar, Users, ChevronLeft, CheckCircle, XCircle } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const FILTERS = [
  { value: 'all',     label: 'Toutes' },
  { value: 'active',  label: 'Actives' },
  { value: 'expired', label: 'Terminées' },
]

export default function AdminJobOffers() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => { setPage(1) }, [filter])
  useEffect(() => { fetchJobs() }, [filter, page])

  const fetchJobs = async () => {
    setLoading(true)
    try {
      const params = { page }
      if (filter !== 'all') params.status = filter
      const res = await api.get('/admin/job-offers', { params })
      setJobs(res.data.data || [])
      setMeta(res.data)
    } catch {
      toast.error('Erreur lors du chargement des offres')
    } finally {
      setLoading(false)
    }
  }

  const isActive = (job) => job.status === 'approved' && new Date(job.deadline) >= new Date()

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin" className="text-text-muted hover:text-navy dark:hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-navy dark:text-white">Offres d'emploi</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} au total)</span>}
        </div>

        {/* Filters */}
        <div className="flex gap-2 mb-6">
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === f.value
                  ? 'bg-blue-primary text-white'
                  : 'bg-bg dark:bg-gray-800 text-text-muted hover:text-navy dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : jobs.length === 0 ? (
          <div className="card p-12 text-center">
            <Briefcase className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">Aucune offre trouvée.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {jobs.map(job => {
                const active = isActive(job)
                return (
                  <div key={job.id} className="card p-6">
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-semibold text-navy dark:text-white text-lg">{job.title}</h3>
                          <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full ${
                            active
                              ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                              : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          }`}>
                            {active ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                            {active ? 'Active' : 'Terminée'}
                          </span>
                        </div>
                        <p className="text-sm text-text-muted mt-0.5">{job.user?.name}</p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                          <span className="flex items-center gap-1 text-sm text-text-muted">
                            <MapPin className="w-3.5 h-3.5" />{job.city}
                          </span>
                          <span className="flex items-center gap-1 text-sm text-text-muted">
                            <Briefcase className="w-3.5 h-3.5" />{job.type}
                          </span>
                          {job.deadline && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Calendar className="w-3.5 h-3.5" />
                              Échéance : {new Date(job.deadline).toLocaleDateString('fr-FR')}
                            </span>
                          )}
                          {job.category && (
                            <span className="text-sm text-teal">{job.category.name}</span>
                          )}
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="flex items-center gap-1 text-sm text-text-muted justify-end">
                          <Users className="w-4 h-4" />
                          {job.applications_count} candidature{job.applications_count !== 1 ? 's' : ''}
                        </div>
                        <p className="text-xs text-text-muted mt-1">
                          Publiée le {new Date(job.created_at).toLocaleDateString('fr-FR')}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {meta && meta.last_page > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-outline px-4 py-2 disabled:opacity-40">Précédent</button>
                <span className="px-4 py-2 text-text-muted text-sm">Page {meta.current_page} / {meta.last_page}</span>
                <button onClick={() => setPage(p => Math.min(meta.last_page, p + 1))} disabled={page === meta.last_page} className="btn-outline px-4 py-2 disabled:opacity-40">Suivant</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
