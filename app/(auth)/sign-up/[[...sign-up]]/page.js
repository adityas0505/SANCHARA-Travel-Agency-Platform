import { SignUp } from '@clerk/nextjs'
import './signup.css';


export default function Page() {
  return (
  <div className='signup'>
    <video autoPlay muted loop className="background-video">
      <source src="/log.mp4" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <SignUp />
  </div>
  

)
}
