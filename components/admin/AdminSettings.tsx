

import React, { useState } from 'react';
import { ADMIN_SETTINGS_DATA, PRICING_PACKAGES, PCI_SCORING_WEIGHTS } from '../../lib/mockData';
// FIX: Import `ShieldCheckIcon` to resolve reference error.
import { PencilSquareIcon, TrashIcon, PlusCircleIcon, KeyIcon, EyeIcon, WrenchScrewdriverIcon, ListBulletIcon, ShieldCheckIcon } from '../icons';
import { PricingPackage, PciScoringWeight } from '../../types';

const SettingsCard: React.FC<{ title: string; subtitle: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, subtitle, icon, children }) => (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-border">
        <div className="p-6 border-b border-gray-border flex items-start">
            <div className="bg-gray-light p-3 rounded-full mr-4 text-gray-dark">
                {icon}
            </div>
            <div>
                <h2 className="font-sora text-xl font-bold text-charcoal">{title}</h2>
                <p className="text-gray mt-1">{subtitle}</p>
            </div>
        </div>
        <div className="p-6">
            {children}
        </div>
    </div>
);

const AdminSettings: React.FC = () => {
    const [settings, setSettings] = useState(ADMIN_SETTINGS_DATA);
    const [packages, setPackages] = useState(PRICING_PACKAGES);
    const [pciWeights, setPciWeights] = useState(PCI_SCORING_WEIGHTS);
    const [showApiKeys, setShowApiKeys] = useState(false);
    const [rejectionReasons, setRejectionReasons] = useState(settings.templates.rejectionReasons);
    const [newReason, setNewReason] = useState("");

    const handleAddReason = () => {
        if (newReason.trim()) {
            setRejectionReasons([...rejectionReasons, newReason.trim()]);
            setNewReason("");
        }
    };

    const handleRemoveReason = (index: number) => {
        setRejectionReasons(rejectionReasons.filter((_, i) => i !== index));
    };

    return (
        <div className="p-8 bg-gray-light min-h-full">
            <div className="mb-8">
                <h1 className="font-sora text-3xl font-bold text-charcoal">Platform Settings</h1>
                <p className="text-gray mt-1">Manage core business logic, integrations, and system configurations.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                
                {/* --- Column 1 --- */}
                <div className="space-y-8">
                    <SettingsCard title="Business Logic & Configuration" subtitle="Adjust pricing, offers, and scoring." icon={<WrenchScrewdriverIcon className="w-6 h-6"/>}>
                        {/* Package Master Editor */}
                        <div className="space-y-4">
                            <h3 className="font-bold text-charcoal">Package Master Editor</h3>
                            {packages.map((pkg) => (
                                <div key={pkg.id} className="p-3 bg-gray-light/60 rounded-lg border border-gray-border">
                                    <div className="flex justify-between items-center">
                                        <span className="font-semibold text-charcoal">{pkg.name}</span>
                                        <input type="text" value={`$${pkg.price}`} className="w-20 p-1 text-right border border-gray-border rounded"/>
                                    </div>
                                    <textarea defaultValue={pkg.features.join(', ')} className="w-full mt-2 p-1 text-sm text-gray border border-gray-border rounded h-16"/>
                                </div>
                            ))}
                        </div>

                        {/* Founding Partner Offer */}
                        <div className="mt-6 pt-6 border-t border-gray-border space-y-4">
                            <h3 className="font-bold text-charcoal">Founding Partner Offer</h3>
                            <label className="flex items-center justify-between">
                                <span>Offer Active</span>
                                <input type="checkbox" className="toggle-checkbox" defaultChecked={settings.foundingPartnerOffer.isActive} />
                            </label>
                            <label className="flex items-center justify-between">
                                <span>Max Spots</span>
                                <input type="number" defaultValue={settings.foundingPartnerOffer.maxSpots} className="w-20 p-1 border border-gray-border rounded text-right" />
                            </label>
                             <label className="flex items-center justify-between">
                                <span>Expiration Date</span>
                                <input type="date" defaultValue={settings.foundingPartnerOffer.expirationDate} className="p-1 border border-gray-border rounded" />
                            </label>
                        </div>
                        
                        {/* PCI Scoring */}
                        <div className="mt-6 pt-6 border-t border-gray-border space-y-2">
                             <h3 className="font-bold text-charcoal">PCI Scoring Adjustment</h3>
                             {pciWeights.map(w => (
                                <label key={w.id} className="flex items-center justify-between p-2 hover:bg-gray-light/50 rounded">
                                    <span className="text-sm">{w.name}</span>
                                    <input type="number" defaultValue={w.points} className="w-16 p-1 border border-gray-border rounded text-right" />
                                </label>
                             ))}
                        </div>
                    </SettingsCard>
                </div>

                {/* --- Column 2 --- */}
                <div className="space-y-8">
                    <SettingsCard title="Integrations & API Keys" subtitle="Manage external service credentials." icon={<KeyIcon className="w-6 h-6"/>}>
                        <div className="space-y-4">
                            <div>
                                <label className="font-semibold text-charcoal">Payment Gateway (Stripe)</label>
                                <div className="relative">
                                    <input type={showApiKeys ? 'text' : 'password'} defaultValue={settings.apiKeys.stripe} className="w-full mt-1 p-2 border border-gray-border rounded font-mono text-sm" />
                                </div>
                            </div>
                             <div>
                                <label className="font-semibold text-charcoal">Email Service (SendGrid)</label>
                                <div className="relative">
                                    <input type={showApiKeys ? 'text' : 'password'} defaultValue={settings.apiKeys.sendGrid} className="w-full mt-1 p-2 border border-gray-border rounded font-mono text-sm" />
                                </div>
                            </div>
                             <div>
                                <label className="font-semibold text-charcoal">Analytics Tracking ID (GA)</label>
                                <div className="relative">
                                    <input type={showApiKeys ? 'text' : 'password'} defaultValue={settings.apiKeys.googleAnalytics} className="w-full mt-1 p-2 border border-gray-border rounded font-mono text-sm" />
                                </div>
                            </div>
                            <button onClick={() => setShowApiKeys(!showApiKeys)} className="text-sm text-info font-semibold flex items-center gap-1">
                                <EyeIcon className="w-4 h-4" /> {showApiKeys ? 'Hide Keys' : 'Show Keys'}
                            </button>
                        </div>
                    </SettingsCard>

                     <SettingsCard title="System Health & Security" subtitle="Platform status and security controls." icon={<ShieldCheckIcon className="w-6 h-6"/>}>
                        <div className="space-y-4">
                            <label className="flex items-center justify-between p-3 bg-gray-light/60 rounded-lg border border-gray-border">
                                <div>
                                    <h3 className="font-bold text-charcoal">System Maintenance Mode</h3>
                                    <p className="text-xs text-gray">Redirects non-admins to a maintenance page.</p>
                                </div>
                                <input type="checkbox" className="toggle-checkbox" defaultChecked={settings.system.maintenanceMode} />
                            </label>
                            <button className="w-full p-3 text-left font-semibold bg-gray-light/60 rounded-lg border border-gray-border hover:border-charcoal">Global Audit Log Access</button>
                             <button className="w-full p-3 text-left font-semibold bg-red-50 text-error rounded-lg border border-red-200 hover:border-error">Force Universal Password Reset</button>
                        </div>
                    </SettingsCard>
                </div>

                {/* --- Column 3 --- */}
                 <div className="space-y-8">
                     <SettingsCard title="Content & Automation" subtitle="Manage default email templates and content." icon={<ListBulletIcon className="w-6 h-6"/>}>
                        <div className="space-y-4">
                            <div>
                                <label className="font-bold text-charcoal">Welcome Email Template</label>
                                <textarea defaultValue={settings.templates.welcomeEmail} className="w-full h-32 mt-1 p-2 text-sm font-mono border border-gray-border rounded"/>
                            </div>
                             <div className="mt-4 pt-4 border-t border-gray-border">
                                <label className="font-bold text-charcoal">Default Rejection Reasons</label>
                                <div className="space-y-2 mt-2">
                                    {rejectionReasons.map((reason, index) => (
                                        <div key={index} className="flex items-center justify-between p-2 bg-gray-light/60 rounded-lg border border-gray-border">
                                            <p className="text-sm text-charcoal flex-1">{reason}</p>
                                            <button onClick={() => handleRemoveReason(index)} className="p-1 text-error hover:bg-error/10 rounded-full">
                                                <TrashIcon className="w-4 h-4"/>
                                            </button>
                                        </div>
                                    ))}
                                    <div className="flex gap-2">
                                        <input 
                                            type="text" 
                                            value={newReason}
                                            onChange={e => setNewReason(e.target.value)}
                                            placeholder="Add new reason..." 
                                            className="flex-1 p-2 border border-gray-border rounded text-sm"
                                        />
                                        <button onClick={handleAddReason} className="p-2 bg-gold text-charcoal rounded hover:bg-gold-light">
                                            <PlusCircleIcon className="w-5 h-5"/>
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t border-gray-border">
                                <label className="font-bold text-charcoal">SEO Backlink URL Structure</label>
                                <input type="text" defaultValue={settings.templates.seoBacklinkUrl} className="w-full mt-1 p-2 border border-gray-border rounded font-mono text-sm" />
                            </div>
                        </div>
                    </SettingsCard>
                </div>
            </div>
            
            <footer className="mt-8 text-right">
                <button className="py-3 px-8 bg-gold text-charcoal font-bold text-lg rounded-lg shadow-lg hover:bg-gold-light transition-transform transform hover:scale-105">
                    Save All Settings
                </button>
            </footer>
        </div>
    );
};

export default AdminSettings;
