import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Building2, Mail, MapPin, Globe, Briefcase, ChevronLeft } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function AdminEnterprises() {
  const [enterprises, setEnterprises] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [meta, setMeta] = useState(null)

  useEffect(() => {
    fetchEnterprises()
  }, [page])

  const fetchEnterprises = async () => {
    try {
      const res = await api.get(`/admin/enterprises?page=${page}`)
      setEnterprises(res.data.data)
      setMeta(res.data)
    } catch {
      toast.error('Failed to load enterprises')
    } finally {
      setLoading(false)
    }
  }

  const statusColor = (status) => {
    if (status === 'approved') return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    if (status === 'rejected') return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
    return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link to="/admin" className="text-text-muted hover:text-navy dark:hover:text-white transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <h1 className="text-2xl font-bold text-navy dark:text-white">All Enterprises</h1>
          {meta && <span className="text-sm text-text-muted">({meta.total} total)</span>}
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-teal"></div>
          </div>
        ) : enterprises.length === 0 ? (
          <div className="card p-12 text-center">
            <Building2 className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">No enterprises registered yet.</p>
          </div>
        ) : (
          <>
            <div className="grid gap-4">
              {enterprises.map((enterprise) => (
                <div key={enterprise.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
                        <Building2 className="w-6 h-6 text-teal" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-navy dark:text-white text-lg">
                          {enterprise.company?.company_name || enterprise.name}
                        </h3>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                          <span className="flex items-center gap-1 text-sm text-text-muted">
                            <Mail className="w-3.5 h-3.5" />{enterprise.email}
                          </span>
                          {enterprise.company?.city && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <MapPin className="w-3.5 h-3.5" />{enterprise.company.city}
                            </span>
                          )}
                          {enterprise.company?.website && (
                            <span className="flex items-center gap-1 text-sm text-text-muted">
                              <Globe className="w-3.5 h-3.5" />{enterprise.company.website}
                            </span>
                          )}
                        </div>
                        {enterprise.company?.sector && (
                          <span className="inline-block mt-2 px-2 py-0.5 bg-teal/10 text-teal text-xs rounded-full">
                            {enterprise.company.sector}
                          </span>
                        )}
                        {enterprise.company?.description && (
                          <p className="text-sm text-text-muted mt-2 line-clamp-2">
                            {enterprise.company.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="flex items-center gap-1 text-sm text-text-muted justify-end">
                        <Briefcase className="w-4 h-4" />
                        <span>{enterprise.job_offers_count} job offer{enterprise.job_offers_count !== 1 ? 's' : ''}</span>
                      </div>
                      <p className="text-xs text-text-muted mt-1">
                        Joined {new Date(enterprise.created_at).toLocaleDateString()}
                      </p>
                      {enterprise.company && (
                        <span className={`inline-block mt-2 px-2 py-0.5 text-xs rounded-full capitalize ${statusColor(enterprise.company.approval_status)}`}>
                          {enterprise.company.approval_status || 'No company'}
                        </span>
                      )}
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
