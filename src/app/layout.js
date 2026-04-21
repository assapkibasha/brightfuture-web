import './globals.css';

export const metadata = {
  title: 'BrightFuture | Career Coaching That Transforms Lives',
  description:
    'Expert career coaching to help you land your dream job, accelerate promotions, and build the career you deserve. Trusted by 5,000+ professionals worldwide.',
  keywords: 'career coaching, career development, job coaching, professional growth, resume coaching',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
