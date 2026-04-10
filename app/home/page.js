// Home.js
import Destination from '../components/Destination';
import Footer from '../components/Footer';
import Hero from '../components/Hero';
import Navbar from '../components/Navbar';
import Trip from '../components/Trip';

export default function Home() {
  return (
    <>
      <Navbar/>
      <div className='hero'>
      <Hero 
        cName="hero"
        heroImg="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bGFuZHNjYXBlfGVufDB8fDB8fHww"
        title="There’s a beautiful world beyond your doorstep!"
        text="Choose your Fav Destination"
        buttonText="Travel Plan"
        url="/bookingform"
        btnClass="show"
      />
      </div>
      <Destination/>
      <Trip/>
      <Footer/>
    </>
  );
}
