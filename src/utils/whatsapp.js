// WhatsApp utility functions
export const openWhatsApp = (message = 'Hello! I want to know more about your courses.') => {
  const phoneNumber = '918433461068';
  const encodedMessage = encodeURIComponent(message);
  
  // Detect if user is on mobile
  const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  
  if (isMobile) {
    // For mobile devices, try app first then fallback to web
    const appUrl = `whatsapp://send?phone=${phoneNumber}&text=${encodedMessage}`;
    const webUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    
    // Try to open the app
    window.location.href = appUrl;
    
    // Fallback to web version after a short delay if app doesn't open
    setTimeout(() => {
      window.open(webUrl, '_blank');
    }, 2000);
  } else {
    // For desktop, use WhatsApp Web directly
    const webUrl = `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    window.open(webUrl, '_blank');
  }
};

export const getWhatsAppUrl = (message = 'Hello! I want to know more about your courses.') => {
  const phoneNumber = '918433461068';
  const encodedMessage = encodeURIComponent(message);
  return `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
};