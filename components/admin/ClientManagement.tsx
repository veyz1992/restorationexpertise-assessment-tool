import React, { useState, useMemo } from 'react';
import { CLIENT_DATA, Client, VerificationStatus } from '../../lib/mockData';
import { MagnifyingGlassIcon } from '../icons';

interface ClientManagementProps {
    onSelectClient: (id: number) => void;
}

const ClientManagement: React.FC<ClientManagementProps> = ({ onSelectClient }) => {
    const [clients] = useState<Client[]>(CLIENT_DATA);
    const [searchTerm, setSearchTerm] = useState('');

    const filteredClients = useMemo(() => {
        if (!searchTerm) return clients;
        return clients.filter(client =>
            client.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.contactEmail.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [clients, searchTerm]);

    const getStatusColor = (status: VerificationStatus) => {
        switch (status) {
            case 'ACTIVE': return 'bg-success/20 text-success';
            case 'PENDING': return 'bg-info/20 text-info';
            case 'ACTION_REQUIRED': return 'bg-warning/20 text-warning';
            case 'REJECTED': return 'bg-error/20 text-error';
            default: return 'bg-gray-200 text-gray-800';
        }
    };
    
    return (
        <div className="p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="font-sora text-3xl font-bold text-charcoal">Client Management</h1>
                    <p className="text-gray mt-1">Search, view, and manage all registered members.</p>
                </div>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search clients..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-64 pl-10 pr-4 py-2 border border-gray-border rounded-lg focus:ring-gold focus:border-gold"
                    />
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <MagnifyingGlassIcon className="w-5 h-5 text-gray"/>
                    </div>
                </div>
            </div>

             <div className="bg-white rounded-2xl shadow-lg border border-gray-border overflow-hidden">
                <table className="min-w-full divide-y divide-gray-border">
                    <thead className="bg-gray-light">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Business Name</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Package Tier</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Last Login</th>
                            <th className="px-6 py-4 text-left text-xs font-bold text-charcoal uppercase tracking-wider">Status</th>
                            <th className="px-6 py-4 text-right text-xs font-bold text-charcoal uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-border">
                        {filteredClients.map((client) => (
                            <tr key={client.id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-semibold text-charcoal">{client.businessName}</div>
                                    <div className="text-sm text-gray">{client.contactEmail}</div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">{client.packageTier}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray">{client.lastLogin}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(client.verificationStatus)}`}>
                                        {client.verificationStatus.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button 
                                        onClick={() => onSelectClient(client.id)}
                                        className="text-gold font-semibold hover:text-gold-dark hover:underline"
                                    >
                                        View Details
                                    </button>
                                </td>
                            </tr>
                        ))}
                         {filteredClients.length === 0 && (
                            <tr>
                                <td colSpan={5} className="text-center py-12 text-gray">
                                    <h3 className="font-semibold text-charcoal">No clients found</h3>
                                    <p>Your search for "{searchTerm}" did not match any clients.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ClientManagement;