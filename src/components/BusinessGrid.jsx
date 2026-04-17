import React, { useEffect, useState, useCallback } from 'react';
import { supabase } from '../supabaseClient';
import BusinessCard from './BusinessCard';

const BusinessGrid = ({ refreshKey }) => {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBusinesses = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('Addis link')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBusinesses(data || []);
    } catch (error) {
      console.error('Error fetching businesses:', error.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBusinesses();
  }, [fetchBusinesses, refreshKey]);

  if (loading && businesses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 space-y-4">
        <div className="h-12 w-12 border-4 border-blue-600/20 border-t-blue-600 rounded-full animate-spin"></div>
        <p className="text-gray-400 font-medium animate-pulse uppercase tracking-widest text-xs">
          Loading Directory...
        </p>
      </div>
    );
  }

  if (businesses.length === 0) {
    return (
      <div className="text-center py-24 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
        <p className="text-gray-400 text-lg">No businesses registered yet.</p>
        <p className="text-gray-300 text-sm mt-1">Be the first to join the directory!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {businesses.map((biz) => (
        <BusinessCard key={biz.id} business={biz} />
      ))}
    </div>
  );
};

export default BusinessGrid;
