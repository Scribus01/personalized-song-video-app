'use client';

import { supabase } from '../lib/supabase';
import { useState } from 'react';
import { Music, Mail, Calendar, Mic2, Heart, CheckCircle, Loader2, Sparkles, Bot, CreditCard, Video } from 'lucide-react';

export default function Home() {
  const [formData, setFormData] = useState({
    recipientName: '',
    occasion: '',
    genre: '',
    story: '',
    customerEmail: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [statusLink, setStatusLink] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const occasions = [
    'Birthday',
    'Anniversary',
    'Graduation',
    'Wedding',
    'Valentine\'s Day',
    'Christmas',
    'Mother\'s Day',
    'Father\'s Day',
    'Other'
  ];

  const genres = [
    'Pop',
    'Rock',
    'R&B/Soul',
    'Hip Hop',
    'Country',
    'Jazz',
    'Gospel',
    'Afrobeats',
    'Other'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);
  setErrorMsg('');

  const { data: token, error } = await supabase.rpc('create_order', {
    p_recipient: formData.recipientName.trim(),
    p_occasion: formData.occasion,
    p_genre: formData.genre,
    p_story: formData.story.trim(),
    p_contact: formData.customerEmail.trim(),
  });

  if (error) {
    console.error(error);
    setErrorMsg('Something went wrong. Please try again.');
    setIsSubmitting(false);
    return;
  }

  setStatusLink(`/status/${token}`);
  setSubmitSuccess(true);
  setIsSubmitting(false);
};

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Order Submitted Successfully!
          </h2>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We've received your personalized song request. Check your email for a private link to track your order status.
          </p>
          
          <div className="bg-emerald-50 dark:bg-emerald-900/30 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">Your status link:</p>
            <a 
              href={statusLink}
              className="text-emerald-700 dark:text-emerald-400 font-mono text-sm break-all hover:underline"
            >
              {window.location.origin}{statusLink}
            </a>
          </div>
          
          <button
            onClick={() => {
              setSubmitSuccess(false);
              setFormData({
                recipientName: '',
                occasion: '',
                genre: '',
                story: '',
                customerEmail: ''
              });
            }}
            className="w-full bg-emerald-700 text-white py-3 px-6 rounded-lg font-semibold hover:bg-emerald-800 transition-colors"
          >
            Create Another Song
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-amber-50 dark:from-gray-900 dark:to-gray-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Music className="w-16 h-16 text-emerald-700 dark:text-emerald-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Personalized Song Gift
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Create a unique, heartfelt song for your loved one
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 px-4 py-2 rounded-full text-sm font-medium">
            <Sparkles className="w-4 h-4" />
            Prototype Version - Free Demo
          </div>
        </div>

        {/* Order Form */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border-2 border-emerald-700">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Recipient Name */}
            <div>
              <label htmlFor="recipientName" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                <Heart className="w-4 h-4" />
                Recipient Name *
              </label>
              <input
                type="text"
                id="recipientName"
                name="recipientName"
                value={formData.recipientName}
                onChange={handleChange}
                required
                placeholder="Who is this song for?"
                className="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                style={{ borderColor: '#C68E17' }}
              />
            </div>

            {/* Occasion */}
            <div>
              <label htmlFor="occasion" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                <Calendar className="w-4 h-4" />
                Occasion *
              </label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                style={{ borderColor: '#C68E17' }}
              >
                <option value="">Select an occasion</option>
                {occasions.map(occ => (
                  <option key={occ} value={occ}>{occ}</option>
                ))}
              </select>
            </div>

            {/* Genre */}
            <div>
              <label htmlFor="genre" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                <Mic2 className="w-4 h-4" />
                Music Genre *
              </label>
              <select
                id="genre"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                style={{ borderColor: '#C68E17' }}
              >
                <option value="">Select a genre</option>
                {genres.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Story/Details */}
            <div>
              <label htmlFor="story" className="block text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                Tell Us Their Story *
              </label>
              <textarea
                id="story"
                name="story"
                value={formData.story}
                onChange={handleChange}
                required
                rows="5"
                placeholder="Share details, memories, or special moments that should be included in the song..."
                className="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all resize-none"
                style={{ borderColor: '#C68E17' }}
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                The more details you share, the more personalized your song will be!
              </p>
            </div>

            {/* Customer Email */}
            <div>
              <label htmlFor="customerEmail" className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200 mb-2">
                <Mail className="w-4 h-4" />
                Your Email *
              </label>
              <input
                type="email"
                id="customerEmail"
                name="customerEmail"
                value={formData.customerEmail}
                onChange={handleChange}
                required
                placeholder="We'll send your order status link here"
                className="w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-emerald-600 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all"
                style={{ borderColor: '#C68E17' }}
              />
            </div>

            {/* Pricing Info - Placeholder */}
            <div className="bg-gradient-to-r from-emerald-50 to-amber-50 dark:from-emerald-900/20 dark:to-amber-900/20 rounded-lg p-4 border border-emerald-200 dark:border-emerald-700">
              <p className="flex items-center gap-2 text-sm font-semibold text-emerald-900 dark:text-emerald-200 mb-1">
                <Sparkles className="w-4 h-4" />
                Prototype Demo
              </p>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                This is a free proof-of-concept. Payment processing will be added in the next phase.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-transparent py-4 px-6 rounded-lg font-bold text-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg border-2 text-emerald-700 hover:bg-emerald-700 hover:text-white"
              style={{ borderColor: '#C68E17' }}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center">
                  <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Submitting...
                </span>
              ) : (
                'Create My Personalized Song'
              )}
            </button>
          </form>

          {/* Features - Future Phases */}
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs text-gray-500 dark:text-gray-400 text-center mb-3">
              Coming in future phases:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">
                <Bot className="w-3 h-3 text-emerald-700" />
                AI Lyrics
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">
                <Mic2 className="w-3 h-3 text-emerald-700" />
                ElevenLabs Generation
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">
                <CreditCard className="w-3 h-3 text-emerald-700" />
                Payment Integration
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 rounded-full">
                <Video className="w-3 h-3 text-emerald-700" />
                Video Creation
              </span>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            Your personalized song will be crafted by our team and delivered within 3-5 business days.
          </p>
        </div>
      </div>
    </div>
  );
}
