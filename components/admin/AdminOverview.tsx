
import React from 'react';
import { ADMIN_DASHBOARD_METRICS, RECENTLY_VERIFIED_USERS, FOUNDING_PARTNER_DATA } from '../../lib/mockData';
import { UsersIcon, CurrencyDollarIcon, ShieldCheckIcon, BriefcaseIcon, CheckCircleIcon, ArrowTrendingUpIcon, TagIcon, ClockIcon } from '../icons';

interface KpiCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
    color: 'gold' | 'success' | 'warning' | 'info';
}

const KpiCard: React.FC<KpiCardProps> = ({ title, value, icon, color }) => {
    const colorClasses = {
        gold: 'bg-gold/10 text-gold-dark',
        success: 'bg-success/10 text-success',
        warning: 'bg-warning/10 text-warning',
        info: 'bg-info/10 text-info',
    };

    return (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-border p-6 flex items-center">
            <div className={`p-4 rounded-full mr-6 ${colorClasses[color]}`}>
                {icon}
            </div>
            <div>
                <p className="text-sm font-semibold text-gray uppercase tracking-wider">{title}</p>
                <p className="font-sora text-4xl font-bold text-charcoal">{value}</p>
            </div>
        </div>
    );
};


const AdminOverview: React.FC = () => {
    const metrics = ADMIN_DASHBOARD_METRICS;
    const founderData = FOUNDING_PARTNER_DATA;

    return (
        <div className="p-8">
            <div className="mb-8">
                <h1 className="font-sora text-3xl font-bold text-charcoal">Dashboard</h1>
                <p className="text-gray mt-1">A high-level overview of your platform's key metrics.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard
                    title="Total MRR"
                    value={`$${metrics.totalMRR.toLocaleString()}`}
                    icon={<CurrencyDollarIcon className="w-8 h-8" />}
                    color="gold"
                />
                <KpiCard
                    title="Active Clients"
                    value={metrics.totalActiveClients.toString()}
                    icon={<UsersIcon className="w-8 h-8" />}
                    color="success"
                />
                <KpiCard
                    title="Pending Verifications"
                    value={metrics.pendingVerifications.toString()}
                    icon={<ShieldCheckIcon className="w-8 h-8" />}
                    color="warning"
                />
                 <KpiCard
                    title="Active Job Requests"
                    value={metrics.activeJobRequests.toString()}
                    icon={<BriefcaseIcon className="w-8 h-8" />}
                    color="info"
                />
                <KpiCard
                    title="Founder Offer Status"
                    value={founderData.status}
                    icon={<TagIcon className="w-8 h-8" />}
                    color={founderData.status === 'ACTIVE' ? 'success' : 'warning'}
                />
                <KpiCard
                    title="Subscription Growth Rate"
                    value={`${metrics.subscriptionGrowthRate}%`}
                    icon={<ArrowTrendingUpIcon className="w-8 h-8" />}
                    color="success"
                />
                <KpiCard
                    title="Deliverable Cycle Time"
                    value={`${metrics.avgCycleTimeHours} hrs`}
                    icon={<ClockIcon className="w-8 h-8" />}
                    color="info"
                />
            </div>
            
            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-gray-border p-6">
                     <h2 className="font-sora text-xl font-bold text-charcoal mb-4">Verification Velocity</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-gray-light/50 border border-gray-border rounded-xl p-4">
                            <div className="flex items-center text-gray mb-2">
                                <ArrowTrendingUpIcon className="w-5 h-5 mr-2" />
                                <h3 className="font-semibold">First Pass Approval Rate</h3>
                            </div>
                            <p className="font-sora text-5xl font-bold text-charcoal">{metrics.firstPassApprovalRate}%</p>
                            <p className="text-sm text-gray mt-1">Percentage of members approved on first submission.</p>
                        </div>
                         <div className="bg-gray-light/50 border border-gray-border rounded-xl p-4">
                             <div className="flex items-center text-gray mb-2">
                                <CheckCircleIcon className="w-5 h-5 mr-2" />
                                <h3 className="font-semibold">Recently Verified</h3>
                            </div>
                            <ul className="space-y-2 mt-3">
                                {RECENTLY_VERIFIED_USERS.map(user => (
                                    <li key={user.name} className="text-sm flex justify-between items-center">
                                        <span className="font-semibold text-charcoal">{user.name}</span>
                                        <span className="text-gray">{user.date}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                     </div>
                </div>
                 <div className="bg-white rounded-2xl shadow-lg border border-gray-border p-6">
                    <h2 className="font-sora text-xl font-bold text-charcoal mb-4">Recent Activity</h2>
                    <p className="text-gray">Activity feed will be displayed here in a future update.</p>
                </div>
            </div>
        </div>
    );
};

export default AdminOverview;
