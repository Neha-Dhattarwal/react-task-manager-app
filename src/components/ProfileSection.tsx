import { useState, FormEvent } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, Mail, Calendar, Edit2, Check, X } from 'lucide-react';

export function ProfileSection() {
  const { profile, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [fullName, setFullName] = useState(profile?.full_name || '');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (fullName.length < 2) {
      setError('Full name must be at least 2 characters');
      return;
    }

    setSaving(true);
    const { error: updateError } = await updateProfile({ full_name: fullName });
    setSaving(false);

    if (updateError) {
      setError(updateError.message);
    } else {
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFullName(profile?.full_name || '');
    setIsEditing(false);
    setError('');
  };

  if (!profile) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Profile</h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Edit2 size={18} />
          </button>
        )}
      </div>

      <div className="space-y-6">
        <div className="flex justify-center">
          <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
            <User className="text-white" size={40} />
          </div>
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={saving}
              />
            </div>

            <div className="flex space-x-2">
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Check size={18} />
                <span>{saving ? 'Saving...' : 'Save'}</span>
              </button>
              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="flex items-center justify-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50"
              >
                <X size={18} />
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <User className="text-gray-400 mt-1" size={18} />
              <div>
                <p className="text-sm text-gray-600">Full Name</p>
                <p className="text-base font-medium text-gray-900">{profile.full_name}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Mail className="text-gray-400 mt-1" size={18} />
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-base font-medium text-gray-900">{profile.email}</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <Calendar className="text-gray-400 mt-1" size={18} />
              <div>
                <p className="text-sm text-gray-600">Member Since</p>
                <p className="text-base font-medium text-gray-900">
                  {formatDate(profile.created_at)}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
