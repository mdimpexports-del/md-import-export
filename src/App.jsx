import { useState } from 'react';
import Login from './Login';
import ProfilePage from './ProfilePage';
import BuyerPage from './BuyerPage';
import SellerPage from './SellerPage';
import AdminPage from './AdminPage';
import { api } from './api';

function App() {
  const [view, setView] = useState('login');
  const [userEmail, setUserEmail] = useState('');
  const [userRole, setUserRole] = useState('Buyer');
  const [userProfile, setUserProfile] = useState(null);

  const handleLoginSuccess = async (email, role = 'Buyer', serverUser = null) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    setUserEmail(cleanEmail);
    setUserRole(role);

    if (role === 'Admin') {
      setView('admin');
      return;
    }

    // If backend returned registration status directly
    if (serverUser && serverUser.isRegistered) {
      setUserProfile(serverUser.profile);
      setView(role === 'Seller' ? 'seller' : 'buyer');
      return;
    }

    // Fallback check against localStorage if not passed from Login
    try {
      const savedRaw = localStorage.getItem(`md_profile_${cleanEmail}`);
      if (savedRaw) {
        const savedProfile = JSON.parse(savedRaw);
        const targetRole = savedProfile.role || role;
        setUserRole(targetRole);
        setUserProfile(savedProfile);
        setView(targetRole === 'Seller' ? 'seller' : 'buyer');
        return;
      }
    } catch {
      // Ignore storage errors
    }

    setView('profile');
  };

  const handleProfileComplete = async (profileData) => {
    const cleanEmail = (profileData.email || userEmail || '').trim().toLowerCase();
    const fullProfile = { ...profileData, email: cleanEmail, role: userRole };

    try {
      await api.saveProfile(fullProfile);
    } catch (err) {
      console.warn('Backend profile save skipped:', err.message);
    }

    try {
      localStorage.setItem(`md_profile_${cleanEmail}`, JSON.stringify(fullProfile));
    } catch {
      // Ignore storage errors
    }

    setUserProfile(fullProfile);
    setView(userRole === 'Seller' ? 'seller' : 'buyer');
  };

  const handleSignOut = () => {
    setUserEmail('');
    setUserRole('Buyer');
    setUserProfile(null);
    setView('login');
  };

  const switchToSeller = () => {
    setUserRole('Seller');
    setView('seller');
  };

  const switchToBuyer = () => {
    setUserRole('Buyer');
    setView('buyer');
  };

  if (view === 'profile') {
    return (
      <ProfilePage
        userEmail={userEmail}
        role={userRole}
        onComplete={handleProfileComplete}
        onCancel={handleSignOut}
      />
    );
  }

  if (view === 'buyer') {
    return (
      <BuyerPage
        userEmail={userEmail}
        userProfile={userProfile}
        onBackToLogin={handleSignOut}
        onSwitchToSeller={switchToSeller}
      />
    );
  }

  if (view === 'seller') {
    return (
      <SellerPage
        userEmail={userEmail}
        userProfile={userProfile}
        onBackToLogin={handleSignOut}
        onSwitchToBuyer={switchToBuyer}
      />
    );
  }

  if (view === 'admin') {
    return (
      <AdminPage
        userEmail={userEmail}
        onBackToLogin={handleSignOut}
      />
    );
  }

  return <Login onLoginSuccess={handleLoginSuccess} />;
}

export default App;
