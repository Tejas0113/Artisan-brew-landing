import { useState } from 'react';
import { MapPin, Phone, Mail, CheckCircle2, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    let valid = true;
    const newErrors = { name: '', email: '', message: '' };
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      valid = false;
    }
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Valid email is required';
      valid = false;
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
      valid = false;
    }
    
    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setIsSubmitted(true);
      // Normally would send to API here
      setTimeout(() => {
        setFormData({ name: '', email: '', message: '' });
        setIsSubmitted(false);
      }, 5000);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-amber-950 mb-6">Get in Touch</h2>
            <p className="text-amber-900/70 text-lg mb-12">
              Have a question about our sourcing, want to host an event, or just want to say hi? We'd love to hear from you.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full text-amber-900 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-950 mb-1">Visit Us</h4>
                  <p className="text-amber-900/70">123 Artisan Ave, Coffee District<br/>New York, NY 10001</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full text-amber-900 shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-950 mb-1">Call Us</h4>
                  <p className="text-amber-900/70">(555) 123-4567</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-amber-100 p-3 rounded-full text-amber-900 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-amber-950 mb-1">Email Us</h4>
                  <p className="text-amber-900/70">hello@artisanbrew.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-8 md:p-10 rounded-3xl shadow-sm border border-amber-100/50">
            {isSubmitted ? (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-green-600 mb-6" />
                <h3 className="text-2xl font-bold text-amber-950 mb-2">Message Sent!</h3>
                <p className="text-amber-900/70">Thank you for reaching out. We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-amber-950 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.name ? 'border-red-500 focus:ring-red-500' : 'border-amber-200 focus:ring-amber-500'} focus:outline-none focus:ring-2 transition-all text-amber-950`}
                    placeholder="John Doe"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-amber-950 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.email ? 'border-red-500 focus:ring-red-500' : 'border-amber-200 focus:ring-amber-500'} focus:outline-none focus:ring-2 transition-all text-amber-950`}
                    placeholder="john@example.com"
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-amber-950 mb-2">Message</label>
                  <textarea 
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className={`w-full px-4 py-3 rounded-xl bg-white border ${errors.message ? 'border-red-500 focus:ring-red-500' : 'border-amber-200 focus:ring-amber-500'} focus:outline-none focus:ring-2 transition-all resize-none text-amber-950`}
                    placeholder="How can we help you?"
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-amber-900 text-amber-50 rounded-xl font-bold hover:bg-amber-950 transition-colors flex items-center justify-center gap-2 mt-4"
                >
                  Send Message
                  <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
