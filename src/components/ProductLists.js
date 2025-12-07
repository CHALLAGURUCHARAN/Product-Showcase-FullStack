import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import "../styles/ProductList.css";


const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  
  useEffect(() => {
    fetchProducts();
  }, [search, category]);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`/api/products?search=${search}&category=${category}`);
      setProducts(res.data.products);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className='product-list-container'>
      <h1>Product Showcase</h1>
      <input
        type="text"
        placeholder="Search by name"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      <select value={category} onChange={e => setCategory(e.target.value)} className='filters'>
        <option value="">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Books">Books</option>
    
      </select>
      <div className="product-grid">
        {products.map(product => (
          <div key={product.product_id} className="product-card">
            <img src={product.image_url} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p>${product.price}</p>
            <Link to={`/products/${product.product_id}`}>View Details</Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;