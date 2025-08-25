import React from 'react';

export default function Contact() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      
      <form className="row g-3">
        <div className="col-md-6">
          <label htmlFor="firstName" className="form-label">First Name</label>
          <input type="text" className="form-control" id="firstName" placeholder="John" required />
        </div>

        <div className="col-md-6">
          <label htmlFor="lastName" className="form-label">Last Name</label>
          <input type="text" className="form-control" id="lastName" placeholder="Doe" required />
        </div>

        <div className="col-12">
          <label htmlFor="email" className="form-label">Email</label>
          <input type="email" className="form-control" id="email" placeholder="you@example.com" required />
        </div>

        <div className="col-12">
          <label htmlFor="message" className="form-label">Message</label>
          <textarea className="form-control" id="message" rows="5" placeholder="Write your message here..." required></textarea>
        </div>

        <div className="col-12 text-center">
          <button type="submit" className="btn btn-primary mt-3 px-4">Send Message</button>
        </div>
      </form>
    </div>
  );
}
