import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { User, Mail, Phone, MapPin, Briefcase, ChevronLeft } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function AdminCandidates() {
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState(null)

  useEffect(() => {
    fetchCandidates()
  }, [page])

  const fetchCandidates = async () => {
    try {
      const res = await api.get(`/admin/candidates?page=${page}`)
      setCandidates(res.data.data)
      setMeta(res.data)
    } catch {
      toast.error('Failed to load candidates')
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
          <h1 className="text-2xl font-bold text-navy dark:text-white">All Candidates</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} total)</span>}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : candidates.length === 0 ? (
          <div className="card p-12 text-center">
            <User className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No candidates registered yet.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-4">
              {candidates.map((candidate) => (
                <div key={candidate.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-blue-primary/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-6 h-6 text-blue-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white text-lg">
                          {candidate.profile?.full_name || candidate.name}
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                          <span className="flex items-center gap-1 text-sm text-text-muted">
                            <Mail className="w-3.5 h-3.5" />{candidate.email}
                          </span>
                          {candidate.profile?.phone && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Phone className="w-3.5 h-3.5" />{candidate.profile.phone}
                            </span>
                          )}
                          {candidate.profile?.city && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <MapPin className="w-3.5 h-3.5" />{candidate.profile.city}
                            </span>
                          )}
                        </div>
                        {candidate.profile?.category && (
                          <span className="inline-block mt-2 px-2 py-0.5 bg-teal/10 text-teal text-xs rounded-full">
                            {candidate.profile.category.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center gap-1 text-sm text-text-muted justify-end">
                        <Briefcase className="w-4 h-4" />
                        <span>{candidate.applications_count} application{candidate.applications_count !== 1 ? 's' : ''}</span>
                      </div>
                      <p className="text-xs text-text-muted mt-1">
                        Joined {new Date(candidate.created_at).toLocaleDateString()}
                      </p>
                      <span className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full ${
                        candidate.is_active
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                      }`}>
                        {candidate.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>

                  {/* Skills */}
                  {candidate.profile?.skills?.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-border dark:border-gray-700">
                      <div className="flex flex-wrap gap-2">
                        {candidate.profile.skills.slice(0, 6).map((skill, i) => (
                          <span key={i} className="px-2 py-0.5 bg-bg dark:bg-gray-800 text-text-muted text-xs rounded">
                            {skill}
                          </span>
                        ))}
                        {candidate.profile.skills.length > 6 && (
                          <span className="text-xs text-text-muted">+{candidate.profile.skills.length - 6} more</span>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Pagination */}
            {meta && meta.last_page > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <button
                  onClick={() => setPage(p => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="btn-outline px-4 py-2 disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-4 py-2 text-text-muted text-sm">
                  Page {meta.current_page} of {meta.last_page}
                </span>
                <button
                  onClick={() => setPage(p => Math.min(meta.last_page, p + 1))}
                  disabled={page === meta.last_page}
                  className="btn-outline px-4 py-2 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
