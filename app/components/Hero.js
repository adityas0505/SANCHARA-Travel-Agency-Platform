"use client";

import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import './Hero.css';

export default function Hero(props) {
  const { isSignedIn } = useUser();
  const router = useRouter();

  const handleTravelNowClick = (e) => {
    e.preventDefault();
    if (isSignedIn) {
      router.push(props.url);
    } else {
      alert("Please sign up or log in to continue.");
      router.push("/sign-up");
    }
  };

  return (
    <div className={props.cName}>
      <video autoPlay muted loop className="background-video">
      <source src="/naturelogin.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
      <div className='hero-text'>
        <h1 className='h1'>{props.title}</h1>
        <p>{props.text}</p>
        <button onClick={handleTravelNowClick} className={props.btnClass}>
          {props.buttonText}
        </button>
      </div>
    </div>
  );
}
