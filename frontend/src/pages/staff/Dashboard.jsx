import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FileText, Video, Image, Flag, Activity } from 'lucide-react'
import Navbar from '../../components/ui/Navbar'
import api from '../../api/axios'
import toast from 'react-hot-toast'

export default function StaffDashboard() {
  const [stats, setStats] = useState({
    cvQueue: 0,
    videoQueue: 0,
    photoQueue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [cvRes, videoRes, photoRes] = await Promise.all([
        api.get('/staff/cv-queue?per_page=1'),
        api.get('/staff/video-queue?per_page=1'),
        api.get('/staff/photo-queue?per_page=1'),
      ])

      setStats({
        cvQueue: cvRes.data.total || 0,
        videoQueue: videoRes.data.total || 0,
        photoQueue: photoRes.data.total || 0,
      })
    } catch (error) {
      toast.error('Failed to load statistics')
    } finally {
      setLoading(false)
    }
  }

  const QueueCard = ({ icon: Icon, title, count, link, color }) => (
    <Link
      to={link}
      className="card card-hover p-6 flex items-center gap-4"
    >
      <div className={`w-16 h-16 rounded-lg ${color} flex items-center justify-center`}>
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-navy">{title}</h3>
        <p className="text-3xl font-bold text-teal mt-1">{count}</p>
        <p className="text-sm text-text-muted mt-1">Pending review</p>
      </div>
    </Link>
  )

  return (
    <div className="min-h-screen bg-bg">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Staff Dashboard</h1>
          <p className="text-text-muted">Review and moderate content submissions</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-teal"></div>
          </div>
        ) : (
          <>
            {/* Queue Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <QueueCard
                icon={FileText}
                title="CV Queue"
                count={stats.cvQueue}
                link="/staff/cv-queue"
                color="bg-blue-primary"
              />
              <QueueCard
                icon={Video}
                title="Video Queue"
                count={stats.videoQueue}
                link="/staff/video-queue"
                color="bg-interview"
              />
              <QueueCard
                icon={Image}
                title="Photo Queue"
                count={stats.photoQueue}
                link="/staff/photo-queue"
                color="bg-teal"
              />
            </div>

            {/* Additional Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link
                to="/staff/flags"
                className="card card-hover p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-warning/10 flex items-center justify-center">
                  <Flag className="w-6 h-6 text-warning" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy">Spam & Flags</h3>
                  <p className="text-sm text-text-muted">Manage flagged content</p>
                </div>
              </Link>

              <Link
                to="/staff/activity-log"
                className="card card-hover p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-success/10 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-success" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy">Activity Log</h3>
                  <p className="text-sm text-text-muted">View your review history</p>
                </div>
              </Link>
            </div>

            {/* Instructions */}
            <div className="card p-6 mt-8">
              <h2 className="text-xl font-semibold text-navy mb-4">Review Guidelines</h2>
              <div className="space-y-3 text-text-muted">
                <p>
                  <strong className="text-navy">✓ Approve:</strong> Content that is appropriate, relevant, and meets quality standards. 
                  Approved content will be sent to the admin queue for final review.
                </p>
                <p>
                  <strong className="text-error">✗ Delete:</strong> Content that contains:
                </p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Offensive or inappropriate images</li>
                  <li>Spam or irrelevant content</li>
                  <li>Fake or misleading information</li>
                  <li>Blank or corrupted files</li>
                </ul>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
