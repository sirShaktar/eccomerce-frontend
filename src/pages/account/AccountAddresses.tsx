import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { MapPin, Plus, Edit2, Trash2, Star, X } from 'lucide-react';
import type { RootState, AppDispatch } from '../../app/store';
import { addAddress, updateAddress, deleteAddress, setDefaultAddress } from '../../features/address/addressSlice';
import type { Address } from '../../features/address/addressSlice';
import toast from 'react-hot-toast';

const emptyForm = {
  label: 'Home',
  firstName: '',
  lastName: '',
  phone: '',
  street: '',
  city: '',
  state: '',
  zip: '',
  country: 'USA',
  isDefault: false,
};

const AddressForm = ({ initial, onSave, onCancel }: { initial?: Address; onSave: (data: typeof emptyForm) => void; onCancel: () => void }) => {
  const [form, setForm] = useState(initial ? {
    label: initial.label,
    firstName: initial.firstName,
    lastName: initial.lastName,
    phone: initial.phone,
    street: initial.street,
    city: initial.city,
    state: initial.state,
    zip: initial.zip,
    country: initial.country,
    isDefault: initial.isDefault,
  } : emptyForm);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
  };

  const inputClass = 'w-full bg-background border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-primary/50';

  return (
    <form onSubmit={handleSubmit} className="bg-[#0f172a] rounded-2xl p-5 border border-primary/30 space-y-4">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-white">{initial ? 'Edit Address' : 'Add New Address'}</h3>
        <button type="button" onClick={onCancel} className="text-muted hover:text-white"><X size={18} /></button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs text-muted mb-1 block">Label</label>
          <select name="label" value={form.label} onChange={handleChange} className={inputClass}>
            <option value="Home">Home</option>
            <option value="Work">Work</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <div className="flex items-end">
          <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
            <input type="checkbox" name="isDefault" checked={form.isDefault} onChange={handleChange} className="accent-primary" />
            Set as default
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="First Name" className={inputClass} required />
        <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Last Name" className={inputClass} required />
      </div>
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number" className={inputClass} required />
      <input name="street" value={form.street} onChange={handleChange} placeholder="Street Address" className={inputClass} required />
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <input name="city" value={form.city} onChange={handleChange} placeholder="City" className={inputClass} required />
        <input name="state" value={form.state} onChange={handleChange} placeholder="State" className={inputClass} required />
        <input name="zip" value={form.zip} onChange={handleChange} placeholder="ZIP Code" className={inputClass} required />
      </div>
      <input name="country" value={form.country} onChange={handleChange} placeholder="Country" className={inputClass} required />

      <div className="flex gap-3 pt-2">
        <button type="submit" className="flex-1 bg-primary hover:bg-secondary text-white py-2.5 rounded-xl text-sm font-medium transition-all">
          {initial ? 'Save Changes' : 'Add Address'}
        </button>
        <button type="button" onClick={onCancel} className="px-6 border border-white/10 text-muted hover:text-white py-2.5 rounded-xl text-sm transition-all">
          Cancel
        </button>
      </div>
    </form>
  );
};

const AccountAddresses = () => {
  const dispatch = useDispatch<AppDispatch>();
  const addresses = useSelector((state: RootState) => state.address.addresses);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Address | null>(null);

  const handleSave = (data: typeof emptyForm) => {
    if (editing) {
      dispatch(updateAddress({ ...editing, ...data }));
      toast.success('Address updated');
    } else {
      dispatch(addAddress(data));
      toast.success('Address added');
    }
    setShowForm(false);
    setEditing(null);
  };

  const handleDelete = (id: string) => {
    if (addresses.length <= 1) {
      toast.error('You must have at least one address');
      return;
    }
    dispatch(deleteAddress(id));
    toast.success('Address deleted');
  };

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">My Addresses</h1>
          <p className="text-muted text-sm">Manage your shipping addresses</p>
        </div>
        {!showForm && !editing && (
          <button onClick={() => setShowForm(true)} className="flex items-center gap-2 bg-primary hover:bg-secondary text-white px-5 py-2.5 rounded-xl text-sm font-medium transition-all">
            <Plus size={16} /> Add Address
          </button>
        )}
      </div>

      {(showForm || editing) && (
        <div className="mb-6">
          <AddressForm
            initial={editing ?? undefined}
            onSave={handleSave}
            onCancel={() => { setShowForm(false); setEditing(null); }}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div key={addr.id} className={`bg-[#0f172a] rounded-2xl p-5 border transition-all ${addr.isDefault ? 'border-primary/50 shadow-[0_0_15px_rgba(139,92,246,0.1)]' : 'border-white/5'}`}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary" />
                <span className="text-sm font-semibold text-white">{addr.label}</span>
                {addr.isDefault && (
                  <span className="text-[10px] bg-primary/20 text-primary px-2 py-0.5 rounded-full border border-primary/30">Default</span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {!addr.isDefault && (
                  <button onClick={() => { dispatch(setDefaultAddress(addr.id)); toast.success('Default address updated'); }} title="Set as default" className="p-1.5 text-muted hover:text-yellow-400 transition-colors">
                    <Star size={16} />
                  </button>
                )}
                <button onClick={() => { setEditing(addr); setShowForm(false); }} className="p-1.5 text-muted hover:text-primary transition-colors">
                  <Edit2 size={16} />
                </button>
                <button onClick={() => handleDelete(addr.id)} className="p-1.5 text-muted hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            <p className="text-sm text-white font-medium">{addr.firstName} {addr.lastName}</p>
            <p className="text-xs text-muted mt-1">{addr.phone}</p>
            <p className="text-xs text-muted mt-2 leading-relaxed">
              {addr.street}<br />
              {addr.city}, {addr.state} {addr.zip}<br />
              {addr.country}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccountAddresses;
