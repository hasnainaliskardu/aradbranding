import React, { useState } from 'react';
import { Product } from '../types';
import { useCurrency } from '../hooks/useCurrency';

const CloseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const DownloadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);

const ProductInquiryModal = ({ product, onClose }: { product: Product; onClose: () => void; }) => {
    const { formatPrice } = useCurrency();
    const formInputClasses = "mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-gold focus:border-gold";
    const formLabelClasses = "block text-sm font-medium text-gray-700 dark:text-gray-300";

    const [destination, setDestination] = useState('');
    const [shippingEstimate, setShippingEstimate] = useState<{ cost: number; time: string } | null>(null);
    const [isCalculating, setIsCalculating] = useState(false);

    const googleCalendarLink = `https://www.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(`Meeting Request: Arad Branding - ${product.name}`)}&details=${encodeURIComponent(`I would like to schedule a meeting to discuss the purchase of ${product.name}.`)}`;
    
    const handleCalculateShipping = () => {
        if (!destination || !product.shippingWeightKg) return;
        setIsCalculating(true);
        setShippingEstimate(null);

        // Simulate an API call for shipping calculation
        setTimeout(() => {
            // Mock calculation: $0.5 per kg base rate, plus a random factor for destination
            const baseRateUSD = 0.5;
            const destinationFactor = 1 + Math.random(); // Simulate variability
            const cost = product.shippingWeightKg! * baseRateUSD * destinationFactor;

            // Mock delivery time based on origin
            const time = product.origin.toLowerCase().includes('iran') || product.origin.toLowerCase().includes('pakistan') 
                ? '7-14 business days' 
                : '15-25 business days';
            
            setShippingEstimate({ cost, time });
            setIsCalculating(false);
        }, 1000);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 z-[100] flex justify-center items-center p-4 animate-fade-in-up" style={{ animationDuration: '0.3s' }} onClick={onClose}>
            <div className="bg-light-bg dark:bg-dark-bg rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="sticky top-0 bg-light-bg dark:bg-dark-bg p-4 flex justify-between items-center border-b border-gray-200 dark:border-gray-700 z-10">
                    <h2 className="text-2xl font-bold text-royal-blue dark:text-white">{product.name}</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gold dark:text-gray-400 dark:hover:text-gold transition">
                        <CloseIcon />
                    </button>
                </div>

                <div className="p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Column: Image, Specs, Shipping */}
                        <div>
                            <img src={product.image} alt={product.name} className="w-full h-64 object-cover rounded-lg shadow-md mb-6" />
                            
                            {/* Technical Specs */}
                            <h3 className="text-xl font-bold text-royal-blue dark:text-white mb-2">Technical Specifications</h3>
                             {product.dataSheetUrl && (
                                <a
                                    href={product.dataSheetUrl}
                                    download
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mb-4 flex items-center justify-center w-full text-center bg-royal-blue text-white font-bold py-2 px-4 rounded-full hover:bg-opacity-90 transition"
                                >
                                    <DownloadIcon />
                                    Download Data Sheet (PDF)
                                </a>
                            )}
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-md border border-gray-200 dark:border-gray-700 text-sm mb-6">
                                <ul className="space-y-2">
                                    {Object.entries(product.specifications).map(([key, value]) => (
                                        <li key={key} className="flex justify-between">
                                            <span className="font-semibold text-gray-600 dark:text-gray-400">{key}:</span>
                                            <span className="text-gray-800 dark:text-gray-200">{value}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Shipping Details */}
                            <h3 className="text-xl font-bold text-royal-blue dark:text-white mb-2">Shipping Details</h3>
                            <div className="bg-white dark:bg-gray-800 p-4 rounded-md border border-gray-200 dark:border-gray-700 text-sm">
                                <p className="mb-2"><span className="font-semibold">Origin:</span> {product.origin}</p>
                                <div className="space-y-2">
                                    <label htmlFor="destination" className="font-semibold">Destination:</label>
                                    <input
                                        type="text"
                                        id="destination"
                                        value={destination}
                                        onChange={(e) => setDestination(e.target.value)}
                                        placeholder="Enter City, Country"
                                        className="w-full px-3 py-2 bg-gray-100 dark:bg-gray-700 border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-gold"
                                    />
                                    <button 
                                        onClick={handleCalculateShipping}
                                        disabled={isCalculating || !destination}
                                        className="w-full bg-gold text-royal-blue font-bold py-2 px-4 rounded-full hover:bg-opacity-90 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                                    >
                                        {isCalculating ? 'Calculating...' : 'Calculate Shipping Estimate'}
                                    </button>
                                </div>
                                {shippingEstimate && (
                                    <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-600 animate-fade-in-up" style={{ animationDuration: '0.5s' }}>
                                        <h4 className="font-bold text-md mb-2">Estimate for {destination}:</h4>
                                        <p><span className="font-semibold">Estimated Cost:</span> {formatPrice(shippingEstimate.cost)}</p>
                                        <p><span className="font-semibold">Estimated Delivery:</span> {shippingEstimate.time}</p>
                                    </div>
                                )}
                            </div>

                        </div>

                        {/* Right Column: Details, Pricing, Form */}
                        <div>
                            <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-inner">
                                <h3 className="text-xl font-bold text-gold">Product Inquiry</h3>
                                <p className="mt-2 text-gray-600 dark:text-gray-400">{product.description}</p>
                                <div className="mt-4 text-3xl font-bold text-royal-blue dark:text-gold">
                                    <span className="text-sm text-gray-500 dark:text-gray-400 font-medium block">Price per {product.size.unit}</span>
                                    {formatPrice(product.priceUSD)}
                                </div>
                                <a
                                    href={googleCalendarLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-4 block w-full text-center bg-blue-600 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-700 transition"
                                >
                                    Book a Meeting
                                </a>
                            </div>

                            <form className="mt-6 space-y-4">
                                <div>
                                    <label htmlFor="name" className={formLabelClasses}>Full Name</label>
                                    <input type="text" name="name" id="name" className={formInputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="email" className={formLabelClasses}>Email Address</label>
                                    <input type="email" name="email" id="email" className={formInputClasses} />
                                </div>
                                <div>
                                    <label htmlFor="message" className={formLabelClasses}>Your Message</label>
                                    <textarea id="message" name="message" rows={3} placeholder={`I'm interested in ${product.name}...`} className={formInputClasses}></textarea>
                                </div>
                                <div>
                                    <button type="submit" className="w-full bg-gold text-royal-blue font-bold py-3 px-6 rounded-full text-lg hover:bg-opacity-90 transition">
                                        Send Inquiry
                                    </button>
                                </div>
                            </form>
                             <div className="mt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                                <p>Or contact us directly:</p>
                                <p>Email: info@aradbranding.com | WhatsApp: +123456789</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductInquiryModal;