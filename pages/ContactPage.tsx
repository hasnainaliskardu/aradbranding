import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { getGeminiChatResponse } from '../services/geminiService';
import { ChatModel } from '../types';
import { PRODUCTS } from '../constants';

const ContactPage = () => {
  useScrollAnimation();
  const location = useLocation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    website: '',
    productOfInterest: 'General Inquiry',
    message: '',
  });

  const [mapsQuery, setMapsQuery] = useState('');
  const [mapsResponse, setMapsResponse] = useState('');
  const [mapsSources, setMapsSources] = useState<{uri: string, title: string}[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);

  useEffect(() => {
    if (location.state?.productName) {
      setFormData(prev => ({
        ...prev,
        productOfInterest: location.state.productName,
        message: `I am interested in learning more about ${location.state.productName}. Please provide details on pricing, minimum order quantity, and shipping options to my region.`
      }));
    }
  }, [location.state]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        () => {
          setError("Geolocation is required for location-based search. Please enable it in your browser settings.");
        }
      );
    } else {
      setError("Geolocation is not supported by this browser.");
    }
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleMapsSearch = async () => {
    if (!mapsQuery.trim() || !userLocation) return;
    setIsLoading(true);
    setError('');
    setMapsResponse('');
    setMapsSources([]);
    try {
        const res = await getGeminiChatResponse(ChatModel.MAPS, mapsQuery, [], userLocation);
        setMapsResponse(res.text);
        const sources = res.candidates?.[0]?.groundingMetadata?.groundingChunks
            ?.map((chunk: any) => chunk.maps ? { uri: chunk.maps.uri, title: chunk.maps.title } : null)
            .filter(Boolean) || [];
        setMapsSources(sources);
    } catch (err) {
        setError('An error occurred while fetching information. Please try again.');
        console.error(err);
    } finally {
        setIsLoading(false);
    }
  };
  
  const formInputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold";
  const formLabelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300";


  return (
    <div className="pt-16">
      {/* Page Header */}
      <section className="py-20 bg-royal-blue text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold">Contact Us</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">Let's build a prosperous future together. Reach out to start a conversation.</p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg scroll-animation">
              <h2 className="text-2xl font-bold text-royal-blue dark:text-white">Send us a Message</h2>
              <form className="mt-6 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className={formLabelClasses}>Full Name</label>
                      <input type="text" name="name" id="name" value={formData.name} onChange={handleFormChange} className={formInputClasses} />
                    </div>
                    <div>
                      <label htmlFor="email" className={formLabelClasses}>Email Address</label>
                      <input type="email" name="email" id="email" value={formData.email} onChange={handleFormChange} className={formInputClasses} />
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                        <label htmlFor="businessName" className={formLabelClasses}>Business Name</label>
                        <input type="text" name="businessName" id="businessName" value={formData.businessName} onChange={handleFormChange} className={formInputClasses} />
                    </div>
                    <div>
                        <label htmlFor="website" className={formLabelClasses}>Website</label>
                        <input type="url" name="website" id="website" placeholder="https://example.com" value={formData.website} onChange={handleFormChange} className={formInputClasses} />
                    </div>
                </div>
                 <div>
                    <label htmlFor="productOfInterest" className={formLabelClasses}>Product of Interest</label>
                    <select id="productOfInterest" name="productOfInterest" value={formData.productOfInterest} onChange={handleFormChange} className={formInputClasses}>
                        <option value="General Inquiry">General Inquiry</option>
                        {PRODUCTS.map(p => <option key={p.id} value={p.name}>{p.name}</option>)}
                    </select>
                </div>
                <div>
                  <label htmlFor="message" className={formLabelClasses}>Business Details / Message</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleFormChange} placeholder="Tell us about your business and requirements..." className={formInputClasses}></textarea>
                </div>
                <div>
                  <button type="submit" className="w-full bg-gold text-royal-blue font-bold py-3 px-6 rounded-full text-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105">
                    Start a Trade Deal
                  </button>
                </div>
              </form>
            </div>
            
            <div className="scroll-animation" style={{ transitionDelay: '100ms' }}>
              <h2 className="text-2xl font-bold text-royal-blue dark:text-white">Contact Information</h2>
              <div className="mt-6 space-y-4 text-lg text-gray-600 dark:text-gray-400">
                <p><strong>Iran Office:</strong> 123 Azadi Street, Tehran, Iran</p>
                <p><strong>Pakistan Office:</strong> 456 Jinnah Avenue, Karachi, Pakistan</p>
                <p><strong>Email:</strong> info@aradbranding.com</p>
                <p><strong>WhatsApp:</strong> +1 (234) 567-890</p>
              </div>
              <div className="mt-8">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13296.812290494002!2d67.0239103!3d24.8607343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33e06651d4bbf%3A0x9cf92f44555a0c23!2sKarachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1678886543210!5m2!1sen!2s"
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Office Location"
                    className="rounded-lg shadow-md"
                ></iframe>
              </div>
            </div>
            
          </div>
        </div>
      </section>
    </div>
  );
};

// FIX: Add default export to make the component available for import.
export default ContactPage;
