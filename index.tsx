
import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

const RootApp = () => {
  useEffect(() => {
    // تأخير طفيف لضمان ظهور الواجهة قبل إزالة شاشة التحميل
    const timer = setTimeout(() => {
      if (typeof window !== 'undefined' && (window as any).hideLoader) {
        (window as any).hideLoader();
      }
    }, 150);
    return () => clearTimeout(timer);
  }, []);

  return (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<RootApp />);
}
