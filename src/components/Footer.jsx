import React from 'react'

export default function Footer() {
  return (
    <footer id="contact" className="mt-5 py-4 border-top">
      <div className="container">
        <div className="row g-3">
          <div className="col-md-6">
            <h5>ModeMart</h5>
            <p className="mb-0">Building delightful digital experiences.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <div className="mb-2">
              Follow us:
              <a href="#" className="link-secondary ms-1">Facebook</a> ·
              <a href="#" className="link-secondary">X</a> ·
              <a href="#" className="link-secondary">LinkedIn</a>
            </div>
            <small className="text-muted">
              © {new Date().getFullYear()} ModeMart. All rights reserved.
            </small>
          </div>
        </div>
      </div>
    </footer>
  )
}

