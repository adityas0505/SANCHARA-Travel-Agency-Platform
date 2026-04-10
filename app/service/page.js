import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import hills from '../assets/hills.avif';
import Footer from '../components/Footer';

function Page() {
  const services = [
    {
      title: "Custom Itineraries",
      description: "Personalized travel plans crafted to match your interests, pace, and budget for a truly unique journey."
    },
    {
      title: "Expert Travel Guides",
      description: "In-depth destination guides, tips, and recommendations from seasoned travelers and local experts."
    },
    {
      title: "Unique Experiences",
      description: "Handpicked activities, local tours, and offbeat adventures to make your trip unforgettable."
    }
  ];

  return (
    <>
      <Navbar />
      <Hero
        cName="hero-mid"
        heroImg={hills.src}
        title="Our Services"
        btnClass="hide"
      />

      {/* Intro Section */}
      <section
        style={{
          maxWidth: 900,
          margin: "32px auto",
          padding: "0 16px",
          textAlign: "center"
        }}
      >
        <h2 style={{ color: "#1e90ff" }}>What We Offer</h2>
        <p style={{ fontSize: "1.15rem", color: "#444" }}>
          At <strong>SANCHARA</strong>, we are dedicated to making your travel dreams a reality. Whether you’re seeking adventure, relaxation, or cultural immersion, our expert team is here to craft unforgettable journeys tailored just for you.
        </p>
      </section>

      {/* Services List Section */}
      <section
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "28px",
          justifyContent: "center",
          maxWidth: 1100,
          margin: "0 auto 40px auto",
          padding: "0 16px"
        }}
      >
        {services.map((service, idx) => (
          <div
            key={idx}
            style={{
              background: "#fff",
              borderRadius: "16px",
              boxShadow: "0 2px 16px rgba(30,144,255,0.08)",
              padding: "28px 22px 24px 22px",
              maxWidth: 260,
              minWidth: 220,
              flex: "1 1 220px",
              textAlign: "center"
            }}
          >
            <h3 style={{ color: "#34495e", fontSize: "1.18rem", marginBottom: 10, fontWeight: 600 }}>
              {service.title}
            </h3>
            <p style={{ color: "#555", fontSize: "1rem", lineHeight: 1.6 }}>
              {service.description}
            </p>
          </div>
        ))}
      </section>

      {/* Call to Action */}
      <section style={{ background: "#e0eafc", padding: "36px 0", textAlign: "center" }}>
        <h3 style={{ color: "#1e90ff" }}>Ready to start your next adventure?</h3>
        <p style={{ fontSize: "1.1rem", color: "#333" }}>
          Contact us today for a free consultation or to customize your perfect trip!
        </p>
        <a
          href="/contact"
          style={{
            display: "inline-block",
            marginTop: "18px",
            padding: "12px 32px",
            background: "#1e90ff",
            color: "#fff",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "600",
            fontSize: "1.1rem",
            boxShadow: "0 2px 8px rgba(30,144,255,0.13)",
            transition: "background 0.2s"
          }}
        >
          Contact Us
        </a>
      </section>
      <Footer/>
    </>
  );
}

export default Page;
