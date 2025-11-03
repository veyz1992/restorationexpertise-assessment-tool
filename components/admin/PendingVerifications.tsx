

import React, { useState, useEffect } from 'react';
import { PENDING_VERIFICATIONS_DATA, PendingVerification } from '../../lib/mockData';
import { EyeIcon, CheckCircleIcon, XMarkIcon, DocumentCheckIcon, DocumentTextIcon, ExclamationTriangleIcon } from '../icons';
import RejectModal from './RejectModal';

const PendingVerifications: React.FC = () => {
    const [verifications, setVerifications] = useState(PENDING_VERIFICATIONS_DATA);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<PendingVerification | null>(null);
    const [time, setTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setTime(new Date()), 60000); // Update every minute
        return () => clearInterval(timer);
    }, []);

    const handleApprove = (id: number) => {
        setVerifications(verifications.filter(v => v.id !== id));
        // Here you would call an API to approve the user
    };

    const openRejectModal = (user: PendingVerification) => {
        setSelectedUser(user);
        setIsRejectModalOpen(true);
    };

    const handleReject = (reason: string) => {
        if (!selectedUser) return;
        console.log(`Rejecting ${selectedUser.name} for reason: ${reason}`);
        setVerifications(verifications.filter(v => v.id !== selectedUser.id));
        setIsRejectModalOpen(false);
        setSelectedUser(null);
    };

    const calculateTimeInQueue = (joinDate: string) => {
        const diff = time.getTime() - new Date(joinDate).getTime();
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        if (days > 0) return `${days}d ${hours}h`;
        return `${hours}h`;
    };
    
    return (
        <>
            <RejectModal 
                isOpen={isRejectModalOpen}
                onClose={() => setIsRejectModalOpen(false)}
                onSubmit={handleReject}
                userName={selectedUser?.name || ''}
            />
            <div className="p-8">
                <div className="mb-6">
                    <h1 className="font-sora text-3xl font-bold text-charcoal">Verification Queue</h1>
                    <p className="text-gray mt-1">Review and process new members waiting for account activation.</p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-border overflow-hidden">
                    <table className="min-w-full divide-y divide-gray-border">
                        <thead className="bg-gray-light">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Company Name</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Time in Queue</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Document Status</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Risk</th>
                                <th className="px-6 py-4 text-right text-xs font-bold text-charcoal uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-border">
                            {verifications.map((verification) => (
                                <tr key={verification.id} className="hover:bg-gray-light/50">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center">
                                            <div className="text-sm font-semibold text-charcoal">{verification.name}</div>
                                            <div className="flex items-center ml-2 space-x-1.5" title="Document Status (License, Insurance)">
                                                <span
                                                    title="License"
                                                    className={`w-2.5 h-2.5 rounded-full ${
                                                        verification.documentStatus.license === 'uploaded' ? 'bg-success' : 'bg-error'
                                                    }`}
                                                ></span>
                                                <span
                                                    title="Insurance"
                                                    className={`w-2.5 h-2.5 rounded-full ${
                                                        verification.documentStatus.insurance === 'uploaded' ? 'bg-success' : 'bg-error'
                                                    }`}
                                                ></span>
                                            </div>
                                        </div>
                                        <div className="text-sm text-gray">{verification.location}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray font-mono">{calculateTimeInQueue(verification.joinDate)}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <div className="flex items-center space-x-3">
                                            <div className={`flex items-center ${verification.documentStatus.license === 'uploaded' ? 'text-success' : 'text-gray'}`}>
                                                {verification.documentStatus.license === 'uploaded' ? <DocumentCheckIcon className="w-5 h-5 mr-1.5"/> : <DocumentTextIcon className="w-5 h-5 mr-1.5"/>} License
                                            </div>
                                             <div className={`flex items-center ${verification.documentStatus.insurance === 'uploaded' ? 'text-success' : 'text-gray'}`}>
                                                {verification.documentStatus.insurance === 'uploaded' ? <DocumentCheckIcon className="w-5 h-5 mr-1.5"/> : <DocumentTextIcon className="w-5 h-5 mr-1.5"/>} Insurance
                                            </div>
                                        </div>
                                    </td>
                                     <td className="px-6 py-4 whitespace-nowrap">
                                        {verification.riskLevel === 'High' ? (
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-warning/20 text-warning items-center">
                                                <ExclamationTriangleIcon className="w-4 h-4 mr-1.5" /> High
                                            </span>
                                        ) : (
                                            <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-success/20 text-success">
                                                Normal
                                            </span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <div className="flex justify-end space-x-2">
                                            <button className="p-2 text-info hover:bg-info/10 rounded-full transition-colors" title="View Details">
                                                <EyeIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => openRejectModal(verification)} className="p-2 text-error hover:bg-error/10 rounded-full transition-colors" title="Reject">
                                                <XMarkIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => handleApprove(verification.id)} className="p-2 text-success hover:bg-success/10 rounded-full transition-colors" title="Approve">
                                                <CheckCircleIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                             {verifications.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="text-center py-12 text-gray">
                                        <div className="text-2xl mb-2">🎉</div>
                                        <h3 className="font-semibold text-charcoal">All caught up!</h3>
                                        <p>There are no new verifications at this time.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default PendingVerifications;