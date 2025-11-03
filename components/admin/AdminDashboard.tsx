
import React, { useState } from 'react';
import {
    ArrowRightOnRectangleIcon, 
    HomeIcon, 
    ShieldCheckIcon,
    UsersIcon,
    TagIcon,
    ClipboardDocumentCheckIcon,
    Cog6ToothIcon,
    BriefcaseIcon
} from '../icons';
import PendingVerifications from './PendingVerifications';
import AdminOverview from './AdminOverview';
import JobQueue from './JobQueue';
import ClientManagement from './ClientManagement';
import FoundingPartnerTracker from './FoundingPartnerTracker';
import ClientDetailView from './ClientDetailView';
import AdminSettings from './AdminSettings'; // Import the new settings component
import { ADMIN_DASHBOARD_METRICS, PENDING_VERIFICATIONS_DATA, JOB_QUEUE_DATA } from '../../lib/mockData';

interface AdminDashboardProps {
  onLogout: () => void;
}

type AdminView = 'dashboard' | 'job-queue' | 'verifications' | 'client-management' | 'founding-tracker' | 'financials' | 'settings';

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
    const [activeView, setActiveView] = useState<AdminView>('dashboard');
    const [selectedClientId, setSelectedClientId] = useState<number | null>(null);

    const handleSelectClient = (id: number) => {
        setActiveView('client-management'); // Keep the sidebar highlighted
        setSelectedClientId(id);
    };

    const handleBackToClients = () => {
        setSelectedClientId(null);
    };

    const handleViewChange = (view: AdminView) => {
        setSelectedClientId(null); // Clear client selection when changing main views
        setActiveView(view);
    };

    const renderView = () => {
        if (selectedClientId && activeView === 'client-management') {
            return <ClientDetailView clientId={selectedClientId} onBack={handleBackToClients} />;
        }
        
        switch (activeView) {
            case 'dashboard':
                return <AdminOverview />;
            case 'job-queue':
                return <JobQueue />;
            case 'verifications':
                return <PendingVerifications />;
            case 'client-management':
                return <ClientManagement onSelectClient={handleSelectClient} />;
            case 'founding-tracker':
                return <FoundingPartnerTracker />;
            case 'settings':
                return <AdminSettings />;
            // Add cases for other views here later
            default:
                return <div className="p-8"><h1 className="text-2xl font-bold text-charcoal">Coming Soon</h1><p className="text-gray">This section is under construction.</p></div>;
        }
    };

    const NavLink: React.FC<{
        icon: React.ReactNode, 
        label: string, 
        view: AdminView,
        notificationCount?: number
    }> = ({ icon, label, view, notificationCount }) => (
        <button
            onClick={() => handleViewChange(view)}
            className={`flex items-center w-full px-4 py-3 rounded-lg text-left transition-colors duration-200 ${
                activeView === view 
                ? 'bg-gold/20 text-gold-dark font-bold' 
                : 'text-text-muted hover:bg-gray-light hover:text-charcoal'
            }`}
        >
            {icon}
            <span className="ml-3">{label}</span>
            {notificationCount && notificationCount > 0 && (
                <span className="ml-auto bg-error text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center">{notificationCount}</span>
            )}
        </button>
    );
    
    const activeJobCount = JOB_QUEUE_DATA.filter(job => job.status !== 'DONE').length;

    return (
        <div className="flex h-screen bg-gray-light font-inter">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-border flex flex-col">
                <div className="px-6 py-4 flex items-center border-b border-gray-border">
                    <img src="https://i.imgur.com/8Q9ZQ9l.png" alt="Logo" className="h-10 w-10 mr-2"/>
                    <h1 className="font-sora text-xl font-bold text-charcoal">Admin Panel</h1>
                </div>
                <nav className="flex-grow p-4 space-y-2">
                    <NavLink icon={<HomeIcon className="w-6 h-6"/>} label="Dashboard" view="dashboard" />
                    <NavLink icon={<BriefcaseIcon className="w-6 h-6"/>} label="Job Queue" view="job-queue" notificationCount={activeJobCount} />
                    <NavLink icon={<ShieldCheckIcon className="w-6 h-6"/>} label="Verifications" view="verifications" notificationCount={PENDING_VERIFICATIONS_DATA.length} />
                    <NavLink icon={<UsersIcon className="w-6 h-6"/>} label="Client Management" view="client-management" />
                    <NavLink icon={<TagIcon className="w-6 h-6"/>} label="Founding Partner" view="founding-tracker" />
                    <NavLink icon={<ClipboardDocumentCheckIcon className="w-6 h-6"/>} label="Financials" view="financials" />
                    <NavLink icon={<Cog6ToothIcon className="w-6 h-6"/>} label="Settings" view="settings" />
                </nav>
                <div className="p-4 border-t border-gray-border">
                    <button onClick={onLogout} className="flex items-center w-full px-4 py-3 rounded-lg text-left text-text-muted hover:bg-red-50 hover:text-error transition-colors">
                        <ArrowRightOnRectangleIcon className="w-6 h-6"/>
                        <span className="ml-3 font-semibold">Logout</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto">
                {renderView()}
            </main>
        </div>
    );
};

export default AdminDashboard;
