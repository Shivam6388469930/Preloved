

















































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































import React, { useState } from 'react';
import { 
  Camera, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Edit3, 
  Save,
  X,
  User,
  Briefcase,
  Globe,
  Linkedin,
  Github,
  Twitter
} from 'lucide-react';

const ProfilePage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [userData, setUserData] = useState({
    name: 'John Doe',
    title: 'Senior Frontend Developer',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate frontend developer with 5+ years of experience in React, JavaScript, and modern web technologies. Love creating beautiful and functional user interfaces.',
    joinDate: 'January 2020',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    cover: 'https://images.unsplash.com/photo-1444628838545-ac4016a5418a?w=800&h=300&fit=crop',
    website: 'johndoe.dev',
    linkedin: 'john-doe-dev',
    github: 'johndoe',
    twitter: 'johndoe_dev'
  });

  const [tempData, setTempData] = useState({ ...userData });

  const handleEdit = () => {
    setTempData({ ...userData });
    setIsEditing(true);
  };

  const handleSave = () => {
    setUserData({ ...tempData });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  const handleInputChange = (field, value) => {
    setTempData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Cover Photo */}
        <div className="relative rounded-lg overflow-hidden mb-6">
          <img
            src={userData.cover}
            alt="Cover"
            className="w-full h-48 object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
          
          {/* Edit Cover Button */}
          {isEditing && (
            <button className="absolute top-4 right-4 bg-white/90 text-gray-700 p-2 rounded-full hover:bg-white transition-colors">
              <Camera size={20} />
            </button>
          )}
        </div>

        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row items-start md:items-center">
            {/* Avatar */}
            <div className="relative mb-4 md:mb-0 md:mr-6">
              <img
                src={userData.avatar}
                alt={userData.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
              {isEditing && (
                <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition-colors">
                  <Camera size={16} />
                </button>
              )}
            </div>

            {/* User Info */}
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={tempData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="text-2xl font-bold text-gray-900 bg-gray-50 border border-gray-300 rounded px-3 py-2 w-full"
                  />
                  <input
                    type="text"
                    value={tempData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    className="text-gray-600 bg-gray-50 border border-gray-300 rounded px-3 py-2 w-full"
                  />
                  <textarea
                    value={tempData.bio}
                    onChange={(e) => handleInputChange('bio', e.target.value)}
                    rows={3}
                    className="text-gray-700 bg-gray-50 border border-gray-300 rounded px-3 py-2 w-full resize-none"
                  />
                </div>
              ) : (
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{userData.name}</h1>
                  <p className="text-gray-600 mb-2">{userData.title}</p>
                  <p className="text-gray-700">{userData.bio}</p>
                </div>
              )}

              {/* Contact Info */}
              <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
                <div className="flex items-center">
                  <Mail size={16} className="mr-2" />
                  {userData.email}
                </div>
                <div className="flex items-center">
                  <Phone size={16} className="mr-2" />
                  {userData.phone}
                </div>
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2" />
                  {userData.location}
                </div>
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2" />
                  Joined {userData.joinDate}
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-4 flex space-x-3">
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                  <Globe size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-gray-800 transition-colors">
                  <Github size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                  <Twitter size={20} />
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-4 md:mt-0">
              {isEditing ? (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
                  >
                    <Save size={16} className="mr-2" />
                    Save
                  </button>
                  <button
                    onClick={handleCancel}
                    className="bg-gray-300 text-gray-700 px-4 py-2 rounded-lg flex items-center hover:bg-gray-400 transition-colors"
                  >
                    <X size={16} className="mr-2" />
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleEdit}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center hover:bg-blue-700 transition-colors"
                >
                  <Edit3 size={16} className="mr-2" />
                  Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Profile Content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="md:col-span-2 space-y-6">
            {/* About Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">About</h2>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Briefcase size={18} className="text-gray-400 mr-3" />
                  <span className="text-gray-700">Works at TechCorp Inc.</span>
                </div>
                <div className="flex items-center">
                  <User size={18} className="text-gray-400 mr-3" />
                  <span className="text-gray-700">5+ years of experience</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={18} className="text-gray-400 mr-3" />
                  <span className="text-gray-700">Lives in San Francisco</span>
                </div>
              </div>
            </div>

            {/* Skills Section */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {['React', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Python'].map((skill) => (
                  <span
                    key={skill}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Stats</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Projects</span>
                  <span className="font-semibold">24</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Connections</span>
                  <span className="font-semibold">456</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Posts</span>
                  <span className="font-semibold">89</span>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
              <div className="space-y-3">
                <div className="text-sm">
                  <p className="text-gray-700">Posted a new project</p>
                  <p className="text-gray-400 text-xs">2 hours ago</p>
                </div>
                <div className="text-sm">
                  <p className="text-gray-700">Commented on a discussion</p>
                  <p className="text-gray-400 text-xs">1 day ago</p>
                </div>
                <div className="text-sm">
                  <p className="text-gray-700">Connected with Sarah Johnson</p>
                  <p className="text-gray-400 text-xs">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;





