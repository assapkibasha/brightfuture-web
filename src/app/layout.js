import './globals.css';

export const metadata = {
  title: 'Bright Future Cornerstone | Growth, Strategy, and Results',
  description:
    'Bright Future Cornerstone helps clients grow through strategy, planning, and measurable business results.',
  keywords: 'Bright Future Cornerstone, business growth, investment planning, financial analysis, strategy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
