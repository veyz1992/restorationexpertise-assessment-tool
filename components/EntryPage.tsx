import React, { useState } from 'react';
import { ChartBarIcon, ArrowRightOnRectangleIcon } from './icons';
import AdminLogin from './admin/AdminLogin';

interface EntryPageProps {
  onLogin: () => void;
  onAdminLogin: () => void;
  onAssess: () => void;
}

const EntryPage: React.FC<EntryPageProps> = ({ onLogin, onAdminLogin, onAssess }) => {
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  return (
    <>
      <AdminLogin 
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onLoginSuccess={onAdminLogin}
      />
      <div className="min-h-screen bg-gray-light font-inter flex flex-col justify-center items-center p-4">
          <div className="text-center max-w-3xl mx-auto">
              <img src="https://restorationexpertise.com/wp-content/uploads/2025/11/restorationexpertisecom2_newsletter.webp" alt="Restoration Expertise Plaque" className="max-w-md mx-auto mb-8 rounded-lg shadow-md"/>
              <h1 className="font-sora text-4xl md:text-5xl font-bold text-charcoal mb-4">Restoration Expertise Hub</h1>
              <p className="text-lg text-gray mb-10">The national trust certification network for restoration professionals.</p>

              <div className="flex flex-col md:flex-row gap-6 justify-center">
                  {/* Login Card */}
                  <div 
                    onClick={onLogin} 
                    className="bg-white p-8 rounded-2xl shadow-lg border border-gray-border text-center w-full md:w-80 transition-all cursor-pointer hover:shadow-xl hover:-translate-y-1"
                  >
                      <div className="bg-gold/10 text-gold p-4 rounded-full inline-block mb-4">
                          <ArrowRightOnRectangleIcon className="w-8 h-8"/>
                      </div>
                      <h2 className="font-sora text-2xl font-bold text-charcoal">Member Login</h2>
                      <p className="text-gray mt-2 mb-6">Already a member? Access your dashboard.</p>
                      <span className="font-bold text-gold hover:text-gold-dark">
                        Login Now →
                      </span>
                  </div>

                  {/* Take Assessment Card */}
                  <div onClick={onAssess} className="bg-white p-8 rounded-2xl shadow-lg border border-gray-border text-center w-full md:w-80 cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all">
                      <div className="bg-gold/10 text-gold p-4 rounded-full inline-block mb-4">
                          <ChartBarIcon className="w-8 h-8"/>
                      </div>
                      <h2 className="font-sora text-2xl font-bold text-charcoal">Take Assessment</h2>
                      <p className="text-gray mt-2 mb-6">New? Get started with a quick 5-minute assessment.</p>
                      <span className="font-bold text-gold hover:text-gold-dark">Get Started →</span>
                  </div>
              </div>
          </div>
          <footer className="absolute bottom-4 text-center text-gray-dark">
              <p>&copy; 2024 RestorationExpertise. All Rights Reserved. | <button onClick={() => setShowAdminLogin(true)} className="underline hover:text-gold">Admin Login</button></p>
          </footer>
      </div>
    </>
  );
};

export default EntryPage;