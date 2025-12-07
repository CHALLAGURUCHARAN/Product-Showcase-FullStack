import React, { useState } from 'react';
import axios from 'axios';
import "../styles/EnquiryForm.css";
const EnquiryForm = ({ productId }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/enquiries', { ...formData, product_id: productId });
      setSuccess('Enquiry submitted successfully!');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="enquiry-form">
      {success && <p className="success-message">{success}</p>}
      <input name="name" value={formData.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={formData.email} onChange={handleChange} placeholder="Email" type="email" required />
      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone" />
      <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Message" required />
      <button type="submit">Submit Enquiry</button>
    </form>
  );
};

export default EnquiryForm;