import React from 'react';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { motion } from 'motion/react';

export const Contact = () => {
  const [formState, setFormState] = React.useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      <section className="text-center max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Contact Us</h1>
        <p className="text-xl text-gray-600 leading-relaxed">
          Have questions about our phones or installment plans? We're here to help. Reach out to us via any of the channels below.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <Phone className="text-amber-600 w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Call Us</h3>
              <p className="text-gray-600 text-sm mb-1">{CONTACT_INFO.phone1}</p>
              <p className="text-gray-600 text-sm">{CONTACT_INFO.phone2}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <MessageCircle className="text-amber-600 w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">WhatsApp</h3>
              <a
                href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                className="text-amber-600 font-bold text-sm hover:underline"
              >
                Chat with us now
              </a>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <MapPin className="text-amber-600 w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Visit Us</h3>
              <p className="text-gray-600 text-sm leading-snug">{CONTACT_INFO.location}</p>
            </div>
            <div className="bg-gray-50 p-6 rounded-3xl border border-gray-100">
              <Clock className="text-amber-600 w-8 h-8 mb-4" />
              <h3 className="font-bold text-lg mb-2">Working Hours</h3>
              <p className="text-gray-600 text-sm">{CONTACT_INFO.hours}</p>
            </div>
          </div>

          <div className="bg-black text-white p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-4">Follow Our Socials</h3>
            <p className="text-gray-400 mb-6">Stay updated with our latest arrivals and flash sales.</p>
            <div className="flex flex-wrap gap-4">
              <span className="bg-white/10 px-4 py-2 rounded-full text-sm font-mono text-amber-500 border border-white/10">
                Instagram: {CONTACT_INFO.socials.instagram}
              </span>
              <span className="bg-white/10 px-4 py-2 rounded-full text-sm font-mono text-amber-500 border border-white/10">
                TikTok: {CONTACT_INFO.socials.tiktok}
              </span>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
          <h2 className="text-2xl font-bold mb-8">Send us a Message</h2>
          {formState === 'success' ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Message Sent!</h3>
              <p className="text-gray-500">Thank you for reaching out. We'll get back to you shortly.</p>
              <button
                onClick={() => setFormState('idle')}
                className="mt-8 text-amber-600 font-bold hover:underline"
              >
                Send another message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Full Name</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Phone Number</label>
                <input
                  required
                  type="tel"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                  placeholder="e.g. 0244 000 000"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all resize-none"
                  placeholder="How can we help you?"
                ></textarea>
              </div>
              <button
                disabled={formState === 'submitting'}
                className="w-full bg-black text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-gray-800 transition-all disabled:opacity-50"
              >
                {formState === 'submitting' ? 'Sending...' : (
                  <>
                    Send Message <Send className="w-5 h-5" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map Embed */}
      <section className="bg-gray-100 rounded-3xl overflow-hidden h-[500px] relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.814237198144!2d-0.2110595!3d5.5723466!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9982422776c5%3A0x889895690334812b!2sCircle%20Mall!5e0!3m2!1sen!2sgh!4v1710000000000!5m2!1sen!2sgh"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
};
