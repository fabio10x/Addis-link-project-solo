import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const CATEGORIES = [
  "Technology",
  "Health & Wellness",
  "Finance",
  "Food & Beverage",
  "Education",
  "Real Estate",
  "Retail",
  "Media & Entertainment",
  "Other"
];

const RegistrationForm = ({ onRegisterSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    phone: '',
  });
  const [file, setFile] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      alert('Please choose a logo file');
      return;
    }

    setLoading(true);

    try {
      // 1. Upload File to Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random()}.${fileExt}`;
      const filePath = `${fileName}`;

      const { error: uploadError, data } = await supabase.storage
        .from('business-logos')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // 2. Get Public URL
      const { data: { publicUrl } } = supabase.storage
        .from('business-logos')
        .getPublicUrl(filePath);

      // 3. Insert into Table
      const { error: insertError } = await supabase
        .from('Addis link')
        .insert([
          {
            name: formData.name,
            category: formData.category,
            phone: formData.phone,
            image_url: publicUrl,
          },
        ]);

      if (insertError) throw insertError;

      // Reset form
      setFormData({ name: '', category: '', phone: '' });
      setFile(null);
      e.target.reset();

      if (onRegisterSuccess) onRegisterSuccess();
      alert('Business registered successfully!');

    } catch (error) {
      console.error('Error:', error.message);
      alert('Error registering business: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-white shadow-sm border border-gray-100 rounded-xl p-6 mb-12">
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end"
      >
        {/* Business Name */}
        <div className="flex flex-col space-y-1.5">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
            Business Name
          </label>
          <input
            required
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g. Addis Tech"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-300"
          />
        </div>

        {/* Category */}
        <div className="flex flex-col space-y-1.5">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
            Category
          </label>
          <select
            required
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all cursor-pointer appearance-none"
          >
            <option value="" disabled>Select Category</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Phone */}
        <div className="flex flex-col space-y-1.5">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
            Phone Number
          </label>
          <input
            required
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+251 ..."
            className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-lg text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all placeholder:text-gray-300"
          />
        </div>

        {/* Logo File */}
        <div className="flex flex-col space-y-1.5">
          <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">
            Business Logo
          </label>
          <div className="relative group">
            <input
              required
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
            <div className="w-full px-4 py-3 bg-gray-50 border border-dashed border-gray-200 rounded-lg text-gray-500 text-sm flex items-center justify-center group-hover:border-blue-400 group-hover:bg-blue-50/30 transition-all overflow-hidden whitespace-nowrap">
              {file ? file.name : "Choose File"}
            </div>
          </div>
        </div>

        {/* Register Button */}
        <button
          disabled={loading}
          type="submit"
          className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 px-6 rounded-lg shadow-md shadow-blue-700/20 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-widest text-sm"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
