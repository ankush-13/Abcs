import { Video, Play, ExternalLink, Search } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "../../context/LanguageContext";

export function HealthVideos() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'Disease Prevention', 'Hygiene', 'Nutrition', 'Vaccination', 'First Aid', 'Maternal Health'];

  // Mock video data
  const videos = [
    {
      id: 'V001',
      title: 'Hand Washing Techniques for Disease Prevention',
      description: 'Learn proper hand washing methods to prevent infectious diseases',
      category: 'Hygiene',
      duration: '5:30',
      thumbnail: 'hygiene',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Marathi'],
    },
    {
      id: 'V002',
      title: 'Understanding COVID-19 Symptoms and Prevention',
      description: 'Complete guide on COVID-19 symptoms, testing, and preventive measures',
      category: 'Disease Prevention',
      duration: '10:15',
      thumbnail: 'disease-prevention',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Tamil', 'Gujarati'],
    },
    {
      id: 'V003',
      title: 'Importance of Child Vaccination',
      description: 'Why vaccination is crucial for children and the vaccination schedule',
      category: 'Vaccination',
      duration: '8:45',
      thumbnail: 'vaccination',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Marathi'],
    },
    {
      id: 'V004',
      title: 'Nutritious Diet for Healthy Living',
      description: 'Understanding balanced diet and nutritional requirements for different age groups',
      category: 'Nutrition',
      duration: '12:20',
      thumbnail: 'nutrition',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Tamil'],
    },
    {
      id: 'V005',
      title: 'First Aid for Common Emergencies',
      description: 'Basic first aid techniques everyone should know',
      category: 'First Aid',
      duration: '15:00',
      thumbnail: 'first-aid',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Gujarati', 'Marathi'],
    },
    {
      id: 'V006',
      title: 'Maternal and Child Health Care',
      description: 'Essential care during pregnancy and after childbirth',
      category: 'Maternal Health',
      duration: '18:30',
      thumbnail: 'maternal-health',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Tamil', 'Marathi'],
    },
    {
      id: 'V007',
      title: 'Dengue Prevention and Control',
      description: 'How to prevent dengue fever and control mosquito breeding',
      category: 'Disease Prevention',
      duration: '7:45',
      thumbnail: 'disease-prevention',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Marathi'],
    },
    {
      id: 'V008',
      title: 'Safe Drinking Water and Sanitation',
      description: 'Importance of clean water and proper sanitation practices',
      category: 'Hygiene',
      duration: '9:00',
      thumbnail: 'hygiene',
      videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      language: ['English', 'Hindi', 'Tamil', 'Gujarati'],
    },
  ];

  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         video.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || video.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryColor = (category) => {
    const colors = {
      'Disease Prevention': 'from-red-500 to-pink-600',
      'Hygiene': 'from-blue-500 to-cyan-600',
      'Nutrition': 'from-green-500 to-emerald-600',
      'Vaccination': 'from-purple-500 to-indigo-600',
      'First Aid': 'from-orange-500 to-red-600',
      'Maternal Health': 'from-pink-500 to-rose-600',
    };
    return colors[category] || 'from-gray-500 to-gray-600';
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('healthVideos')}</h1>
        <p className="text-gray-600">Educational videos to help you stay healthy and informed</p>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search videos..."
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Category Filter */}
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Category Chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
            }`}
          >
            {category === 'all' ? 'All' : category}
          </button>
        ))}
      </div>

      {/* Videos Grid */}
      {filteredVideos.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Video className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-600 mb-2">No Videos Found</h3>
          <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group"
            >
              {/* Thumbnail */}
              <div className="relative h-48 bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-30 transition-opacity"></div>
                <div className={`w-20 h-20 bg-gradient-to-br ${getCategoryColor(video.category)} rounded-full flex items-center justify-center`}>
                  <Video className="w-10 h-10 text-white" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                    <Play className="w-8 h-8 text-blue-600 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                  {video.duration}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="mb-3">
                  <span className={`inline-block px-3 py-1 bg-gradient-to-r ${getCategoryColor(video.category)} text-white text-xs font-medium rounded-full`}>
                    {video.category}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2 line-clamp-2">
                  {video.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {video.description}
                </p>

                {/* Languages */}
                <div className="mb-4">
                  <p className="text-xs text-gray-500 mb-1">Available in:</p>
                  <div className="flex flex-wrap gap-1">
                    {video.language.map((lang, index) => (
                      <span key={index} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Button */}
                <a
                  href={video.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center space-x-2 w-full py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all font-medium"
                >
                  <Play className="w-4 h-4" />
                  <span>Watch Now</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Info Banner */}
      <div className="mt-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-xl p-8 text-white">
        <h3 className="text-2xl font-bold mb-3">Stay Informed, Stay Healthy</h3>
        <p className="mb-4 opacity-90">
          These educational videos are created by health experts and government organizations to help you make informed decisions about your health and well-being.
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4 text-center">
            <p className="text-3xl font-bold mb-1">{videos.length}+</p>
            <p className="text-sm opacity-90">Health Videos</p>
          </div>
          <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4 text-center">
            <p className="text-3xl font-bold mb-1">5+</p>
            <p className="text-sm opacity-90">Languages</p>
          </div>
          <div className="bg-white/20 backdrop-blur-lg rounded-lg p-4 text-center">
            <p className="text-3xl font-bold mb-1">6</p>
            <p className="text-sm opacity-90">Categories</p>
          </div>
        </div>
      </div>
    </div>
  );
}
