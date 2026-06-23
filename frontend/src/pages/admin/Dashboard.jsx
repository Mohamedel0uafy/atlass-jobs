import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Users, Building2, Calendar, Briefcase, Clock } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({
    total_candidates: 0,
    total_enterprises: 0,
    pending_candidate_requests: 0,
    pending_company_requests: 0,
    total_interviews: 0,
    active_job_offers: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardStats()
  }, [])

  const fetchDashboardStats = async () => {
    try {
      const response = await api.get('/admin/dashboard')
      setStats(response.data)
    } catch (error) {
      toast.error('Failed to load dashboard statistics')
    } finally {
      setLoading(false)
    }
  }

  const StatCard = ({ icon: Icon, title, value, subtitle, color, link }) => (
    <div
      onClick={() => link && navigate(link)}
      className={`card p-6 ${link ? 'card-hover cursor-pointer' : ''}`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {link && (
          <span className="text-sm text-teal font-medium">View →</span>
        )}
      </div>
      <h3 className="text-3xl font-bold text-navy mb-1">{value}</h3>
      <p className="text-sm font-medium text-text">{title}</p>
      {subtitle && (
        <p className="text-xs text-text-muted mt-1">{subtitle}</p>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Admin Dashboard</h1>
          <p className="text-text-muted">Manage requests and monitor platform activity</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-8 border-b border-border">
          <Link
            to="/admin"
            className="px-6 py-3 font-medium text-blue-primary border-b-2 border-blue-primary"
          >
            Dashboard
          </Link>
          <Link
            to="/admin/candidate-requests"
            className="px-6 py-3 font-medium text-text-muted hover:text-navy transition-colors"
          >
            Candidate Requests
            {stats.pending_candidate_requests > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-warning text-white rounded-full">
                {stats.pending_candidate_requests}
              </span>
            )}
          </Link>
          <Link
            to="/admin/company-requests"
            className="px-6 py-3 font-medium text-text-muted hover:text-navy transition-colors"
          >
            Company Requests
            {stats.pending_company_requests > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-warning text-white rounded-full">
                {stats.pending_company_requests}
              </span>
            )}
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal"></div>
          </div>
        ) : (
          <>
            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <StatCard
                icon={Users}
                title="Total Candidates"
                value={stats.total_candidates}
                color="bg-blue-primary"
                link="/admin/candidates"
              />
              <StatCard
                icon={Building2}
                title="Total Enterprises"
                value={stats.total_enterprises}
                color="bg-teal"
                link="/admin/enterprises"
              />
              <StatCard
                icon={Clock}
                title="Pending Candidate Requests"
                value={stats.pending_candidate_requests}
                subtitle="Approved by staff, awaiting your review"
                color="bg-warning"
                link="/admin/candidate-requests"
              />
              <StatCard
                icon={Building2}
                title="Pending Company Requests"
                value={stats.pending_company_requests}
                subtitle="Awaiting approval"
                color="bg-interview"
                link="/admin/company-requests"
              />
              <StatCard
                icon={Calendar}
                title="Tous les entretiens"
                value={stats.total_interviews}
                color="bg-success"
                link="/admin/interviews"
              />
              <StatCard
                icon={Briefcase}
                title="Offres d'emploi"
                value={stats.active_job_offers}
                subtitle="Voir toutes les offres"
                color="bg-teal-light"
                link="/admin/job-offers"
              />
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-navy mb-4">Quick Actions</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/admin/candidate-requests"
                  className="btn-primary text-center"
                >
                  Review Candidates
                </Link>
                <Link
                  to="/admin/company-requests"
                  className="btn-outline text-center"
                >
                  Review Companies
                </Link>
                <Link
                  to="/admin/staff"
                  className="btn-outline text-center"
                >
                  Manage Staff
                </Link>
              </div>
            </div>

            {/* Info Box */}
            <div className="card p-6 mt-6 bg-blue-primary/5 border-blue-primary">
              <h3 className="text-lg font-semibold text-navy mb-2">Admin Workflow</h3>
              <p className="text-text-muted mb-3">
                You review requests that have been approved by staff members. Staff filters out inappropriate 
                content, spam, and low-quality submissions before they reach you.
              </p>
              <div className="space-y-2 text-sm text-text-muted">
                <p><strong className="text-navy">Candidate Requests:</strong> Review applications, approve candidates, schedule interviews, or delete if not suitable.</p>
                <p><strong className="text-navy">Company Requests:</strong> Review company profiles and approve or reject their registration.</p>
                <p><strong className="text-navy">Interview Management:</strong> Schedule new interviews or modify existing interview dates as needed.</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
