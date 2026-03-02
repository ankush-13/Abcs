import { useState } from "react";
import { MapPin, Calendar, Clock, Phone, Navigation } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

export function NearbyCamps() {
  const { t } = useLanguage();
  const [searchLocation, setSearchLocation] = useState('');

  // Mock camps data
  const camps = [
    {
      id: 'C001',
      name: 'General Health Camp',
      location: 'Dharavi Community Center',
      address: 'Main Road, Dharavi, Mumbai - 400017',
      date: '2026-03-05',
      time: '9:00 AM - 5:00 PM',
      services: ['Free Checkup', 'Medicine Distribution', 'Blood Test', 'Vaccination'],
      contact: '+91 98765 43210',
      distance: '2.3 km',
    },
    {
      id: 'C002',
      name: 'Vaccination Drive',
      location: 'Municipal Health Center',
      address: 'Station Road, Kurla West, Mumbai - 400070',
      date: '2026-03-08',
      time: '10:00 AM - 4:00 PM',
      services: ['COVID-19 Vaccine', 'Child Vaccination', 'Health Screening'],
      contact: '+91 98765 43211',
      distance: '3.1 km',
    },
    {
      id: 'C003',
      name: 'Women & Child Health Camp',
      location: 'Anganwadi Center',
      address: 'Gandhi Nagar, Bandra East, Mumbai - 400051',
      date: '2026-03-10',
      time: '9:00 AM - 3:00 PM',
      services: ['Maternal Care', 'Child Nutrition', 'Family Planning', 'Health Education'],
      contact: '+91 98765 43212',
      distance: '4.5 km',
    },
    {
      id: 'C004',
      name: 'Eye Care Camp',
      location: 'City Hospital',
      address: 'Hospital Road, Sion, Mumbai - 400022',
      date: '2026-03-12',
      time: '8:00 AM - 2:00 PM',
      services: ['Eye Checkup', 'Free Spectacles', 'Cataract Screening'],
      contact: '+91 98765 43213',
      distance: '5.2 km',
    },
    {
      id: 'C005',
      name: 'Dental Health Camp',
      location: 'Government School Ground',
      address: 'School Road, Chembur, Mumbai - 400071',
      date: '2026-03-15',
      time: '10:00 AM - 5:00 PM',
      services: ['Dental Checkup', 'Tooth Extraction', 'Dental Hygiene Education'],
      contact: '+91 98765 43214',
      distance: '6.8 km',
    },
  ];

  const handleGetDirections = (address) => {
    // In production, this would open Google Maps
    window.open(`https://www.google.com/maps/search/${encodeURIComponent(address)}`, '_blank');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('nearbyCamps')}</h1>
        <p className="text-gray-600">Find government health camps and medical services near you</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchLocation}
              onChange={(e) => setSearchLocation(e.target.value)}
              placeholder="Enter your location or pincode..."
              className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg hover:shadow-lg transition-all font-medium">
            <Navigation className="w-5 h-5" />
            <span>Use Current Location</span>
          </button>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 mb-6 rounded-r-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> All health camps are organized by government authorities. Services are free of cost. Please bring your Aadhaar card or any government ID.
        </p>
      </div>

      {/* Camps List */}
      <div className="space-y-6">
        {camps.map((camp) => (
          <div
            key={camp.id}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Camp Details */}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-1">{camp.name}</h3>
                    <p className="text-gray-600 font-medium">{camp.location}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                    {camp.distance} away
                  </span>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="flex items-start space-x-2 text-gray-600">
                    <MapPin className="w-4 h-4 mt-1 text-gray-400" />
                    <span className="text-sm">{camp.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">
                      {new Date(camp.date).toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{camp.time}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <a href={`tel:${camp.contact}`} className="text-sm text-blue-600 hover:underline">
                      {camp.contact}
                    </a>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Services Available:</p>
                  <div className="flex flex-wrap gap-2">
                    {camp.services.map((service, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleGetDirections(camp.address)}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>Get Directions</span>
                  </button>
                  <a
                    href={`tel:${camp.contact}`}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>

              {/* Camp Image Placeholder */}
              <div className="lg:w-64 h-48 lg:h-auto bg-gradient-to-br from-blue-100 to-green-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-16 h-16 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600 font-medium">Health Camp</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
