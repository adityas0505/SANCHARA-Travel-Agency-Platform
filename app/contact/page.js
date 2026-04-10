"use client"
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import hills from '../assets/hills.avif';
import Footer from '../components/Footer';


function ContactUs() {
  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={hills.src}
        title="Contact Us"
        btnClass="hide"
      />
      <section
        style={{
          maxWidth: 900,
          margin: "40px auto",
          padding: "32px 20px",
          background: "#fff",
          borderRadius: "16px",
          boxShadow: "0 4px 20px rgba(30,144,255,0.07)",
          display: "flex",
          flexWrap: "wrap",
          gap: "32px",
          alignItems: "flex-start",
          justifyContent: "center"
        }}
      >
        {/* Contact Details */}
        <div style={{ flex: "1 1 260px", minWidth: 260 }}>
          <h2 style={{ color: "#1e90ff", marginBottom: 18 }}>Get in Touch</h2>
          <p style={{ color: "#444" }}>
            Have questions or want to plan your next adventure? Reach out to us!
          </p>
          <ul style={{ listStyle: "none", padding: 0, color: "#555", fontSize: "1.05rem" }}>
            <li><strong>Email:</strong> info@sanchara.com</li>
            <li><strong>Phone:</strong> +91 12345 67890</li>
            <li><strong>Address:</strong> 123, Main Street,Mysuru, India</li>
          </ul>
        </div>
        {/* Contact Form */}
        <form
          style={{
            flex: "2 1 340px",
            minWidth: 300,
            display: "flex",
            flexDirection: "column",
            gap: "14px"
          }}
          onSubmit={e => {
            e.preventDefault();
            alert('Thank you for contacting us! We will get back to you soon.');
          }}
        >
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #bbb",
                marginTop: "4px"
              }}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              name="email"
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #bbb",
                marginTop: "4px"
              }}
            />
          </label>
          <label>
            Message
            <textarea
              name="message"
              rows={5}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #bbb",
                marginTop: "4px"
              }}
            />
          </label>
          <button
            type="submit"
            style={{
              background: "#1e90ff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              padding: "12px",
              fontWeight: "600",
              fontSize: "1.1rem",
              cursor: "pointer",
              marginTop: "10px",
              boxShadow: "0 2px 8px rgba(30,144,255,0.13)",
              transition: "background 0.2s"
            }}
          >
            Send Message
          </button>
        </form>
      </section>

        <Footer/>
    </>
  );
}

export default ContactUs;
