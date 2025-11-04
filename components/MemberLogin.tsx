import React, { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

const MemberLogin: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [emailSent, setEmailSent] = useState(false);
  const [sentToEmail, setSentToEmail] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isSupabaseConfigured || !supabase) {
      setMessage({ type: 'error', text: 'Authentication is not configured. Please contact support.' });
      return;
    }

    if (!email) {
      setMessage({ type: 'error', text: 'Please enter your email address.' });
      return;
    }

    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: window.location.origin + '/auth/callback',
        },
      });

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setSentToEmail(email);
        setEmailSent(true);
        setEmail('');
      }
    } catch (err) {
      setMessage({ 
        type: 'error', 
        text: 'An unexpected error occurred. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleResend = () => {
    setEmailSent(false);
    setMessage(null);
    setEmail(sentToEmail);
  };

  if (emailSent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  className="w-8 h-8 text-success"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h1 className="text-3xl font-bold font-sora text-charcoal mb-2">
                Check Your Email
              </h1>
              <p className="text-gray mb-4">
                We've sent a magic link to
              </p>
              <p className="text-lg font-semibold text-charcoal mb-6">
                {sentToEmail}
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-gray-light rounded-lg p-4">
                <p className="text-sm text-gray">
                  <strong>Next steps:</strong>
                </p>
                <ol className="text-sm text-gray mt-2 space-y-1 list-decimal list-inside">
                  <li>Check your email inbox</li>
                  <li>Click the magic link in the email</li>
                  <li>You'll be automatically logged in</li>
                </ol>
              </div>

              <div className="bg-gold/10 border border-gold/20 rounded-lg p-4">
                <p className="text-sm text-charcoal">
                  <strong>Didn't receive it?</strong>
                </p>
                <ul className="text-sm text-gray mt-2 space-y-1 list-disc list-inside">
                  <li>Check your spam folder</li>
                  <li>The link expires in 1 hour</li>
                  <li>You can request a new one below</li>
                </ul>
              </div>

              <button
                onClick={handleResend}
                className="w-full border border-gray-border hover:bg-gray-light text-charcoal font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Send Another Link
              </button>
            </div>

            <div className="mt-6 text-center">
              <a href="/" className="text-sm text-gray hover:text-charcoal">
                Back to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-light px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-sora text-charcoal mb-2">
              Member Login
            </h1>
            <p className="text-gray">
              Enter your email to receive a secure login link
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 border border-gray-border rounded-lg focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent"
                disabled={loading}
              />
            </div>

            {message && (
              <div
                className={`p-4 rounded-lg ${
                  message.type === 'success'
                    ? 'bg-success/10 text-success border border-success/20'
                    : 'bg-error/10 text-error border border-error/20'
                }`}
              >
                <p className="text-sm font-medium">{message.text}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gold hover:bg-gold-dark text-white font-semibold py-3 px-6 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Sending...' : 'Send Magic Link'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray">
              Don't have an account?{' '}
              <a href="/" className="text-gold hover:text-gold-dark font-semibold">
                Get started
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberLogin;
