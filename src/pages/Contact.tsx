import { useTranslation } from 'react-i18next';
import { MapPin, Phone, Mail, Clock, Send, Instagram, Facebook, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function Contact() {
  const { t } = useTranslation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Your message has been sent successfully!');
    (e.target as HTMLFormElement).reset();
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative h-[40vh] min-h-[300px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=2000&q=80" 
            alt="Contact Us" 
            className="w-full h-full object-cover brightness-[0.25]"
          />
        </div>
        <div className="relative z-10 text-center px-4">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-6xl font-serif font-bold text-[var(--color-gold-400)] mb-4 tracking-tight"
          >
            {t('contact')}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-300 max-w-2xl mx-auto font-light"
          >
            We would love to hear from you. Get in touch for reservations, feedback, or any inquiries.
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-20 lg:py-24">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Contact Info */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row lg:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-[var(--color-gold-500)]/20 transition-all hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)]">
              <div className="p-3 rounded-2xl border border-[var(--color-gold-500)]/40 text-[var(--color-gold-600)] shrink-0 bg-orange-50/30">
                <MapPin className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-gray-900 text-lg mb-1 font-sans">Our Location</h3>
                <p className="text-gray-600 leading-relaxed font-light">
                  123 Food Street, Gulberg<br />Lahore, Pakistan
                </p>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row lg:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-[var(--color-gold-500)]/20 transition-all hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)]">
              <div className="p-3 rounded-2xl border border-[var(--color-gold-500)]/40 text-[var(--color-gold-600)] shrink-0 bg-orange-50/30">
                <Phone className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-gray-900 text-lg mb-1 font-sans">Phone Number</h3>
                <p className="text-gray-600 leading-relaxed font-light">
                  +92 300 1234567<br />+92 42 3456789
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row lg:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-[var(--color-gold-500)]/20 transition-all hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)]">
              <div className="p-3 rounded-2xl border border-[var(--color-gold-500)]/40 text-[var(--color-gold-600)] shrink-0 bg-orange-50/30">
                <Mail className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-gray-900 text-lg mb-1 font-sans">Email Address</h3>
                <p className="text-gray-600 leading-relaxed font-light">
                  info@umarkhayam.com
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row lg:flex-row gap-5 items-start bg-white p-6 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-[var(--color-gold-500)]/20 transition-all hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)]">
              <div className="p-3 rounded-2xl border border-[var(--color-gold-500)]/40 text-[var(--color-gold-600)] shrink-0 bg-orange-50/30">
                <Clock className="w-6 h-6 stroke-[1.5]" />
              </div>
              <div className="pt-1">
                <h3 className="font-semibold text-gray-900 text-lg mb-1 font-sans">Opening Hours</h3>
                <p className="text-gray-600 leading-relaxed font-light">
                  Mon - Sun<br />12:00 PM - 1:00 AM
                </p>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <motion.div variants={itemVariants} className="bg-[var(--color-surface-dark)] p-8 sm:p-12 rounded-3xl border border-gray-700 shadow-2xl relative overflow-hidden">
              {/* Subtle background pattern/texture */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }}></div>
              
              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl font-serif font-medium text-[var(--color-gold-400)] mb-10 tracking-wide">Send us a message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300 tracking-wide">First Name</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-3.5 bg-black/20 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] outline-none transition-all placeholder:text-gray-500 font-light"
                        placeholder="John"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-300 tracking-wide">Last Name</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-3.5 bg-black/20 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] outline-none transition-all placeholder:text-gray-500 font-light"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 tracking-wide">Email Address</label>
                    <input 
                      type="email" 
                      required
                      className="w-full px-4 py-3.5 bg-black/20 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] outline-none transition-all placeholder:text-gray-500 font-light"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-300 tracking-wide">Message</label>
                    <textarea 
                      required
                      rows={4}
                      className="w-full px-4 py-3.5 bg-black/20 text-white rounded-xl border border-[var(--color-gold-500)]/30 focus:border-[var(--color-gold-500)] focus:ring-1 focus:ring-[var(--color-gold-500)] outline-none transition-all resize-none placeholder:text-gray-500 font-light"
                      placeholder="How can we help you today?"
                    ></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full sm:w-auto px-10 py-4 mt-4 bg-gradient-to-r from-[var(--color-gold-600)] via-[var(--color-gold-400)] to-[var(--color-gold-600)] text-gray-900 rounded-xl font-bold transition-all shadow-[0_0_20px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:brightness-110 flex items-center justify-center gap-2 text-lg transform hover:-translate-y-0.5"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Map Section - Full Width boxed style matching the image */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.6 }}
           className="w-full rounded-2xl overflow-hidden shadow-sm border border-gray-200 relative h-[400px] bg-white p-2"
        >
          <div className="w-full h-full rounded-xl overflow-hidden bg-gray-100">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d108852.17983696541!2d74.194303!3d31.5101684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39190483e58107d9%3A0xc23abe6ccc7e2462!2sLahore%2C%20Punjab%2C%20Pakistan!5e0!3m2!1sen!2s!4v1689255678901!5m2!1sen!2s" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={false} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale opacity-90 transition-all duration-700 hover:grayscale-0 hover:opacity-100"
            ></iframe>
          </div>
        </motion.div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="#"
        className="fixed bottom-8 right-8 bg-[#25D366] text-white p-4 rounded-full shadow-2xl shadow-green-500/30 hover:scale-110 transition-transform z-50 flex items-center justify-center"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

