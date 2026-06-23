import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { User, FileText, CheckCircle, Trash2, Calendar, ChevronLeft, Clock } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function CandidateRequests() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(null)
  const [showSchedule, setShowSchedule] = useState(null)
  const [scheduleData, setScheduleData] = useState({ scheduled_at: '', location: '', notes: '' })
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState(null)

  useEffect(() => { fetchRequests() }, [page])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/admin/candidate-requests?page=${page}`)
      setApplications(res.data.data)
      setMeta(res.data)
    } catch {
      toast.error('Failed to load candidate requests')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id) => {
    setProcessing(id)
    try {
      await api.post(`/admin/candidate-requests/${id}/approve`)
      toast.success('Candidate approved!')
      setApplications(prev => prev.filter(a => a.id !== id))
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to approve')
    } finally {
      setProcessing(null)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this application?')) return
    setProcessing(id)
    try {
      await api.delete(`/admin/candidate-requests/${id}`)
      toast.success('Application deleted')
      setApplications(prev => prev.filter(a => a.id !== id))
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to delete')
    } finally {
      setProcessing(null)
    }
  }

  const handleSchedule = async (id) => {
    if (!scheduleData.scheduled_at) { toast.error('Please select a date'); return }
    setProcessing(id)
    try {
      await api.post(`/admin/candidate-requests/${id}/schedule-interview`, scheduleData)
      toast.success('Interview scheduled!')
      setShowSchedule(null)
      fetchRequests()
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to schedule')
    } finally {
      setProcessing(null)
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
          <h1 className="text-2xl font-bold text-navy dark:text-white">Candidate Requests</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} pending)</span>}
        </div>

        <div className="card p-4 mb-6 bg-blue-primary/5 border-l-4 border-blue-primary">
          <p className="text-sm text-text-muted">
            These applications have been reviewed and approved by staff. Review them and either approve, schedule an interview, or delete.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : applications.length === 0 ? (
          <div className="card p-12 text-center">
            <Clock className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No pending candidate requests.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {applications.map((app) => (
                <div key={app.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    {/* Candidate info */}
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-blue-primary/10 flex items-center justify-center flex-shrink-0">
                        <User className="w-5 h-5 text-blue-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white">
                          {app.user?.name}
                        </h3>
                        <p className="text-sm text-text-muted">{app.user?.email}</p>
                        {app.job_offer && (
                          <p className="text-sm text-teal mt-1">
                            Applied for: <span className="font-medium">{app.job_offer.title}</span>
                          </p>
                        )}
                        {app.cover_letter && (
                          <p className="text-sm text-text-muted mt-2 line-clamp-2 max-w-lg">
                            "{app.cover_letter}"
                          </p>
                        )}
                        <div className="flex gap-3 mt-2">
                          {app.cv_file && (
                            <span className="flex items-center gap-1 text-xs text-text-muted">
                              <FileText className="w-3.5 h-3.5" /> CV attached
                            </span>
                          )}
                          <span className="text-xs text-text-muted">
                            Submitted {new Date(app.created_at).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleApprove(app.id)}
                        disabled={processing === app.id}
                        className="flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => setShowSchedule(showSchedule === app.id ? null : app.id)}
                        disabled={processing === app.id}
                        className="flex items-center gap-1.5 px-4 py-2 bg-blue-primary hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Calendar className="w-4 h-4" />
                        Schedule Interview
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        disabled={processing === app.id}
                        className="flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Delete
                      </button>
                    </div>
                  </div>

                  {/* Schedule form */}
                  {showSchedule === app.id && (
                    <div className="mt-4 pt-4 border-t border-border dark:border-gray-700">
                      <h4 className="font-medium text-navy dark:text-white mb-3">Schedule Interview</h4>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-text-muted mb-1">Date & Time *</label>
                          <input
                            type="datetime-local"
                            value={scheduleData.scheduled_at}
                            onChange={e => setScheduleData(d => ({ ...d, scheduled_at: e.target.value }))}
                            className="input text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-text-muted mb-1">Location</label>
                          <input
                            type="text"
                            placeholder="Office / Online"
                            value={scheduleData.location}
                            onChange={e => setScheduleData(d => ({ ...d, location: e.target.value }))}
                            className="input text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-text-muted mb-1">Notes</label>
                          <input
                            type="text"
                            placeholder="Optional notes"
                            value={scheduleData.notes}
                            onChange={e => setScheduleData(d => ({ ...d, notes: e.target.value }))}
                            className="input text-sm"
                          />
                        </div>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button
                          onClick={() => handleSchedule(app.id)}
                          disabled={processing === app.id}
                          className="btn-primary text-sm px-4 py-2"
                        >
                          Confirm Schedule
                        </button>
                        <button
                          onClick={() => setShowSchedule(null)}
                          className="btn-outline text-sm px-4 py-2"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {meta && meta.last_page > 1 && (
              <div className="flex justify-center gap-2 mt-6">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="btn-outline px-4 py-2 disabled:opacity-40">Previous</button>
                <span className="px-4 py-2 text-text-muted text-sm">Page {meta.current_page} of {meta.last_page}</span>
                <button onClick={() => setPage(p => Math.min(meta.last_page, p + 1))} disabled={page === meta.last_page} className="btn-outline px-4 py-2 disabled:opacity-40">Next</button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
