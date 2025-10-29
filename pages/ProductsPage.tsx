import React, { useState, useMemo } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductInquiryModal from '../components/ProductInquiryModal';

const ProductCard = ({ product, onDetailsClick }: { product: Product; onDetailsClick: () => void; }) => {
    return (
        <div className="group perspective-card h-80 scroll-animation">
            <div className="relative w-full h-full cursor-pointer" onClick={onDetailsClick}>
                {/* Front of Card */}
                <div className="absolute w-full h-full card-face bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-end p-6">
                        <h3 className="text-xl font-bold text-white">{product.name}</h3>
                    </div>
                     <div className="absolute top-2 right-2 bg-gold text-royal-blue px-2 py-1 text-xs font-bold rounded">
                        {product.category}
                    </div>
                </div>
                {/* Back of Card */}
                <div className="absolute w-full h-full card-face card-back bg-royal-blue text-white rounded-lg shadow-xl p-6 flex flex-col justify-center items-center text-center">
                    <h4 className="text-xl font-bold text-gold">{product.name}</h4>
                    <p className="mt-2 text-sm text-gray-200">{product.description}</p>
                    <span className="mt-4 inline-block bg-gold text-royal-blue font-bold py-2 px-4 rounded-full text-sm">
                        View Details
                    </span>
                    <div className="mt-4 text-3xl">
                        <span>🇮🇷</span>
                        <span className="mx-2 font-bold text-gold">&harr;</span>
                        <span>🇵🇰</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FilterSelect = ({ label, value, onChange, options, placeholder }: { label: string, value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: {value: string, label: string}[], placeholder: string }) => (
    <div className="w-full sm:w-auto">
        <label className="sr-only">{label}</label>
        <select
            value={value}
            onChange={onChange}
            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-full bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-gold transition"
        >
            <option value="all">{placeholder}</option>
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    </div>
);


const ProductsPage = () => {
    useScrollAnimation();
    
    const [category, setCategory] = useState('All');
    const [price, setPrice] = useState('all');
    const [size, setSize] = useState('all');
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

    const categories = ['All', ...Array.from(new Set(PRODUCTS.map(p => p.category)))];

    const handleDetailsClick = (product: Product) => {
        setSelectedProduct(product);
        setIsModalOpen(true);
    }
    
    const filteredProducts = useMemo(() => {
        return PRODUCTS.filter(p => {
            // Category filter
            const categoryMatch = category === 'All' || p.category === category;
            
            // Price filter
            const priceMatch = price === 'all' || (
                price === '0-1000' && p.priceUSD <= 1000 ||
                price === '1001-10000' && p.priceUSD > 1000 && p.priceUSD <= 10000 ||
                price === '10001-50000' && p.priceUSD > 10000 && p.priceUSD <= 50000 ||
                price === '50001+' && p.priceUSD > 50000
            );

            // Size filter
            const sizeMatch = size === 'all' || (
                size === '0-100' && p.size.value <= 100 ||
                size === '101-1000' && p.size.value > 100 && p.size.value <= 1000 ||
                size === '1001-10000' && p.size.value > 1000 && p.size.value <= 10000 ||
                size === '10001+' && p.size.value > 10000
            );

            return categoryMatch && priceMatch && sizeMatch;
        });
    }, [category, price, size]);

  return (
    <>
    <div className="pt-16">
      {/* Page Header */}
      <section className="py-20 bg-royal-blue text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold">Products & Services</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">A diverse portfolio of high-quality goods for a global clientele.</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {/* Filters */}
            <div className="mb-12 p-4 bg-white/80 dark:bg-dark-bg/80 backdrop-blur-sm rounded-xl shadow-md scroll-animation">
                <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-4">
                    <FilterSelect
                        label="Filter by Industry"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        options={categories.slice(1).map(c => ({ value: c, label: c }))}
                        placeholder="All Industries"
                    />
                    <FilterSelect
                        label="Filter by Price (USD)"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        options={[
                            { value: '0-1000', label: '< $1,000' },
                            { value: '1001-10000', label: '$1,001 - $10,000' },
                            { value: '10001-50000', label: '$10,001 - $50,000' },
                            { value: '50001+', label: '> $50,000' },
                        ]}
                        placeholder="All Prices"
                    />
                     <FilterSelect
                        label="Filter by Size"
                        value={size}
                        onChange={(e) => setSize(e.target.value)}
                        options={[
                            { value: '0-100', label: '0 - 100 units' },
                            { value: '101-1000', label: '101 - 1,000 units' },
                            { value: '1001-10000', label: '1,001 - 10,000 units' },
                            { value: '10001+', label: '> 10,000 units' },
                        ]}
                        placeholder="All Sizes"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onDetailsClick={() => handleDetailsClick(product)} />
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                    <h3 className="text-2xl font-semibold text-gray-700 dark:text-gray-300">No Products Found</h3>
                    <p className="mt-2 text-gray-500 dark:text-gray-400">Try adjusting your filters or contact us for custom sourcing.</p>
                </div>
            )}
        </div>
      </section>
    </div>
    {isModalOpen && selectedProduct && (
        <ProductInquiryModal
            product={selectedProduct}
            onClose={() => setIsModalOpen(false)}
        />
    )}
    </>
  );
};

export default ProductsPage;