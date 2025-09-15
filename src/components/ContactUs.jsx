import React from "react";

export default function ContactUs() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic goes here
    alert("Form submitted!");
  };

  return (
    <section className="container my-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <p className="text-muted text-center mb-5">
        Feel free to reach out to us for any inquiries, feedback, or support. We're here to help!
      </p>
      <div className="row g-4">
        {/* Left Side: Contact Details */}
        <div className="col-md-5">
          <div className="bg-light p-4 rounded shadow-sm h-100">
            <h4>Get in Touch</h4>
            <p>
              <strong>Address:</strong>
              <br /> 123 Main Street, Colombo, Sri Lanka
            </p>
            <p>
              <strong>Phone:</strong>
              <br /> +94 11 234 5678
            </p>
            <p>
              <strong>Email:</strong>
              <br /> support@myshop.com
            </p>
            <p>
              <strong>Working Hours:</strong>
              <br /> Mon - Fri: 9:00 AM - 6:00 PM
            </p>
            <div className="mt-3">
              <a href="#" className="text-dark me-2 fs-4">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-dark me-2 fs-4">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-dark me-2 fs-4">
                <i className="bi bi-linkedin"></i>
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Contact Form */}
        <div className="col-md-7">
          <form
            className="bg-light p-4 rounded shadow-sm"
            onSubmit={handleSubmit}
          >
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="Enter your name"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="Enter your email"
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="message" className="form-label">
                Message
              </label>
              <textarea
                className="form-control"
                id="message"
                rows="4"
                placeholder="Type your message"
                required
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-100">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
