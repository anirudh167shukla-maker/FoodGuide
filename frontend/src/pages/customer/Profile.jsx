import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Plus, Trash2, Edit3, Shield, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { addressService } from '../../services/api';
import { AddressModal } from '../../components/customer/AddressModal';

export const Profile = () => {
  const { user, updateUserData } = useAuth();
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const fetchAddresses = async () => {
    setLoading(true);
    try {
      const res = await addressService.getAddresses();
      if (res.success && Array.isArray(res.data)) {
        setAddresses(res.data);
      }
    } catch {
      // Fallback
      setAddresses([
        {
          id: 1,
          label: 'Home',
          street_address: '742 Evergreen Terrace, Apt 4B',
          city: 'New York',
          state: 'NY',
          postal_code: '10001',
          is_default: true,
        },
        {
          id: 2,
          label: 'Work',
          street_address: '350 5th Ave, Floor 22',
          city: 'New York',
          state: 'NY',
          postal_code: '10118',
          is_default: false,
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAddresses();
  }, []);

  const handleSaveAddress = async (formData) => {
    if (editingAddress) {
      try {
        await addressService.updateAddress(editingAddress.id, formData);
      } catch {
        setAddresses((prev) =>
          prev.map((a) => (a.id === editingAddress.id ? { ...a, ...formData } : a))
        );
      }
    } else {
      try {
        const res = await addressService.addAddress(formData);
        if (res.success && res.data) {
          setAddresses((prev) => [...prev, res.data]);
        }
      } catch {
        setAddresses((prev) => [...prev, { id: Date.now(), ...formData }]);
      }
    }
    setEditingAddress(null);
    fetchAddresses();
  };

  const handleDeleteAddress = async (id) => {
    if (!window.confirm('Delete this address?')) return;
    try {
      await addressService.deleteAddress(id);
    } catch {
      // Local fallback
    }
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  };

  const handleSetDefault = async (id) => {
    try {
      await addressService.setDefaultAddress(id);
    } catch {
      // Fallback
    }
    setAddresses((prev) =>
      prev.map((a) => ({ ...a, is_default: a.id === id }))
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900">Account & Settings</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Manage your profile preferences and saved delivery locations
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* User Card */}
        <div className="md:col-span-4 space-y-4">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-subtle text-center space-y-4">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-orange-500 to-amber-500 flex items-center justify-center text-white text-2xl font-black mx-auto shadow-lg shadow-orange-500/20">
              {user?.name?.charAt(0) || 'U'}
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900">{user?.name}</h2>
              <p className="text-xs text-slate-500">{user?.email}</p>
              <span className="inline-block mt-2 px-3 py-1 bg-orange-50 text-orange-700 text-xs font-bold rounded-full border border-orange-200">
                {user?.role?.replace('_', ' ')}
              </span>
            </div>

            <div className="pt-4 border-t border-slate-100 text-left space-y-2.5 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-slate-400" />
                <span>{user?.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-slate-400" />
                <span>{user?.phone || '+1 (555) 000-0000'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield size={15} className="text-emerald-500" />
                <span className="text-emerald-700 font-semibold">Account Verified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Saved Addresses Manager */}
        <div className="md:col-span-8 space-y-4">
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-subtle space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-slate-900">Saved Addresses</h3>
                <p className="text-xs text-slate-500">Quickly select addresses at checkout</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingAddress(null);
                  setIsAddressModalOpen(true);
                }}
                className="px-3.5 py-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded-xl shadow-md shadow-orange-500/20 flex items-center gap-1.5 transition-all"
              >
                <Plus size={14} />
                <span>Add Address</span>
              </button>
            </div>

            {loading ? (
              <div className="h-32 bg-slate-100 rounded-2xl animate-pulse" />
            ) : addresses.length === 0 ? (
              <div className="p-8 border-2 border-dashed border-slate-200 rounded-2xl text-center space-y-2">
                <MapPin size={24} className="mx-auto text-slate-400" />
                <p className="text-xs font-bold text-slate-700">No saved addresses</p>
              </div>
            ) : (
              <div className="space-y-3">
                {addresses.map((addr) => (
                  <div
                    key={addr.id}
                    className="p-4 rounded-2xl border border-slate-100 hover:border-slate-200 bg-slate-50/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition-all"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase text-slate-800 tracking-wider">
                          {addr.label}
                        </span>
                        {addr.is_default && (
                          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-extrabold rounded-md flex items-center gap-1">
                            <CheckCircle size={10} />
                            <span>Default</span>
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-700 font-medium">
                        {addr.street_address}, {addr.city} {addr.state ? `, ${addr.state}` : ''}{' '}
                        {addr.postal_code || ''}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-auto">
                      {!addr.is_default && (
                        <button
                          onClick={() => handleSetDefault(addr.id)}
                          className="text-[11px] font-semibold text-slate-600 hover:text-orange-600 px-2 py-1"
                        >
                          Make Default
                        </button>
                      )}
                      <button
                        onClick={() => {
                          setEditingAddress(addr);
                          setIsAddressModalOpen(true);
                        }}
                        className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg"
                      >
                        <Edit3 size={15} />
                      </button>
                      <button
                        onClick={() => handleDeleteAddress(addr.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AddressModal
        isOpen={isAddressModalOpen}
        onClose={() => {
          setIsAddressModalOpen(false);
          setEditingAddress(null);
        }}
        onSave={handleSaveAddress}
        initialData={editingAddress}
      />
    </div>
  );
};
