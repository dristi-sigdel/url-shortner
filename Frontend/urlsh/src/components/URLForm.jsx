import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createShortUrl } from '../api/urls.js';

export default function URLForm({ onCreated }) {
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const onSubmit = async (values) => {
    setError('');
    setSuccess('');
    try {
      await createShortUrl({ url: values.url });
      reset({ url: '' });
      setSuccess('Short URL created successfully.');
      onCreated?.();
    } catch (e) {
      setError(e?.response?.data?.detail || e.message || 'Failed to create short URL');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', gap: 8, alignItems: 'center', margin: '12px 0' }}>
      <input
        type="url"
        placeholder="Enter a long URL (https://...)"
        {...register('url', { required: true })}
        style={{ flex: 1, padding: '10px 12px', borderRadius: 6, border: '1px solid #ccc' }}
      />
      <button type="submit" disabled={isSubmitting} style={{ padding: '10px 14px', borderRadius: 6, border: '1px solid #111', background: '#111', color: '#fff' }}>
        {isSubmitting ? 'Shortening...' : 'Shorten'}
      </button>
      {error && <div style={{ color: '#b00', marginLeft: 8 }}>{error}</div>}
      {success && <div style={{ color: '#0b6', marginLeft: 8 }}>{success}</div>}
    </form>
  );
}
