import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import EnquiryForm from './EnquiryForm';
import "../styles/ProductDetails.css";
const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      const res = await axios.get(`/api/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="product-details-container">
  <img src={product.image_url} alt={product.name} />

  <div className="product-info">
    <h2>{product.name}</h2>
    <p>{product.description}</p>
    <p><b>Price:</b> ₹{product.price}</p>
  </div>

  <div className="enquiry-box">
    <EnquiryForm productId={product.product_id} />
  </div>
</div>
  );
};

export default ProductDetails;