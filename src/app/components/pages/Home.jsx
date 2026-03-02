import { Link } from "react-router";
import { FileText, Heart, MapPin, FileCheck, Video, TrendingUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export function Home() {
  const { t } = useLanguage();

  const features = [
    {
      icon: FileText,
      title: t('reportSymptoms'),
      description: 'Report disease symptoms and get immediate assistance',
      link: '/create-case',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: Heart,
      title: t('viewRecords'),
      description: 'Access and manage your health records',
      link: '/health-records',
      color: 'from-red-500 to-pink-600',
    },
    {
      icon: MapPin,
      title: t('findCamps'),
      description: 'Locate government health camps near you',
      link: '/nearby-camps',
      color: 'from-green-500 to-emerald-600',
    },
    {
      icon: FileCheck,
      title: t('exploreSchemes'),
      description: 'Discover government health schemes and benefits',
      link: '/government-schemes',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Video,
      title: 'Health Awareness',
      description: 'Watch educational videos about health and hygiene',
      link: '/health-videos',
      color: 'from-orange-500 to-red-600',
    },
    {
      icon: TrendingUp,
      title: 'Disease Surveillance',
      description: 'Real-time disease monitoring and alerts',
      link: '/',
      color: 'from-teal-500 to-cyan-600',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-8">
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
          {t('welcome')}
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          {t('welcomeSubtitle')}
        </p>
        <div className="pt-4">
          <Link
            to="/create-case"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-full hover:shadow-2xl transition-all font-semibold text-lg"
          >
            <FileText className="w-6 h-6" />
            <span>{t('reportSymptoms')}</span>
          </Link>
        </div>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-blue-500">
          <div className="text-4xl font-bold text-blue-600">1000+</div>
          <div className="text-gray-600 mt-2">Cases Reported</div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-green-500">
          <div className="text-4xl font-bold text-green-600">50+</div>
          <div className="text-gray-600 mt-2">Health Camps</div>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-t-4 border-purple-500">
          <div className="text-4xl font-bold text-purple-600">25+</div>
          <div className="text-gray-600 mt-2">Government Schemes</div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Link
              key={index}
              to={feature.link}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all p-6 group"
            >
              <div className={`w-14 h-14 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Information Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl shadow-xl p-8 text-white">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-4">Why Aarogyam?</h2>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <span className="text-2xl">✓</span>
                <span>Real-time disease surveillance and monitoring</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-2xl">✓</span>
                <span>AI-powered symptom analysis with Google Gemini</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-2xl">✓</span>
                <span>Multilingual support for better accessibility</span>
              </li>
              <li className="flex items-start space-x-2">
                <span className="text-2xl">✓</span>
                <span>Direct connection to government health schemes</span>
              </li>
            </ul>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
            <h3 className="text-2xl font-semibold mb-4">Emergency Helpline</h3>
            <div className="space-y-2 text-lg">
              <p>📞 National Health Helpline: <strong>104</strong></p>
              <p>🚑 Ambulance: <strong>108</strong></p>
              <p>🏥 Emergency: <strong>112</strong></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
