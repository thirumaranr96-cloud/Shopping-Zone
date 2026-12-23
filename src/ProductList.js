import React, { useState, useMemo } from 'react';

const ProductList = ({ products = [], onAddToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [wishlist, setWishlist] = useState([]);

  // Products-la irunthu automatic-aa categories edukkum
  const categories = ['All', ...new Set(products.map((item) => item.category).filter(Boolean))];

  // Search + Category Filter + Price/Rating Sort
  const filteredProducts = useMemo(() => {
    return products
      .filter((item) => {
        const matchesSearch = item.name?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
        return matchesSearch && matchesCategory;
      })
      .sort((a, b) => {
        const priceA = Number(a.discountedPrice || a.price || 0);
        const priceB = Number(b.discountedPrice || b.price || 0);
        if (sortBy === 'low-to-high') return priceA - priceB;
        if (sortBy === 'high-to-low') return priceB - priceA;
        if (sortBy === 'rating') return Number(b.ratings || 0) - Number(a.ratings || 0);
        return 0;
      });
  }, [products, searchTerm, selectedCategory, sortBy]);

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Search, Category & Sort Bar */}
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ flex: 1, minWidth: '220px', padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
        >
          <option value="default">Sort: Featured</option>
          <option value="low-to-high">Price: Low to High</option>
          <option value="high-to-low">Price: High to Low</option>
          <option value="rating">Top Rated</option>
        </select>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>No products found machi!</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
          {filteredProducts.map((product, index) => {
            const id = product.id || index;
            const isOutOfStock = Number(product.stock) === 0;
            const isWished = wishlist.includes(id);

            return (
              <div
                key={id}
                style={{
                  border: '1px solid #e0e0e0',
                  borderRadius: '12px',
                  padding: '15px',
                  position: 'relative',
                  background: '#fff',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
                }}
              >
                {/* Offer Badge */}
                {product.offerPercentage > 0 && (
                  <span style={{
                    position: 'absolute', top: '10px', left: '10px',
                    background: '#e53935', color: '#fff', padding: '3px 8px',
                    borderRadius: '6px', fontSize: '12px', fontWeight: 'bold'
                  }}>
                    {product.offerPercentage}% OFF
                  </span>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(id)}
                  style={{
                    position: 'absolute', top: '10px', right: '10px',
                    background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer'
                  }}
                >
                  {isWished ? '❤️' : '🤍'}
                </button>

                <img
                  src={product.image || 'https://placeholder.com'}
                  alt={product.name}
                  style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '8px' }}
                />

                <h3 style={{ margin: '10px 0 4px', fontSize: '17px' }}>{product.name}</h3>
                <p style={{ margin: '0 0 8px', color: '#777', fontSize: '13px' }}>{product.category}</p>

                {/* Rating */}
                {product.ratings && (
                  <div style={{ fontSize: '13px', color: '#f59e0b', marginBottom: '8px' }}>
                    ⭐ {product.ratings} ({product.ratingUsers || 0})
                  </div>
                )}

                {/* Price & Discount */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '18px' }}>
                    ₹{product.discountedPrice || product.price}
                  </span>
                  {product.discountedPrice && (
                    <span style={{ textDecoration: 'line-through', color: '#999', fontSize: '14px' }}>
                      ₹{product.price}
                    </span>
                  )}
                </div>

                {/* Add to Cart / Out of Stock */}
                <button
                  disabled={isOutOfStock}
                  onClick={() => onAddToCart && onAddToCart(product)}
                  style={{
                    width: '100%', padding: '10px', borderRadius: '8px', border: 'none',
                    background: isOutOfStock ? '#ccc' : '#1976d2',
                    color: '#fff', fontWeight: 'bold',
                    cursor: isOutOfStock ? 'not-allowed' : 'pointer'
                  }}
                >
                  {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ProductList;
