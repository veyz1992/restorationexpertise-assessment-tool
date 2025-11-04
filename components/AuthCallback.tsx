import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    verifyMagicLink();
  }, []);

  const verifyMagicLink = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setError('Authentication is not configured. Please contact support.');
      setVerifying(false);
      return;
    }

    try {
      const { data: { session }, error } = await supabase.auth.getSession();

      if (error) {
        setError(error.message);
        setVerifying(false);
        return;
      }

      if (session) {
        navigate('/member-dashboard', { replace: true });
      } else {
        setError('Invalid or expired magic link. Please request a new one.');
        setVerifying(false);
      }
    } catch (err) {
      setError('An unexpected error occurred during verification.');
      setVerifying(false);
    }
  };

  const handleResendLink = () => {
    navigate('/member-login', { replace: true });
  };

  if (verifying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <div className="w-16 h-16 border-4 border-gold border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
          <h2 className="text-2xl font-bold font-sora text-charcoal mb-2">
            Verifying Your Login
          </h2>
          <p className="text-gray">
            Please wait while we verify your magic link...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-error"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold font-sora text-charcoal mb-2">
              Authentication Failed
            </h2>
            <p className="text-error mb-6">{error}</p>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleResendLink}
              className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Request New Magic Link
            </button>
            <a
              href="/"
              className="block text-center text-gray hover:text-charcoal transition-colors"
            >
              Back to Home
            </a>
          </div>

          <div className="mt-6 p-4 bg-gray-light rounded-lg">
            <p className="text-sm text-gray">
              <strong>Common issues:</strong>
            </p>
            <ul className="text-sm text-gray mt-2 space-y-1 list-disc list-inside">
              <li>Magic links expire after 1 hour</li>
              <li>Links can only be used once</li>
              <li>Make sure you're using the latest link sent to your email</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default AuthCallback;
