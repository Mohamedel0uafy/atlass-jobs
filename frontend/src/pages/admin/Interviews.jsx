import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, MapPin, User, ChevronLeft, Filter } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

const FILTERS = [
  { value: 'all',        label: 'Tous' },
  { value: 'this_week',  label: 'Cette semaine' },
  { value: 'this_month', label: 'Ce mois' },
  { value: 'this_year',  label: 'Cette année' },
  { value: 'custom',     label: 'Date précise' },
]

export default function AdminInterviews() {
  const [interviews, setInterviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [customDate, setCustomDate] = useState('')
  const [meta, setMeta] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [filter, customDate])

  useEffect(() => {
    fetchInterviews()
  }, [filter, customDate, page])

  const fetchInterviews = async () => {
    setLoading(true)
    try {
      const params = { page }
      if (filter !== 'all') params.filter = filter
      if (filter === 'custom' && customDate) params.date = customDate
      const res = await api.get('/admin/interviews', { params })
      setInterviews(res.data.data || [])
      setMeta(res.data)
    } catch {
      toast.error('Erreur lors du chargement des entretiens')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin" className="text-text-muted hover:text-navy dark:hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-navy dark:text-white">Tous les entretiens</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} au total)</span>}
        </div>

        {/* Filters */}
        <div className="card p-4 mb-6 flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-text-muted" />
          {FILTERS.map(f => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                filter === f.value
                  ? 'bg-blue-primary text-white'
                  : 'bg-bg dark:bg-gray-800 text-text-muted hover:text-navy dark:hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
          {filter === 'custom' && (
            <input
              type="date"
              value={customDate}
              onChange={e => setCustomDate(e.target.value)}
              className="input text-sm py-1.5 w-auto"
            />
          )}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : interviews.length === 0 ? (
          <div className="card p-12 text-center">
            <Calendar className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">Aucun entretien trouvé pour cette période.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {interviews.map(interview => (
                <div key={interview.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-primary/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-blue-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white">
                          {interview.application?.user?.name}
                        </h3>
                        <p className="text-sm text-text-muted">{interview.application?.user?.email}</p>
                        {interview.application?.job_offer && (
                          <p className="text-sm text-teal mt-0.5">
                            Poste : {interview.application.job_offer.title}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-navy dark:text-white font-medium">
                        <Calendar className="w-4 h-4 text-teal" />
                        {new Date(interview.scheduled_at).toLocaleString('fr-FR', {
                          dateStyle: 'full', timeStyle: 'short'
                        })}
                      </div>
                      {interview.location && (
                        <p className="text-sm text-text-muted mt-1 flex items-center gap-1 justify-end">
                          <MapPin className="w-3.5 h-3.5" />{interview.location}
                        </p>
                      )}
                      {interview.notes && (
                        <p className="text-xs text-text-muted mt-1 max-w-xs text-right">{interview.notes}</p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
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
