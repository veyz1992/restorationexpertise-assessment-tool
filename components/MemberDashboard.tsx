import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { User } from '@supabase/supabase-js';

interface MemberDashboardProps {
  onLogout?: () => void;
}

const MemberDashboard: React.FC<MemberDashboardProps> = ({ onLogout }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    checkUser();

    if (isSupabaseConfigured && supabase) {
      const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setUser(session.user);
        } else {
          navigate('/member-login', { replace: true });
        }
      });

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [navigate]);

  const checkUser = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication is not configured');
      setLoading(false);
      navigate('/member-login', { replace: true });
      return;
    }

    try {
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error || !user) {
        navigate('/member-login', { replace: true });
        return;
      }

      setUser(user);
    } catch (err) {
      setError('Failed to verify authentication');
      navigate('/member-login', { replace: true });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    
    if (onLogout) {
      onLogout();
    } else {
      navigate('/member-login', { replace: true });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-light">
        <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-light">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md">
          <p className="text-error text-center">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-light">
      <nav className="bg-white shadow-sm border-b border-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold font-sora text-charcoal">
                RestorationExpertise
              </h1>
            </div>
            <button
              onClick={handleLogout}
              className="bg-white border border-gray-border hover:bg-gray-light text-charcoal font-semibold py-2 px-4 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <h2 className="text-2xl font-bold font-sora text-charcoal mb-4">
            Welcome back, {user?.email}
          </h2>
          <p className="text-gray">
            You are now logged into your member dashboard.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-charcoal mb-3">
              Membership Information
            </h3>
            <p className="text-gray mb-4">
              Your membership details and status will appear here.
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray">Status:</span>
                <span className="text-success font-semibold">Active</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray">Member Since:</span>
                <span className="text-charcoal">Coming soon</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-charcoal mb-3">
              Company Profile
            </h3>
            <p className="text-gray mb-4">
              Manage your company information and credentials.
            </p>
            <button className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-2 px-4 rounded-lg transition-colors">
              View Profile
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-charcoal mb-3">
              Certifications
            </h3>
            <p className="text-gray mb-4">
              Track your certification progress and renewals.
            </p>
            <button className="w-full border border-gray-border hover:bg-gray-light text-charcoal font-semibold py-2 px-4 rounded-lg transition-colors">
              View Certifications
            </button>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-charcoal mb-3">
              Resources
            </h3>
            <p className="text-gray mb-4">
              Access exclusive member resources and tools.
            </p>
            <button className="w-full border border-gray-border hover:bg-gray-light text-charcoal font-semibold py-2 px-4 rounded-lg transition-colors">
              Browse Resources
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDashboard;
