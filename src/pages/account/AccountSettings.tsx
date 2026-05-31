import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User, Lock, Bell, Shield, Save } from 'lucide-react';
import type { RootState, AppDispatch } from '../../app/store';
import { setCredentials } from '../../features/auth/authSlice';
import toast from 'react-hot-toast';

const SETTINGS_KEY = 'shopvista_settings';

interface UserSettings {
  emailNotifications: boolean;
  orderUpdates: boolean;
  promotions: boolean;
  twoFactor: boolean;
}

const loadSettings = (): UserSettings => {
  try {
    const s = localStorage.getItem(SETTINGS_KEY);
    return s ? JSON.parse(s) : { emailNotifications: true, orderUpdates: true, promotions: false, twoFactor: false };
  } catch {
    return { emailNotifications: true, orderUpdates: true, promotions: false, twoFactor: false };
  }
};

const AccountSettings = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const storedUser = localStorage.getItem('user');
  const currentUser = user || (storedUser ? JSON.parse(storedUser) : null);

  const [profile, setProfile] = useState({
    firstName: currentUser?.firstName || '',
    lastName: currentUser?.lastName || '',
    email: currentUser?.email || '',
    phone: currentUser?.phone || '',
  });

  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' });
  const [settings, setSettings] = useState<UserSettings>(loadSettings());
  const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'notifications'>('profile');

  const inputClass = 'w-full bg-background border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50';

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = { ...currentUser, ...profile };
    localStorage.setItem('user', JSON.stringify(updated));
    dispatch(setCredentials(updated));
    toast.success('Profile updated successfully');
  };

  const handlePasswordSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.newPass !== passwords.confirm) {
      toast.error('New passwords do not match');
      return;
    }
    if (passwords.newPass.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    toast.success('Password updated successfully');
    setPasswords({ current: '', newPass: '', confirm: '' });
  };

  const handleSettingsSave = () => {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    toast.success('Notification preferences saved');
  };

  const tabs = [
    { id: 'profile' as const, label: 'Profile', icon: User },
    { id: 'security' as const, label: 'Security', icon: Lock },
    { id: 'notifications' as const, label: 'Notifications', icon: Bell },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-2">Account Settings</h1>
      <p className="text-muted text-sm mb-6">Manage your profile and preferences</p>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-6">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              activeTab === id ? 'bg-primary text-white' : 'bg-[#0f172a] text-muted border border-white/10 hover:text-white'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <form onSubmit={handleProfileSave} className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 space-y-4 max-w-lg">
          <h3 className="font-semibold text-white flex items-center gap-2"><User size={18} className="text-primary" /> Personal Information</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-muted mb-1 block">First Name</label>
              <input value={profile.firstName} onChange={(e) => setProfile({ ...profile, firstName: e.target.value })} className={inputClass} required />
            </div>
            <div>
              <label className="text-xs text-muted mb-1 block">Last Name</label>
              <input value={profile.lastName} onChange={(e) => setProfile({ ...profile, lastName: e.target.value })} className={inputClass} required />
            </div>
          </div>
          <div>
            <label className="text-xs text-muted mb-1 block">Email</label>
            <input type="email" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className="text-xs text-muted mb-1 block">Phone</label>
            <input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="+1 555-0000" className={inputClass} />
          </div>
          <button type="submit" className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
            <Save size={16} /> Save Profile
          </button>
        </form>
      )}

      {activeTab === 'security' && (
        <form onSubmit={handlePasswordSave} className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 space-y-4 max-w-lg">
          <h3 className="font-semibold text-white flex items-center gap-2"><Lock size={18} className="text-primary" /> Change Password</h3>
          <div>
            <label className="text-xs text-muted mb-1 block">Current Password</label>
            <input type="password" value={passwords.current} onChange={(e) => setPasswords({ ...passwords, current: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className="text-xs text-muted mb-1 block">New Password</label>
            <input type="password" value={passwords.newPass} onChange={(e) => setPasswords({ ...passwords, newPass: e.target.value })} className={inputClass} required />
          </div>
          <div>
            <label className="text-xs text-muted mb-1 block">Confirm New Password</label>
            <input type="password" value={passwords.confirm} onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })} className={inputClass} required />
          </div>

          <div className="pt-4 border-t border-white/5">
            <label className="flex items-center justify-between cursor-pointer">
              <div className="flex items-center gap-2">
                <Shield size={16} className="text-primary" />
                <div>
                  <p className="text-sm text-white">Two-Factor Authentication</p>
                  <p className="text-xs text-muted">Extra security for your account</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={settings.twoFactor}
                onChange={(e) => setSettings({ ...settings, twoFactor: e.target.checked })}
                className="accent-primary w-4 h-4"
              />
            </label>
          </div>

          <button type="submit" className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
            <Save size={16} /> Update Password
          </button>
        </form>
      )}

      {activeTab === 'notifications' && (
        <div className="bg-[#0f172a] rounded-2xl p-6 border border-white/5 space-y-5 max-w-lg">
          <h3 className="font-semibold text-white flex items-center gap-2"><Bell size={18} className="text-primary" /> Notification Preferences</h3>

          {[
            { key: 'emailNotifications' as const, label: 'Email Notifications', desc: 'Receive emails about your account activity' },
            { key: 'orderUpdates' as const, label: 'Order Updates', desc: 'Get notified when your order status changes' },
            { key: 'promotions' as const, label: 'Promotions & Deals', desc: 'Receive flash deals and special offers' },
          ].map(({ key, label, desc }) => (
            <label key={key} className="flex items-center justify-between cursor-pointer py-2 border-b border-white/5 last:border-0">
              <div>
                <p className="text-sm text-white">{label}</p>
                <p className="text-xs text-muted">{desc}</p>
              </div>
              <input
                type="checkbox"
                checked={settings[key]}
                onChange={(e) => setSettings({ ...settings, [key]: e.target.checked })}
                className="accent-primary w-4 h-4"
              />
            </label>
          ))}

          <button onClick={handleSettingsSave} className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-6 py-2.5 rounded-xl text-sm font-medium transition-all">
            <Save size={16} /> Save Preferences
          </button>
        </div>
      )}
    </div>
  );
};

export default AccountSettings;
