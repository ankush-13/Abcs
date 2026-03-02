import { useState } from "react";
import { Calendar, FileText, TrendingUp, Download, Filter } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { useCases } from "../../context/CasesContext";

export function HealthRecords() {
  const { t } = useLanguage();
  const { cases } = useCases();
  const [filter, setFilter] = useState('all');

  const filteredRecords = filter === 'all' 
    ? cases 
    : cases.filter(record => record.status === filter);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'resolved':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'under-observation':
        return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'active':
        return 'Active';
      case 'resolved':
        return 'Resolved';
      case 'under-observation':
        return 'Under Observation';
      default:
        return status;
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">{t('healthRecords')}</h1>
        <p className="text-gray-600">Track and manage your health history</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Total Cases</p>
              <p className="text-3xl font-bold text-blue-600">{cases.length}</p>
            </div>
            <FileText className="w-12 h-12 text-blue-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-red-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Active Cases</p>
              <p className="text-3xl font-bold text-red-600">
                {cases.filter(r => r.status === 'active').length}
              </p>
            </div>
            <TrendingUp className="w-12 h-12 text-red-500 opacity-20" />
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm mb-1">Resolved</p>
              <p className="text-3xl font-bold text-green-600">
                {cases.filter(r => r.status === 'resolved').length}
              </p>
            </div>
            <Calendar className="w-12 h-12 text-green-500 opacity-20" />
          </div>
        </div>
      </div>

      {/* Filter and Actions */}
      <div className="bg-white rounded-xl shadow-lg p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <Filter className="w-5 h-5 text-gray-600" />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Records</option>
            <option value="active">Active Cases</option>
            <option value="resolved">Resolved Cases</option>
          </select>
        </div>
        <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          <span>Export Records</span>
        </button>
      </div>

      {/* Records List */}
      <div className="space-y-4">
        {filteredRecords.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No Records Found</h3>
            <p className="text-gray-500">No health records match the selected filter.</p>
          </div>
        ) : (
          filteredRecords.map((record) => (
            <div
              key={record.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{record.type}</h3>
                      <p className="text-sm text-gray-500">Case ID: {record.id}</p>
                    </div>
                  </div>
                  <div className="space-y-2 ml-0">
                    <div>
                      <span className="text-sm font-medium text-gray-700">Patient: </span>
                      <span className="text-sm text-gray-600">{record.name} ({record.age} yrs, {record.gender})</span>
                    </div>
                    <div className="flex items-start space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400 mt-1" />
                      <div>
                        <span className="text-sm font-medium text-gray-700">Date: </span>
                        <span className="text-sm text-gray-600">
                          {new Date(record.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                          })}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Symptoms: </span>
                      <span className="text-sm text-gray-600">{record.symptoms}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Duration: </span>
                      <span className="text-sm text-gray-600">{record.duration}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Location: </span>
                      <span className="text-sm text-gray-600">{record.location}, {record.pincode}</span>
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-700">Diagnosis: </span>
                      <span className="text-sm text-gray-600">{record.diagnosis}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end space-y-3">
                  <span
                    className={`px-4 py-2 rounded-full text-sm font-medium border ${getStatusColor(
                      record.status
                    )}`}
                  >
                    {getStatusText(record.status)}
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
