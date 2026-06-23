import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Clock, CheckCircle, XCircle, Calendar } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import { useLanguageStore } from '../../store/languageStore'
import toast from 'react-hot-toast'

export default function Applications() {
  const { t } = useLanguageStore()
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)

  const STATUS_STYLES = {
    pending:            { label: t('statusPending'),           color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', icon: Clock },
    staff_approved:     { label: t('statusUnderReview'),       color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', icon: Clock },
    admin_approved:     { label: t('statusApproved'),          color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', icon: CheckCircle },
    interview_scheduled:{ label: t('statusInterviewScheduled'),color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400', icon: Calendar },
    accepted:           { label: t('statusAccepted'),          color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', icon: CheckCircle },
    rejected:           { label: t('statusRejected'),          color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', icon: XCircle },
  }

  useEffect(() => { fetchApplications() }, [])

  const fetchApplications = async () => {
    try {
      const response = await api.get('/candidate/applications')
      setApplications(response.data.data || [])
    } catch {
      toast.error(t('error'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-navy dark:text-white">{t('myApplicationsTitle')}</h1>
          <Link to="/jobs" className="btn-primary">{t('browseJobsBtn')}</Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal"></div>
          </div>
        ) : applications.length === 0 ? (
          <div className="card p-12 text-center">
            <FileText className="w-16 h-16 text-text-muted dark:text-gray-600 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-navy dark:text-white mb-2">{t('noApplications')}</h2>
            <p className="text-text-muted dark:text-gray-400 mb-6">{t('noApplicationsDesc')}</p>
            <Link to="/jobs" className="btn-primary">{t('browseJobsBtn')}</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => {
              const status = STATUS_STYLES[app.status] || STATUS_STYLES.pending
              const StatusIcon = status.icon
              return (
                <div key={app.id} className="card p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-navy dark:text-white">
                        {app.job_offer?.title || t('jobOffers')}
                      </h3>
                      <p className="text-text-muted dark:text-gray-400 text-sm mt-1">
                        {t('appliedOn')} {new Date(app.created_at).toLocaleDateString()}
                      </p>
                      {app.interview?.scheduled_at && (
                        <p className="text-purple-600 dark:text-purple-400 text-sm mt-1">
                          {t('interview')}: {new Date(app.interview.scheduled_at).toLocaleString()}
                        </p>
                      )}
                    </div>
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                      <StatusIcon className="w-3.5 h-3.5" />
                      {status.label}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
