import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Star, ArrowRight, ShoppingCart, Shield, Zap, Award, Package } from 'lucide-react';
import axios from 'axios';
import { useCart } from '../App';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariants, setSelectedVariants] = useState({});
  const [sortBy, setSortBy] = useState('featured');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(`${API}/products`);
        setProducts(response.data);
        
        // Set default selected variants
        const defaultVariants = {};
        response.data.forEach(product => {
          if (product.variants.length > 0) {
            defaultVariants[product.id] = product.variants[0].id;
          }
        });
        setSelectedVariants(defaultVariants);
      } catch (error) {
        console.error('Error fetching products:', error);
        toast.error('Failed to load products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleVariantChange = (productId, variantId) => {
    setSelectedVariants(prev => ({
      ...prev,
      [productId]: variantId
    }));
  };

  const handleAddToCart = async (product) => {
    const selectedVariant = product.variants.find(
      v => v.id === selectedVariants[product.id]
    );
    
    if (!selectedVariant) {
      toast.error('Please select a variant');
      return;
    }

    try {
      await addToCart(product.id, selectedVariant.id, 1, selectedVariant.price);
    } catch (error) {
      console.error('Failed to add to cart:', error);
    }
  };

  const getSelectedVariant = (product) => {
    return product.variants.find(v => v.id === selectedVariants[product.id]) || product.variants[0];
  };

  const sortedProducts = [...products].sort((a, b) => {
    if (sortBy === 'price-low') {
      const priceA = Math.min(...a.variants.map(v => v.price));
      const priceB = Math.min(...b.variants.map(v => v.price));
      return priceA - priceB;
    }
    if (sortBy === 'price-high') {
      const priceA = Math.max(...a.variants.map(v => v.price));
      const priceB = Math.max(...b.variants.map(v => v.price));
      return priceB - priceA;
    }
    return 0; // featured - default order
  });

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="hh-glass p-8 rounded-2xl">
          <div className="flex items-center gap-3">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-american-orange"></div>
            <div className="text-chrome font-medium">Loading premium products...</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" data-testid="products-page">
      {/* Hero Header Section */}
      <section className="hh-metallic-gradient relative py-20 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.05) 35px, rgba(255,255,255,.05) 70px)'
          }}></div>
        </div>
        
        <div className="hh-container relative z-10">
          <div className="text-center animate-fade-in-up max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-american-orange bg-opacity-10 border border-american-orange mb-6">
              <Award size={16} className="text-american-orange" />
              <span className="text-sm font-semibold text-american-orange uppercase tracking-wide">Premium Collection</span>
            </div>
            
            <h1 className="display-font text-5xl md:text-6xl lg:text-7xl mb-6">
              ENGINEERED FOR
              <span className="block text-american-orange mt-2">THE LONG HAUL</span>
            </h1>
            
            <p className="text-lg md:text-xl text-text-primary max-w-3xl mx-auto leading-relaxed mb-8">
              Experience unparalleled comfort with HeelHook's premium motorcycle accessories. 
              Precision-engineered to reduce fatigue and enhance your riding experience on every journey.
            </p>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-matte-silver">
                <Shield size={18} className="text-american-orange" />
                <span>Lifetime Warranty</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Zap size={18} className="text-american-orange" />
                <span>Free Shipping $75+</span>
              </div>
              <div className="flex items-center gap-2 text-matte-silver">
                <Award size={18} className="text-american-orange" />
                <span>Made in USA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Sort Bar */}
      <section className="hh-container py-8 border-b border-industrial-steel">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-text-subtle">
            <span className="font-semibold text-white">{sortedProducts.length}</span> Premium Product{sortedProducts.length !== 1 ? 's' : ''}
          </div>
          
          <div className="flex items-center gap-3">
            <label htmlFor="sort-select" className="text-text-subtle text-sm">Sort by:</label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="hh-input hh-select py-2 px-4 text-sm min-w-[160px]"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="hh-container py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {sortedProducts.map((product) => {
            const selectedVariant = getSelectedVariant(product);
            
            return (
              <div key={product.id} className="hh-glass rounded-2xl overflow-hidden animate-fade-in">
                {/* Product Image */}
                <div className="aspect-square bg-gunmetal-black relative overflow-hidden group">
                  <img
                    src={selectedVariant.image_url}
                    alt={`${product.name} - ${selectedVariant.name}`}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay with gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gunmetal-black via-transparent to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
                  
                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    {product.made_in_usa && (
                      <div className="hh-chip hh-chip-success backdrop-blur-md">
                        <Award size={14} />
                        <span>Made in USA</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Stock indicator */}
                  <div className="absolute top-4 right-4">
                    {selectedVariant.stock_quantity > 0 ? (
                      <div className="hh-chip hh-chip-success backdrop-blur-md">
                        <Package size={14} />
                        <span>In Stock</span>
                      </div>
                    ) : (
                      <div className="hh-chip backdrop-blur-md border-red-500 text-red-500">
                        <span>Out of Stock</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-8 space-y-6">
                  <div>
                    <h2 className="text-3xl font-bold text-chrome mb-2">
                      {product.name}
                    </h2>
                    <p className="text-muted text-lg">
                      {product.description}
                    </p>
                  </div>

                  {/* Variant Selection */}
                  <div>
                    <h3 className="text-lg font-semibold text-chrome mb-3">
                      Finish Options
                    </h3>
                    <div className="grid grid-cols-2 gap-3">
                      {product.variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => handleVariantChange(product.id, variant.id)}
                          className={`p-4 rounded-xl border transition-all text-left ${
                            selectedVariants[product.id] === variant.id
                              ? 'border-accent bg-accent bg-opacity-10'
                              : 'border-steel hover:border-silver'
                          }`}
                          data-testid={`variant-${variant.name.toLowerCase().replace(' ', '-')}`}
                        >
                          <div className="font-semibold text-chrome">
                            {variant.name}
                          </div>
                          <div className="text-2xl font-bold text-accent mt-1">
                            ${variant.price}
                          </div>
                          <div className="text-xs text-muted mt-1">
                            SKU: {variant.sku}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Features List */}
                  <div>
                    <h3 className="text-lg font-semibold text-chrome mb-3">
                      Key Features
                    </h3>
                    <div className="grid grid-cols-1 gap-2">
                      {product.features.slice(0, 5).map((feature, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <CheckCircle size={16} className="text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={selectedVariant.stock_quantity === 0}
                      className={`hh-btn w-full justify-center text-lg py-4 ${
                        selectedVariant.stock_quantity === 0 
                          ? 'opacity-50 cursor-not-allowed' 
                          : ''
                      }`}
                      data-testid={`add-to-cart-${product.name.toLowerCase().replace(' ', '-')}`}
                    >
                      <ShoppingCart size={20} />
                      {selectedVariant.stock_quantity === 0 ? 'Out of Stock' : `Add to Cart - $${selectedVariant.price}`}
                    </button>
                    
                    <Link
                      to={`/products/${product.id}`}
                      className="hh-btn-ghost w-full justify-center text-center py-3 flex items-center"
                    >
                      View Full Details
                      <ArrowRight size={18} className="ml-2" />
                    </Link>
                  </div>

                  {/* Additional Info */}
                  <div className="pt-4 border-t border-gunmetal">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-steel">Stock:</span>
                        <span className="ml-2 text-chrome font-medium">
                          {selectedVariant.stock_quantity} available
                        </span>
                      </div>
                      <div>
                        <span className="text-steel">Warranty:</span>
                        <span className="ml-2 text-chrome font-medium">
                          Lifetime
                        </span>
                      </div>
                    </div>
                    
                    <div className="hh-madeusa mt-4">
                      <span className="dot"></span>
                      <span>Free shipping on orders over $75</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Choose HeelHook */}
      <section className="hh-container py-16">
        <div className="hh-glass p-8">
          <h2 className="text-3xl font-bold text-chrome text-center mb-8">
            Why Motorcyclists Choose HeelHook
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle size={24} className="text-ink" />
              </div>
              <h3 className="text-lg font-semibold text-chrome mb-2">
                Proven Results
              </h3>
              <p className="text-muted text-sm">
                Thousands of satisfied riders experiencing reduced fatigue and increased comfort.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={24} className="text-ink" />
              </div>
              <h3 className="text-lg font-semibold text-chrome mb-2">
                Premium Quality
              </h3>
              <p className="text-muted text-sm">
                Aircraft-grade aluminum construction with precision engineering and lifetime warranty.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <div className="text-ink font-bold">USA</div>
              </div>
              <h3 className="text-lg font-semibold text-chrome mb-2">
                American Made
              </h3>
              <p className="text-muted text-sm">
                Proudly manufactured in the USA with the highest standards of craftsmanship.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="hh-container py-16">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-chrome mb-4">
            Ready to Transform Your Ride?
          </h2>
          <p className="text-xl text-muted mb-8 max-w-2xl mx-auto">
            Join thousands of riders who have discovered the HeelHook difference. 
            Experience comfort like never before.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/veterans" className="hh-btn-outline">
              🎖️ Veterans Save 15%
            </Link>
            <Link to="/groups" className="hh-btn-outline">
              🏍️ Group Discounts
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;