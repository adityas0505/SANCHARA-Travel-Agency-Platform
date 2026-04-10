// Destination.js
"use client";

import React from 'react';
import './Destistyle.css';
import Destinationdata from './Destinationdata';

export default function Destination() {
  return (
    <>
    <div className='destiny'>
      <h2>Popular Destinations</h2>
      <p>Explore some of the most beautiful places around the world.</p>
      


<Destinationdata
      className='first-des-reverse'
      heading="Taj Mahal and Agra Fort, Agra, Uttar Pradesh"
      text="A UNESCO World Heritage Site and one of the Seven Wonders of the World, the Taj Mahal is a white marble mausoleum built by Emperor Shah Jahan for his beloved wife Mumtaz Mahal. It beautifully blends Persian, Islamic, and Indian architectural styles and shines brightest at sunrise and full moon nights."
      img1="/assets/tajma.jpg"
      img2="/assets/AgraFort.jpg"
      />
    </div>

<Destinationdata
className='first-des'
heading="Mysuru, Karnataka"
text="A symbol of opulence and grandeur, Mysore Palace is renowned for its Indo-Saracenic architecture, intricate interiors, and vibrant illumination during the Dasara festival. The palace stands as a testament to Karnataka’s royal heritage and cultural richness."
img1="/assets/mys.jpg"
img2="/assets/cha.jpg"
/>

<Destinationdata
className='first-des-reverse'
heading="Cherrapunji, Meghalaya"
text="Famed for its lush landscapes and heavy rainfall, Cherrapunji is home to the iconic Living Root Bridges, crystal-clear lakes, majestic waterfalls, and sacred forests. Its natural beauty and unique ecosystem make it a must-visit for nature lovers."
img1="/assets/cher.jpg"
img2="/assets/cher2.jpg"
/>

<Destinationdata
className='first-des'
heading="Ellora Caves, Aurangabad, Maharashtra"
text="A UNESCO World Heritage Site, Ellora Caves is a magnificent rock-cut complex featuring 34 monasteries and temples representing Buddhist, Hindu, and Jain traditions. The intricate carvings and monumental architecture reflect India’s ancient artistic brilliance."
img1="/assets/ell.jpg"
img2="/assets/ellora.jpg"
/>

<Destinationdata
className='first-des-reverse'
heading="Statue of Unity, Kevadia, Gujarat"
text="Standing tall at 182 meters, the Statue of Unity is the world’s tallest statue and a tribute to Sardar Vallabhbhai Patel, the Iron Man of India. Overlooking the Narmada Dam, it offers panoramic views and celebrates India’s unity and leadership."
img1="/assets/statue.jpg"
img2="/assets/fo.jpg"
/>

<Destinationdata
className='first-des'
heading= "Rajasthan"
text="Rajasthan is a vibrant state known for its rich cultural heritage and stunning landscapes, making it a premier tourist destination in India. The state boasts an array of historical forts, palaces, and temples that reflect its regal past. Key attractions include Jaipur's Hawa Mahal, Udaipur's Lake Palace,etc.."
img1="/assets/raj.jpg"
img2="/assets/raj1.jpg"
/>

</>
    
  );
}
