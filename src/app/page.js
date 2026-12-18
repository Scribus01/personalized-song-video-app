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
      <div className="min-h-screen bg-white dark:bg-[#121212] flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white dark:bg-[#262626] rounded-2xl shadow-xl p-8 text-center border-2 border-black dark:border-[#C0C0C0]">
          <div className="mb-6">
            <div className="mx-auto w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-black dark:text-[#C0C0C0]" />
            </div>
          </div>
          
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
            Order Submitted Successfully!
          </h2>
          
          <p className="text-gray-700 dark:text-[#C0C0C0] mb-6 font-[family-name:var(--font-inter)]">
            We've received your personalized song request. Check your email for a private link to track your order status.
          </p>
          
          <div className="bg-gray-50 dark:bg-[#121212] rounded-lg p-4 mb-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-[#C0C0C0] mb-2 font-[family-name:var(--font-inter)]">Your status link:</p>
            <a 
              href={statusLink}
              className="text-black dark:text-white font-mono text-sm break-all hover:underline"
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
            className="w-full bg-black text-white py-3 px-6 rounded-lg font-semibold hover:bg-[#262626] transition-colors font-[family-name:var(--font-space-grotesk)]"
          >
            Create Another Song
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-black dark:text-white mb-4 font-[family-name:var(--font-space-grotesk)]">
            Personalized Song Gift
          </h1>
          <p className="text-lg text-gray-700 dark:text-[#C0C0C0] font-[family-name:var(--font-inter)]">
            Create a unique, heartfelt song for your loved one
          </p>
          <div className="mt-4 inline-flex items-center gap-2 bg-gray-100 dark:bg-[#262626] text-black dark:text-[#C0C0C0] px-4 py-2 rounded-full text-sm font-medium border border-gray-300 dark:border-gray-700">
            <Sparkles className="w-4 h-4" />
            Prototype Version - Free Demo
          </div>
        </div>

        {/* Order Form */}
        <div className="bg-white dark:bg-[#262626] rounded-2xl shadow-xl p-8 border-2 border-black dark:border-[#C0C0C0]">
          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Recipient Name */}
            <div>
              <label htmlFor="recipientName" className="flex items-center gap-2 text-sm font-semibold text-black dark:text-white mb-2 font-[family-name:var(--font-inter)]">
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
                className="w-full px-4 py-3 border-2 border-[#C0C0C0] rounded-lg focus:ring-2 focus:ring-black focus:border-transparent dark:bg-[#121212] dark:text-white dark:border-gray-600 transition-all font-[family-name:var(--font-inter)]"
              />
            </div>

            {/* Occasion */}
            <div>
              <label htmlFor="occasion" className="flex items-center gap-2 text-sm font-semibold text-black dark:text-white mb-2 font-[family-name:var(--font-inter)]">
                <Calendar className="w-4 h-4" />
                Occasion *
              </label>
              <select
                id="occasion"
                name="occasion"
                value={formData.occasion}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-[#C0C0C0] rounded-lg focus:ring-2 focus:ring-black focus:border-transparent dark:bg-[#121212] dark:text-white dark:border-gray-600 transition-all font-[family-name:var(--font-inter)]"
              >
                <option value="">Select an occasion</option>
                {occasions.map(occ => (
                  <option key={occ} value={occ}>{occ}</option>
                ))}
              </select>
            </div>

            {/* Genre */}
            <div>
              <label htmlFor="genre" className="flex items-center gap-2 text-sm font-semibold text-black dark:text-white mb-2 font-[family-name:var(--font-inter)]">
                <Mic2 className="w-4 h-4" />
                Music Genre *
              </label>
              <select
                id="genre"
                name="genre"
                value={formData.genre}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 border-2 border-[#C0C0C0] rounded-lg focus:ring-2 focus:ring-black focus:border-transparent dark:bg-[#121212] dark:text-white dark:border-gray-600 transition-all font-[family-name:var(--font-inter)]"
              >
                <option value="">Select a genre</option>
                {genres.map(g => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>

            {/* Story/Details */}
            <div>
              <label htmlFor="story" className="block text-sm font-semibold text-black dark:text-white mb-2 font-[family-name:var(--font-inter)]">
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
                className="w-full px-4 py-3 border-2 border-[#C0C0C0] rounded-lg focus:ring-2 focus:ring-black focus:border-transparent dark:bg-[#121212] dark:text-white dark:border-gray-600 transition-all resize-none font-[family-name:var(--font-inter)]"
              />
              <p className="mt-2 text-sm text-gray-500 dark:text-[#C0C0C0] font-[family-name:var(--font-inter)]">
                The more details you share, the more personalized your song will be!
              </p>
            </div>

            {/* Customer Email */}
            <div>
              <label htmlFor="customerEmail" className="flex items-center gap-2 text-sm font-semibold text-black dark:text-white mb-2 font-[family-name:var(--font-inter)]">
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
                className="w-full px-4 py-3 border-2 border-[#C0C0C0] rounded-lg focus:ring-2 focus:ring-black focus:border-transparent dark:bg-[#121212] dark:text-white dark:border-gray-600 transition-all font-[family-name:var(--font-inter)]"
              />
            </div>

            {/* Pricing Info - Placeholder */}
            <div className="bg-gray-50 dark:bg-[#121212] rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <p className="flex items-center gap-2 text-sm font-semibold text-black dark:text-white mb-1 font-[family-name:var(--font-inter)]">
                <Sparkles className="w-4 h-4" />
                Prototype Demo
              </p>
              <p className="text-sm text-gray-700 dark:text-[#C0C0C0] font-[family-name:var(--font-inter)]">
                This is a free proof-of-concept. Payment processing will be added in the next phase.
              </p>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-transparent py-4 px-6 rounded-lg font-bold text-lg transition-all transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg border-2 border-[#C0C0C0] text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black font-[family-name:var(--font-space-grotesk)]"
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
            <p className="text-xs text-gray-500 dark:text-[#C0C0C0] text-center mb-3 font-[family-name:var(--font-inter)]">
              Coming in future phases:
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[#C0C0C0] px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 font-[family-name:var(--font-inter)]">
                <Bot className="w-3 h-3 text-black dark:text-white" />
                AI Lyrics
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[#C0C0C0] px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 font-[family-name:var(--font-inter)]">
                <Mic2 className="w-3 h-3 text-black dark:text-white" />
                ElevenLabs Generation
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[#C0C0C0] px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 font-[family-name:var(--font-inter)]">
                <CreditCard className="w-3 h-3 text-black dark:text-white" />
                Payment Integration
              </span>
              <span className="flex items-center gap-1 text-xs bg-gray-100 dark:bg-[#262626] text-gray-700 dark:text-[#C0C0C0] px-3 py-1 rounded-full border border-gray-200 dark:border-gray-700 font-[family-name:var(--font-inter)]">
                <Video className="w-3 h-3 text-black dark:text-white" />
                Video Creation
              </span>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 text-center text-sm text-gray-700 dark:text-[#C0C0C0] font-[family-name:var(--font-inter)]">
          <p>
            Your personalized song will be crafted by our team and delivered within 3-5 business days.
          </p>
        </div>
      </div>
    </div>
  );
}
