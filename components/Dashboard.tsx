import React, { useState, useEffect } from 'react';
import { HomeIcon, DocumentTextIcon, TrophyIcon, UserCircleIcon, CreditCardIcon, ArrowRightOnRectangleIcon, EyeIcon, ArrowTrendingUpIcon, SunIcon, MoonIcon } from './icons';
import ProfileEditor from './ProfileEditor';
import DocumentUploader from './DocumentUploader';

interface DashboardProps {
  onLogout: () => void;
}

// Custom hook for theme management
const useTheme = (): ['light' | 'dark', () => void] => {
    const [theme, setTheme] = useState<'light' | 'dark'>(() => {
        if (typeof window !== 'undefined' && window.localStorage) {
            const storedPrefs = window.localStorage.getItem('theme');
            if (storedPrefs === 'dark' || storedPrefs === 'light') {
                return storedPrefs;
            }
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                return 'dark';
            }
        }
        return 'light';
    });

    useEffect(() => {
        const root = window.document.documentElement;
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        window.localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
    };

    return [theme, toggleTheme];
};


// Placeholder data converted to initial state
const initialDashboardData = {
    userName: 'Acme Restoration',
    contactNumber: '(555) 123-4567',
    businessAddress: '123 Main St, Anytown, USA',
    businessDescription: 'A family-owned business dedicated to helping our community recover from water, fire, and mold damage with 24/7 emergency services.',
    badgeStatus: 'Pending Verification', // or 'Verified'
    daysRemaining: 20,
    documents: {
        license: { status: 'pending' as 'pending' | 'uploaded' | 'verified', fileName: null as string | null },
        insurance: { status: 'pending' as 'pending' | 'uploaded' | 'verified', fileName: null as string | null },
    },
    alerts: [{
        type: 'warning',
        message: 'Action Required: Your account is not fully verified. Please upload your required documents.'
    }],
    package: {
        tier: 'Professional Monthly',
        nextBillingDate: 'Jan 5, 2026',
    },
    metrics: {
        profileViews: 37,
        badgeClicks: 10
    }
};

const QuickAccessTile: React.FC<{ icon: React.ReactNode; title: string; subtitle: string; onClick?: () => void; }> = ({ icon, title, subtitle, onClick }) => (
    <div className="bg-white dark:bg-charcoal dark:border-gray-dark p-6 rounded-2xl shadow-lg border border-gray-border flex flex-col items-center text-center hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer" onClick={onClick}>
        <div className="bg-gold/10 text-gold p-4 rounded-full mb-4">{icon}</div>
        <h3 className="font-sora text-xl font-bold text-charcoal dark:text-text-light">{title}</h3>
        <p className="text-gray dark:text-text-muted mt-1 text-sm flex-grow">{subtitle}</p>
        <span className="font-bold text-gold mt-4">Go →</span>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
    const [dashboardData, setDashboardData] = useState(initialDashboardData);
    const [isEditingProfile, setIsEditingProfile] = useState(false);
    const [isUploadingDocs, setIsUploadingDocs] = useState(false);
    const [theme, toggleTheme] = useTheme();

    const handleSaveProfile = (updatedData: { userName: string; contactNumber: string; businessAddress: string; businessDescription: string; }) => {
        setDashboardData(prev => ({
            ...prev,
            ...updatedData
        }));
        setIsEditingProfile(false);
    };

    const handleDocsSubmit = (updatedDocs: {
        license: { fileName: string },
        insurance: { fileName: string }
    }) => {
        setDashboardData(prev => ({
            ...prev,
            documents: {
                license: { status: 'uploaded', fileName: updatedDocs.license.fileName },
                insurance: { status: 'uploaded', fileName: updatedDocs.insurance.fileName },
            },
            badgeStatus: 'Verification In Progress',
            alerts: prev.alerts.filter(alert => !alert.message.includes('upload your required documents'))
        }));
        setIsUploadingDocs(false);
    };
    
    // FIX: Cast the result of Object.values to a typed array, as TypeScript infers it as 'unknown[]' and prevents property access.
    const needsDocUpload = (Object.values(dashboardData.documents) as Array<{ status: 'pending' | 'uploaded' | 'verified' }>).some(doc => doc.status === 'pending');

    return (
        <div className="font-inter bg-gray-light dark:bg-charcoal-dark min-h-screen">
            {isEditingProfile && (
                <ProfileEditor
                    profileData={{
                        userName: dashboardData.userName,
                        contactNumber: dashboardData.contactNumber,
                        businessAddress: dashboardData.businessAddress,
                        businessDescription: dashboardData.businessDescription,
                    }}
                    onSave={handleSaveProfile}
                    onCancel={() => setIsEditingProfile(false)}
                />
            )}
            {isUploadingDocs && (
                 <DocumentUploader
                    onClose={() => setIsUploadingDocs(false)}
                    onSubmit={handleDocsSubmit}
                />
            )}
            {/* Header */}
            <header className="bg-white dark:bg-charcoal dark:border-gray-dark shadow-sm border-b border-gray-border sticky top-0 z-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
                    <div className="flex items-center">
                        <img src="https://i.imgur.com/8Q9ZQ9l.png" alt="Logo" className="h-10 w-10 mr-3"/>
                        <h1 className="font-sora text-2xl font-bold text-charcoal dark:text-text-light hidden md:block">Dashboard</h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray dark:text-text-muted mr-4 hidden sm:block">member@email.com</span>
                         <button onClick={toggleTheme} className="text-gray dark:text-text-muted font-semibold hover:text-charcoal dark:hover:text-white p-2 rounded-lg bg-gray-light dark:bg-charcoal-light hover:bg-gray-border/80 dark:hover:bg-gray-dark transition-colors">
                            {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
                        </button>
                        <button onClick={onLogout} className="flex items-center text-gray dark:text-text-muted font-semibold hover:text-charcoal dark:hover:text-white p-2 rounded-lg bg-gray-light dark:bg-charcoal-light hover:bg-gray-border/80 dark:hover:bg-gray-dark transition-colors">
                            <ArrowRightOnRectangleIcon className="w-6 h-6 mr-2"/>
                            <span className="hidden md:block">Logout</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 pb-24 md:pb-8">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Welcome Card */}
                        <section className="bg-white dark:bg-charcoal dark:border-gray-dark p-8 rounded-2xl shadow-lg border border-gray-border">
                            <h2 className="font-sora text-3xl font-bold text-charcoal dark:text-text-light">Welcome, {dashboardData.userName}!</h2>
                            <div className="mt-4 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-lg text-charcoal dark:text-text-muted">
                                <div className="flex items-center">
                                    <span className={`w-3 h-3 rounded-full mr-2 ${dashboardData.badgeStatus.startsWith('Verified') ? 'bg-success' : 'bg-warning'}`}></span>
                                    <span>Status: <span className="font-bold text-charcoal dark:text-text-light">{dashboardData.badgeStatus}</span></span>
                                </div>
                                <div className="flex items-center">
                                    <span>{dashboardData.daysRemaining} days until renewal</span>
                                </div>
                            </div>
                        </section>
                        
                        {/* Alerts */}
                        {needsDocUpload && dashboardData.alerts.map((alert, index) => (
                             <section key={index} className="bg-warning/10 border-l-4 border-warning text-warning-dark p-6 rounded-lg flex items-start">
                                <span className="text-2xl mr-4">⚠️</span>
                                <div>
                                    <h3 className="font-bold">Action Required</h3>
                                    <p>{alert.message}</p>
                                </div>
                            </section>
                        ))}
                       

                        {/* Quick Access Tiles */}
                         <section>
                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                                <QuickAccessTile icon={<DocumentTextIcon className="w-8 h-8"/>} title="Upload Docs" subtitle="Submit your verification documents" onClick={() => setIsUploadingDocs(true)}/>
                                <QuickAccessTile icon={<TrophyIcon className="w-8 h-8"/>} title="Your Badge" subtitle="View and embed your official badge"/>
                                <QuickAccessTile icon={<UserCircleIcon className="w-8 h-8"/>} title="Edit Profile" subtitle="Update your public business info" onClick={() => setIsEditingProfile(true)}/>
                                <QuickAccessTile icon={<CreditCardIcon className="w-8 h-8"/>} title="Manage Billing" subtitle="Update payment and view invoices"/>
                            </div>
                        </section>
                    </div>
                    
                    {/* Right Column */}
                    <div className="space-y-6">
                        {/* Package Overview */}
                        <section className="bg-white dark:bg-charcoal dark:border-gray-dark p-6 rounded-2xl shadow-lg border border-gray-border">
                            <h3 className="font-sora text-xl font-bold text-charcoal dark:text-text-light mb-4">Package Overview</h3>
                            <div className="space-y-3 text-charcoal dark:text-text-muted">
                                <p><strong>Plan:</strong> {dashboardData.package.tier}</p>
                                <p><strong>Next Billing:</strong> {dashboardData.package.nextBillingDate}</p>
                            </div>
                            <button className="mt-4 w-full bg-gold text-charcoal font-bold py-2.5 px-4 rounded-lg hover:bg-gold-light transition-colors">
                                Manage Billing
                            </button>
                        </section>

                        {/* Metrics */}
                        <section className="bg-white dark:bg-charcoal dark:border-gray-dark p-6 rounded-2xl shadow-lg border border-gray-border">
                            <h3 className="font-sora text-xl font-bold text-charcoal dark:text-text-light mb-4">Metrics</h3>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center text-charcoal dark:text-text-muted">
                                        <EyeIcon className="w-6 h-6 text-gray dark:text-text-muted mr-3"/>
                                        <span>Profile Views (This Month)</span>
                                    </div>
                                    <span className="font-sora font-bold text-2xl text-charcoal dark:text-text-light">{dashboardData.metrics.profileViews}</span>
                                </div>
                                 <div className="flex items-center justify-between">
                                    <div className="flex items-center text-charcoal dark:text-text-muted">
                                        <ArrowTrendingUpIcon className="w-6 h-6 text-gray dark:text-text-muted mr-3"/>
                                        <span>Badge Clicks (This Week)</span>
                                    </div>
                                    <span className="font-sora font-bold text-2xl text-charcoal dark:text-text-light">{dashboardData.metrics.badgeClicks}</span>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>

            {/* Mobile Bottom Navigation */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-charcoal dark:border-t dark:border-gray-dark shadow-t-lg z-30">
                <div className="flex justify-around">
                    <a href="#" className="flex-1 text-center py-3 text-gold">
                        <HomeIcon className="w-7 h-7 mx-auto"/>
                        <span className="text-xs">Home</span>
                    </a>
                    <a href="#" className="flex-1 text-center py-3 text-gray dark:text-text-muted hover:text-gold">
                        <UserCircleIcon className="w-7 h-7 mx-auto"/>
                        <span className="text-xs">Profile</span>
                    </a>
                    <a href="#" className="flex-1 text-center py-3 text-gray dark:text-text-muted hover:text-gold">
                        <TrophyIcon className="w-7 h-7 mx-auto"/>
                        <span className="text-xs">Badge</span>
                    </a>
                     <a href="#" className="flex-1 text-center py-3 text-gray dark:text-text-muted hover:text-gold">
                        <CreditCardIcon className="w-7 h-7 mx-auto"/>
                        <span className="text-xs">Billing</span>
                    </a>
                </div>
            </nav>
        </div>
    );
};

export default Dashboard;