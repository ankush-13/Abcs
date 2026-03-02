import { ExternalLink, FileText, Users, Heart, Baby, Eye } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export function GovernmentSchemes() {
  const { t } = useLanguage();

  const schemes = [
    {
      id: 'S001',
      name: 'Ayushman Bharat',
      description: 'Pradhan Mantri Jan Arogya Yojana provides health insurance coverage up to ₹5 lakhs per family per year.',
      eligibility: [
        'BPL families',
        'RSBY beneficiaries',
        'Families with no adult member aged 16-59',
        'Households with disabled members',
      ],
      benefits: [
        'Free treatment in empanelled hospitals',
        'Coverage up to ₹5 lakh per family annually',
        'Covers pre and post-hospitalization expenses',
        'Cashless and paperless treatment',
      ],
      howToApply: 'Visit nearest Common Service Center (CSC) or Ayushman Mitra with Aadhaar card',
      contact: '14555',
      icon: Heart,
      color: 'from-red-500 to-pink-600',
    },
    {
      id: 'S002',
      name: 'Janani Suraksha Yojana (JSY)',
      description: 'Safe motherhood intervention scheme for pregnant women by promoting institutional delivery.',
      eligibility: [
        'All pregnant women',
        'Priority for BPL families',
        'Women in rural and urban areas',
      ],
      benefits: [
        'Cash assistance for institutional delivery',
        'Free delivery in government hospitals',
        'Post-natal care support',
        '₹1400 for rural and ₹1000 for urban areas',
      ],
      howToApply: 'Register at nearest Anganwadi Center or Primary Health Center',
      contact: '1800-180-1104',
      icon: Baby,
      color: 'from-pink-500 to-purple-600',
    },
    {
      id: 'S003',
      name: 'Rashtriya Swasthya Bima Yojana (RSBY)',
      description: 'Health insurance scheme providing financial protection to below poverty line families.',
      eligibility: [
        'BPL families',
        'Unorganized sector workers',
        'Annual family income below threshold',
      ],
      benefits: [
        'Insurance coverage up to ₹30,000',
        'Cashless hospitalization',
        'Coverage for 5 family members',
        'Pre-existing disease coverage',
      ],
      howToApply: 'Enroll through Smart Card at enrollment station with BPL card',
      contact: '1800-345-1235',
      icon: Users,
      color: 'from-blue-500 to-cyan-600',
    },
    {
      id: 'S004',
      name: 'National Program for Control of Blindness (NPCB)',
      description: 'Program to reduce prevalence of blindness through eye care services.',
      eligibility: [
        'All citizens',
        'Priority for rural and economically weaker sections',
        'Cataract patients',
      ],
      benefits: [
        'Free cataract surgery',
        'Free eye screening camps',
        'Free spectacles for school children',
        'Treatment for other eye diseases',
      ],
      howToApply: 'Visit district eye hospital or mobile eye units during health camps',
      contact: '011-23061175',
      icon: Eye,
      color: 'from-green-500 to-emerald-600',
    },
    {
      id: 'S005',
      name: 'Mission Indradhanush',
      description: 'Immunization program to ensure full vaccination coverage for all children.',
      eligibility: [
        'Children up to 2 years',
        'Pregnant women',
        'Unvaccinated or partially vaccinated children',
      ],
      benefits: [
        'Free vaccination against 12 diseases',
        'Vaccination at doorstep',
        'Regular follow-up',
        'Vaccination card',
      ],
      howToApply: 'Visit nearest Anganwadi or Primary Health Center',
      contact: '1800-180-1104',
      icon: FileText,
      color: 'from-orange-500 to-yellow-600',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('govSchemes')}</h1>
        <p className="text-gray-600">Explore government health schemes and benefits available for you</p>
      </div>

      {/* Info Banner */}
      <div className="bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-200 rounded-xl p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">How to Apply for Schemes?</h3>
        <ol className="list-decimal list-inside space-y-1 text-gray-700">
          <li>Check eligibility criteria for each scheme</li>
          <li>Prepare required documents (Aadhaar, BPL card, etc.)</li>
          <li>Visit the specified enrollment center or helpline</li>
          <li>Complete registration and receive benefits</li>
        </ol>
      </div>

      {/* Schemes Grid */}
      <div className="space-y-6">
        {schemes.map((scheme) => {
          const Icon = scheme.icon;
          return (
            <div
              key={scheme.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow"
            >
              <div className={`h-2 bg-gradient-to-r ${scheme.color}`}></div>
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${scheme.color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{scheme.name}</h3>
                      <p className="text-gray-600">{scheme.description}</p>
                    </div>
                  </div>
                </div>

                {/* Content Grid */}
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  {/* Eligibility */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                      Eligibility Criteria
                    </h4>
                    <ul className="space-y-2">
                      {scheme.eligibility.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-green-600 font-bold mt-1">✓</span>
                          <span className="text-gray-700 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div>
                    <h4 className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wide">
                      Key Benefits
                    </h4>
                    <ul className="space-y-2">
                      {scheme.benefits.map((item, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <span className="text-blue-600 font-bold mt-1">•</span>
                          <span className="text-gray-700 text-sm">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* How to Apply */}
                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h4 className="text-sm font-semibold text-gray-700 mb-2">How to Apply</h4>
                  <p className="text-gray-700 text-sm">{scheme.howToApply}</p>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <a
                    href={`tel:${scheme.contact}`}
                    className="flex items-center space-x-2 px-5 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                  >
                    <span>📞</span>
                    <span>Call {scheme.contact}</span>
                  </a>
                  <button className="flex items-center space-x-2 px-5 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors font-medium">
                    <ExternalLink className="w-4 h-4" />
                    <span>Learn More</span>
                  </button>
                  <button className="flex items-center space-x-2 px-5 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                    <FileText className="w-4 h-4" />
                    <span>Download Form</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Help Section */}
      <div className="mt-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-white text-center">
        <h3 className="text-2xl font-bold mb-3">Need Help with Applications?</h3>
        <p className="mb-6 opacity-90">
          Visit your nearest Common Service Center (CSC) or contact the helpline numbers provided above
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <div className="bg-white/20 backdrop-blur-lg rounded-lg px-6 py-3">
            <p className="text-sm opacity-80">National Helpline</p>
            <p className="text-xl font-bold">1800-180-1104</p>
          </div>
          <div className="bg-white/20 backdrop-blur-lg rounded-lg px-6 py-3">
            <p className="text-sm opacity-80">Ayushman Bharat</p>
            <p className="text-xl font-bold">14555</p>
          </div>
        </div>
      </div>
    </div>
  );
}
