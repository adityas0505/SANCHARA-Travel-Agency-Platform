import { SignIn } from '@clerk/nextjs';
import './signin.css';

export default function Page() {
  const appearance = {
    elements: {
      card: {
        backgroundColor: 'rgba(255, 255, 255, 0.15)', // semi-transparent
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2)',
        padding: '24px',
      },
      headerTitle: {
        color: '#111112',
      },
      formFieldInput: {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        color: '#000',
      },
      formButtonPrimary: {
        backgroundColor: '#f0f5f1',
        color: '#111112',
        fontWeight: '300',
      },
    },
  };

  return (
    <div className='signin'>
      <video autoPlay muted loop className="background-video">
        <source src="/log.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <SignIn appearance={appearance} />
    </div>
  );
}
