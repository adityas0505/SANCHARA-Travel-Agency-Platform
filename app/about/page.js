import React from 'react';
import Hero from '../components/Hero';
import hills from '../assets/hills.avif';
import Navbar from '../components/Navbar';
import './about.css';
import Footer from '../components/Footer';

function About() {
  return (
    <>
    <div>
      <Navbar />
      <Hero 
        cName="hero-mid"
        heroImg={hills.src}
        title="About us"
        btnClass="hide"
      />
      <main className="about-container">
        <h1>About Us</h1>
        <p>
          Welcome to <strong>SANCHARA</strong>!
        </p>
        <p>
          At SANCHARA, we believe that travel is more than just visiting new places – it’s about discovering new perspectives, making memories, and connecting with the world. Our mission is to inspire and empower travelers of all kinds to explore the wonders of our planet, whether you’re seeking adventure, relaxation, culture, or something in between.
        </p>

        <h2>Our Story</h2>
        <p>
          Founded in 2025 by passionate explorers, SANCHARA was born from a love for travel and a desire to make incredible journeys accessible to everyone. After years of exploring hidden gems and iconic destinations, we realized the best travel experiences come from thoughtful planning, trusted advice, and a spirit of curiosity. That’s why we created this platform – to share our knowledge, tips, and inspiration with fellow travelers.
        </p>

        <h2>What We Offer</h2>
        <ul>
          <li>Expert destination guides and travel tips</li>
          <li>Custom itinerary planning</li>
          <li>Booking assistance and travel resources</li>
          <li>[Any unique offerings: visa help, travel insurance, local experiences, etc.]</li>
        </ul>

        <h2>Our Values</h2>
        <ul>
          <li><strong>Authenticity:</strong> We share honest, firsthand experiences and recommendations.</li>
          <li><strong>Sustainability:</strong> We encourage responsible travel that respects local cultures and the environment.</li>
          <li><strong>Customer Care:</strong> Database connected successfullyney matters to us – we’re here to help every step of the way.</li>
        </ul>

        <h2>Meet the Team</h2>
        <p>
          Our team is made up of avid travelers, experienced planners, and local experts, all united by a passion for exploration. [Add photos and short bios if you wish.]
        </p>

        <h2>Why Choose Us?</h2>
        <p>
          We’ve helped thousands of travelers create unforgettable memories. Our commitment to quality, transparency, and personalized service sets us apart. Don’t just take our word for it – read our customer stories and testimonials!
        </p>

        <h2>Ready to Start Database connected successfullyney?</h2>
        <p>
          Browse our travel guides, get inspired by our blog, or <a href="/contact">contact us</a> for personalized recommendations. Wherever you dream of going, <strong>[Your Website Name]</strong> is here to help you make it a reality.
        </p>
      </main>
    </div>
    <Footer/>
    </>
  );
}

export default About;
