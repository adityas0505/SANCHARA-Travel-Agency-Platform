"use client";

import React, { Component } from 'react';
import './Tripstyle.css';
import Tripdata from './Tripdata';
import img from '../assets/tajma.jpg'
import img1 from '../assets/ellora.jpg'
import img2 from '../assets/kash.jpg'


class Trip extends Component {
  render() {
    return (
      <div className="trip">
        <h1>Recent Trips</h1>
        <div className="tripcard">
          <Tripdata
          image={img1.src}
          heading= "Ellora Caves"
          text="Middle India, centered around Maharashtra and its neighboring states, is a treasure trove of diverse attractions. From the bustling cities of Mumbai and Pune to the serene hill stations of Mahabaleshwar and Lonavala, the region offers both urban excitement and natural beauty. UNESCO World Heritage Sites like Ajanta and Ellora Caves showcase ancient artistry, while coastal getaways like Alibaug and scenic spots like Bhandardara and Malshej Ghat provide perfect escapes. With its blend of history, culture, and landscapes, Middle India promises a memorable travel experience for every visitor."
          />

          <Tripdata
          image={img.src}
          heading= "North India"
          text="North India is home to some of India’s most iconic tourist destinations, from the majestic Taj Mahal in Agra and the royal palaces of Jaipur and Udaipur to the serene hill stations of Shimla, Manali, and Nainital. The region also boasts spiritual centers like Varanasi and Rishikesh along the sacred Ganges, and breathtaking natural beauty in Kashmir and Ladakh. Whether you’re seeking history, adventure, spirituality, or scenic landscapes, North India offers a rich and unforgettable travel experience."
          />

        <Tripdata
          image={img2.src}
          heading= "Kashmir"
          text="Kashmir, often described as “Heaven on Earth,” captivates visitors with its snow-capped mountains, emerald valleys, and sparkling lakes like Dal and Nigeen. The region is famous for its charming houseboats, colorful Mughal gardens, and vibrant local markets. Adventure lovers flock to Gulmarg and Pahalgam for skiing, trekking, and scenic beauty, while Srinagar enchants with its tranquil waterways and rich culture. Blending natural splendor with warm hospitality and unique traditions, Kashmir remains one of India’s most mesmerizing and unforgettable destinations.s"
          />
          
        </div>
      </div>
    );
  }
}

export default Trip;
