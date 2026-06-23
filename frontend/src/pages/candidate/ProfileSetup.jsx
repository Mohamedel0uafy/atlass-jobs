import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Upload, X, Plus } from 'lucide-react'
import toast from 'react-hot-toast'
import Navbar from '../../components/ui/Navbar'
import { useAuthStore } from '../../store/authStore'
import api from '../../api/axios'

export default function ProfileSetup() {
  const navigate = useNavigate()
  const user = useAuthStore((state) => state.user)
  const [loading, setLoading] = useState(false)
  const [categories, setCategories] = useState([])
  
  const [formData, setFormData] = useState({
    full_name: user?.name || '',
    phone: '',
    city: '',
    date_of_birth: '',
    category_id: '',
    skills: [],
    education: [{ degree: '', school: '', year: '' }],
    work_experience: [{ title: '', company: '', duration: '', description: '' }],
  })
  
  const [cvFile, setCvFile] = useState(null)
  const [videoFile, setVideoFile] = useState(null)
  const [skillInput, setSkillInput] = useState('')

  useEffect(() => {
    fetchCategories()
    fetchProfile()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories')
      setCategories(response.data || [])
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const fetchProfile = async () => {
    try {
      const response = await api.get('/candidate/profile')
      if (response.data) {
        setFormData({
          ...formData,
          ...response.data,
          education: response.data.education || [{ degree: '', school: '', year: '' }],
          work_experience: response.data.work_experience || [{ title: '', company: '', duration: '', description: '' }],
        })
      }
    } catch (error) {
      // Profile doesn't exist yet
      console.log('No profile found, creating new one')
    }
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleCVUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type === 'application/pdf') {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('CV file must be less than 5MB')
        return
      }
      setCvFile(file)
      toast.success('CV selected')
    } else {
      toast.error('Please select a PDF file')
    }
  }

  const handleVideoUpload = (e) => {
    const file = e.target.files[0]
    if (file && file.type.startsWith('video/')) {
      if (file.size > 50 * 1024 * 1024) {
        toast.error('Video file must be less than 50MB')
        return
      }
      setVideoFile(file)
      toast.success('Video selected')
    } else {
      toast.error('Please select a video file')
    }
  }

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()]
      })
      setSkillInput('')
    }
  }

  const removeSkill = (skill) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(s => s !== skill)
    })
  }

  const addEducation = () => {
    setFormData({
      ...formData,
      education: [...formData.education, { degree: '', school: '', year: '' }]
    })
  }

  const removeEducation = (index) => {
    setFormData({
      ...formData,
      education: formData.education.filter((_, i) => i !== index)
    })
  }

  const handleEducationChange = (index, field, value) => {
    const newEducation = [...formData.education]
    newEducation[index][field] = value
    setFormData({ ...formData, education: newEducation })
  }

  const addExperience = () => {
    setFormData({
      ...formData,
      work_experience: [...formData.work_experience, { title: '', company: '', duration: '', description: '' }]
    })
  }

  const removeExperience = (index) => {
    setFormData({
      ...formData,
      work_experience: formData.work_experience.filter((_, i) => i !== index)
    })
  }

  const handleExperienceChange = (index, field, value) => {
    const newExperience = [...formData.work_experience]
    newExperience[index][field] = value
    setFormData({ ...formData, work_experience: newExperience })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Create FormData for file uploads
      const data = new FormData()
      
      // Add all form fields
      Object.keys(formData).forEach(key => {
        if (key === 'skills' || key === 'education' || key === 'work_experience') {
          data.append(key, JSON.stringify(formData[key]))
        } else {
          data.append(key, formData[key])
        }
      })

      // Add files
      if (cvFile) {
        data.append('cv_file', cvFile)
      }
      if (videoFile) {
        data.append('video_cv', videoFile)
      }

      await api.post('/candidate/profile', data, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      })

      toast.success('Profile saved successfully!')
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to save profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg dark:bg-gray-900">
      <Navbar />
      
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-navy dark:text-white mb-2">
            Compléter mon profil
          </h1>
          <p className="text-text-muted dark:text-gray-400 mb-8">
            Remplissez votre profil pour postuler aux offres d'emploi
          </p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Personal Information */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">
                Informations personnelles
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required
                    className="input"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Téléphone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="input"
                    placeholder="+212 6XX-XXXXXX"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Ville *
                  </label>
                  <select
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    required
                    className="input"
                  >
                    <option value="">Sélectionner une ville</option>
                    <option value="Agadir">Agadir</option>
                    <option value="Taroudant">Taroudant</option>
                    <option value="Tiznit">Tiznit</option>
                    <option value="Inezgane">Inezgane</option>
                    <option value="Sidi Melloul">Sidi Melloul</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Date de naissance *
                  </label>
                  <input
                    type="date"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleChange}
                    required
                    className="input"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Catégorie d'emploi *
                  </label>
                  <select
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleChange}
                    required
                    className="input"
                  >
                    <option value="">Sélectionner une catégorie</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* CV Upload */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">
                Documents
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    CV (PDF) *
                  </label>
                  <div className="border-2 border-dashed border-border dark:border-gray-700 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleCVUpload}
                      className="hidden"
                      id="cv-upload"
                    />
                    <label htmlFor="cv-upload" className="cursor-pointer">
                      <Upload className="w-12 h-12 text-text-muted dark:text-gray-400 mx-auto mb-2" />
                      <p className="text-text dark:text-gray-300 mb-1">
                        {cvFile ? cvFile.name : 'Cliquez pour télécharger votre CV'}
                      </p>
                      <p className="text-sm text-text-muted dark:text-gray-400">
                        PDF uniquement, max 5MB
                      </p>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text dark:text-gray-300 mb-2">
                    Vidéo CV (Optionnel)
                  </label>
                  <div className="border-2 border-dashed border-border dark:border-gray-700 rounded-lg p-6 text-center">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      className="hidden"
                      id="video-upload"
                    />
                    <label htmlFor="video-upload" className="cursor-pointer">
                      <Upload className="w-12 h-12 text-text-muted dark:text-gray-400 mx-auto mb-2" />
                      <p className="text-text dark:text-gray-300 mb-1">
                        {videoFile ? videoFile.name : 'Cliquez pour télécharger une vidéo'}
                      </p>
                      <p className="text-sm text-text-muted dark:text-gray-400">
                        MP4, max 50MB
                      </p>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="card p-6">
              <h2 className="text-xl font-bold text-navy dark:text-white mb-4">
                Compétences
              </h2>
              
              <div className="flex gap-2 mb-4">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  placeholder="Ajouter une compétence"
                  className="input flex-1"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="btn-primary"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-2 px-3 py-1 bg-teal/10 dark:bg-teal/20 text-teal rounded-full"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-error"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-navy dark:text-white">
                  Formation
                </h2>
                <button
                  type="button"
                  onClick={addEducation}
                  className="btn-outline"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {formData.education.map((edu, index) => (
                  <div key={index} className="p-4 border border-border dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-medium text-text dark:text-gray-300">
                        Formation {index + 1}
                      </h3>
                      {formData.education.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeEducation(index)}
                          className="text-error hover:text-error/80"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input
                        type="text"
                        placeholder="Diplôme"
                        value={edu.degree}
                        onChange={(e) => handleEducationChange(index, 'degree', e.target.value)}
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="École/Université"
                        value={edu.school}
                        onChange={(e) => handleEducationChange(index, 'school', e.target.value)}
                        className="input"
                      />
                      <input
                        type="number"
                        placeholder="Année"
                        value={edu.year}
                        onChange={(e) => handleEducationChange(index, 'year', e.target.value)}
                        className="input"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Work Experience */}
            <div className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-navy dark:text-white">
                  Expérience professionnelle
                </h2>
                <button
                  type="button"
                  onClick={addExperience}
                  className="btn-outline"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Ajouter
                </button>
              </div>

              <div className="space-y-4">
                {formData.work_experience.map((exp, index) => (
                  <div key={index} className="p-4 border border-border dark:border-gray-700 rounded-lg">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-medium text-text dark:text-gray-300">
                        Expérience {index + 1}
                      </h3>
                      {formData.work_experience.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeExperience(index)}
                          className="text-error hover:text-error/80"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Poste"
                        value={exp.title}
                        onChange={(e) => handleExperienceChange(index, 'title', e.target.value)}
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="Entreprise"
                        value={exp.company}
                        onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                        className="input"
                      />
                      <input
                        type="text"
                        placeholder="Durée (ex: 2 ans)"
                        value={exp.duration}
                        onChange={(e) => handleExperienceChange(index, 'duration', e.target.value)}
                        className="input md:col-span-2"
                      />
                    </div>
                    <textarea
                      placeholder="Description"
                      value={exp.description}
                      onChange={(e) => handleExperienceChange(index, 'description', e.target.value)}
                      className="input min-h-[100px]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={loading}
                className="btn-primary flex-1"
              >
                {loading ? 'Enregistrement...' : 'Enregistrer le profil'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/dashboard')}
                className="btn-outline"
              >
                Annuler
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
