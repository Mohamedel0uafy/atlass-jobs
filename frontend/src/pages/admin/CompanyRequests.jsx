import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Mail, MapPin, Phone, Globe, CheckCircle, Trash2, ChevronLeft, Clock } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function CompanyRequests() {
  const [companies, setCompanies] = useState([])
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(null)
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState(null)

  useEffect(() => { fetchRequests() }, [page])

  const fetchRequests = async () => {
    setLoading(true)
    try {
      const res = await api.get(`/admin/company-requests?page=${page}`)
      setCompanies(res.data.data)
      setMeta(res.data)
    } catch {
      toast.error('Failed to load company requests')
    } finally {
      setLoading(false)
    }
  }

  const handleApprove = async (id) => {
    setProcessing(id)
    try {
      await api.post(`/admin/company-requests/${id}/approve`)
      toast.success('Company approved!')
      setCompanies(prev => prev.filter(c => c.id !== id))
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to approve')
    } finally {
      setProcessing(null)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this company request?')) return
    setProcessing(id)
    try {
      await api.delete(`/admin/company-requests/${id}`)
      toast.success('Company request deleted')
      setCompanies(prev => prev.filter(c => c.id !== id))
    } catch (e) {
      toast.error(e.response?.data?.message || 'Failed to delete')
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
          <h1 className="text-2xl font-bold text-navy dark:text-white">Company Requests</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} pending)</span>}
        </div>

        <div className="card p-4 mb-6 bg-blue-primary/5 border-l-4 border-blue-primary">
          <p className="text-sm text-text-muted">
            Review company registration requests. Approved companies can post job offers on the platform.
          </p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : companies.length === 0 ? (
          <div className="card p-12 text-center">
            <Clock className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No pending company requests.</p>
          </div>
        ) : (
          <>
            <div className="space-y-4">
              {companies.map((company) => (
                <div key={company.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-teal" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white text-lg">
                          {company.company_name}
                        </h3>
                        {company.sector && (
                          <span className="inline-block px-2 py-0.5 bg-teal/10 text-teal text-xs rounded-full mb-2">
                            {company.sector}
                          </span>
                        )}
                        <div className="flex flex-wrap gap-x-4 gap-y-1">
                          {company.user?.email && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Mail className="w-3.5 h-3.5" />{company.user.email}
                            </span>
                          )}
                          {company.phone && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Phone className="w-3.5 h-3.5" />{company.phone}
                            </span>
                          )}
                          {company.city && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <MapPin className="w-3.5 h-3.5" />{company.city}
                            </span>
                          )}
                          {company.website && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Globe className="w-3.5 h-3.5" />{company.website}
                            </span>
                          )}
                        </div>
                        {company.rc_number && (
                          <p className="text-xs text-text-muted mt-1">RC: {company.rc_number}</p>
                        )}
                        {company.description && (
                          <p className="text-sm text-text-muted mt-2 line-clamp-2 max-w-lg">
                            {company.description}
                          </p>
                        )}
                        <p className="text-xs text-text-muted mt-2">
                          Submitted {new Date(company.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <button
                        onClick={() => handleApprove(company.id)}
                        disabled={processing === company.id}
                        className="flex items-center gap-1.5 px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        <CheckCircle className="w-4 h-4" />
                        Approve
                      </button>
                      <button
                        onClick={() => handleDelete(company.id)}
                        disabled={processing === company.id}
                        className="flex items-center gap-1.5 px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50"
                      >
                        <Trash2 className="w-4 h-4" />
                        Reject
                      </button>
                    </div>
                  </div>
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
