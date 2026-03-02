import { useState } from "react";
import { MapPin, FileText, User, Calendar, AlertCircle, CheckCircle } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useCases } from "../../context/CasesContext";
import { useNavigate } from "react-router";

export function CreateCase() {
  const { t } = useLanguage();
  const { addCase } = useCases();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    symptoms: '',
    duration: '',
    location: '',
    pincode: '',
    contact: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [caseId, setCaseId] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Extract main symptom type from symptoms
    const symptomLower = formData.symptoms.toLowerCase();
    let type = 'General';
    if (symptomLower.includes('fever')) type = 'Fever';
    else if (symptomLower.includes('cough')) type = 'Cough';
    else if (symptomLower.includes('cold')) type = 'Cold';
    else if (symptomLower.includes('headache')) type = 'Headache';
    else if (symptomLower.includes('pain')) type = 'Body Pain';
    else if (symptomLower.includes('vomit') || symptomLower.includes('diarrhea')) type = 'Stomach Issues';
    else if (symptomLower.includes('rash')) type = 'Skin Rash';
    
    // Add case to context
    const id = addCase({
      ...formData,
      type,
    });
    
    setCaseId(id);
    setSubmitted(true);
    
    // Reset form and redirect after 3 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        age: '',
        gender: '',
        symptoms: '',
        duration: '',
        location: '',
        pincode: '',
        contact: '',
      });
      navigate('/health-records');
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const commonSymptoms = [
    'Fever', 'Cough', 'Cold', 'Headache', 'Body Pain',
    'Vomiting', 'Diarrhea', 'Rash', 'Breathing Difficulty', 'Weakness'
  ];

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-green-50 border-2 border-green-500 rounded-2xl p-8 text-center">
          <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-800 mb-2">Case Submitted Successfully!</h2>
          <p className="text-green-700 mb-2">
            Your case has been registered. Health officials will review it and contact you soon.
          </p>
          <p className="text-green-600 font-semibold text-lg">Case ID: #{caseId}</p>
          <p className="text-green-600 text-sm mt-4">Redirecting to Health Records...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('createCase')}</h1>
        <p className="text-gray-600">Report your symptoms and location for disease surveillance</p>
      </div>

      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
        <div className="flex items-start space-x-3">
          <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-semibold">Important Information</p>
            <p>This information will help government officials identify disease-prone areas and provide timely assistance. All data is confidential.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <User className="w-5 h-5 text-blue-600" />
            <span>Personal Information</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Age *
              </label>
              <input
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter age"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Gender *
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Contact Number *
              </label>
              <input
                type="tel"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter contact number"
              />
            </div>
          </div>
        </div>

        {/* Symptoms */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <span>Symptoms</span>
          </h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Common Symptoms (Click to add)
              </label>
              <div className="flex flex-wrap gap-2">
                {commonSymptoms.map((symptom) => (
                  <button
                    key={symptom}
                    type="button"
                    onClick={() => {
                      const current = formData.symptoms;
                      if (current.includes(symptom)) {
                        setFormData({
                          ...formData,
                          symptoms: current.replace(symptom + ', ', '').replace(symptom, ''),
                        });
                      } else {
                        setFormData({
                          ...formData,
                          symptoms: current ? current + ', ' + symptom : symptom,
                        });
                      }
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      formData.symptoms.includes(symptom)
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {symptom}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Describe Your Symptoms *
              </label>
              <textarea
                name="symptoms"
                value={formData.symptoms}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Describe your symptoms in detail..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Symptom Duration *</span>
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select duration</option>
                <option value="1-2 days">1-2 days</option>
                <option value="3-5 days">3-5 days</option>
                <option value="1 week">1 week</option>
                <option value="2 weeks">2 weeks</option>
                <option value="more than 2 weeks">More than 2 weeks</option>
              </select>
            </div>
          </div>
        </div>

        {/* Location */}
        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-blue-600" />
            <span>{t('location')}</span>
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Area/Village *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your area or village"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pincode *
              </label>
              <input
                type="text"
                name="pincode"
                value={formData.pincode}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter pincode"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-xl transition-all font-semibold text-lg"
        >
          {t('submit')} Case
        </button>
      </form>
    </div>
  );
}
