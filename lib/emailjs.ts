import emailjs from '@emailjs/browser';

// Initialize EmailJS with your public key
export const initEmailJS = () => {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  
  if (!publicKey) {
    console.warn('EmailJS public key not found. Email sending will not work.');
    return false;
  }

  emailjs.init(publicKey);
  return true;
};

// Send waitlist email with proper error handling
export const sendWaitlistEmail = async (params: {
  name: string;
  time: string;
  email: string;
  dog_details: string;
}) => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "service_775ddm4";
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "template_j3tc5ba";
  
  if (!process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY) {
    throw new Error('EmailJS not configured. Please add your public key to environment variables.');
  }

  try {
    const result = await emailjs.send(serviceId, templateId, params);
    console.log('Email sent successfully:', result);
    return result;
  } catch (error) {
    console.error('Failed to send email:', error);
    throw error;
  }
};

// Validate email configuration
export const validateEmailJSConfig = () => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  const missing = [];
  if (!serviceId) missing.push('NEXT_PUBLIC_EMAILJS_SERVICE_ID');
  if (!templateId) missing.push('NEXT_PUBLIC_EMAILJS_TEMPLATE_ID');
  if (!publicKey) missing.push('NEXT_PUBLIC_EMAILJS_PUBLIC_KEY');

  if (missing.length > 0) {
    console.warn(`Missing EmailJS configuration: ${missing.join(', ')}`);
    return false;
  }

  return true;
};