import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { useContent } from '../../shared/hooks/useContent';

export default function QuoteModal({ isOpen, onClose }) {
  const { language } = useContent();
  const isES = language === 'es';
  const [formData, setFormData] = useState({
    company: '',
    name: '',
    email: '',
    phone: '',
    product: '',
    volume: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'administrativo@colombiaessence.com';

  const buildBody = () =>
    [
      `Empresa: ${encodeURIComponent(formData.company)}`,
      `Nombre: ${encodeURIComponent(formData.name)}`,
      `Email: ${encodeURIComponent(formData.email)}`,
      `Teléfono: ${encodeURIComponent(formData.phone)}`,
      `Producto: ${encodeURIComponent(formData.product)}`,
      `Volumen: ${encodeURIComponent(formData.volume)}`,
      `%0AMensaje:%0A${encodeURIComponent(formData.message)}`,
    ].join('%0A');

  const handleSubmit = (e) => {
    e.preventDefault();
    const body = buildBody();
    const subject = encodeURIComponent(isES ? 'Solicitud de Cotización' : 'Quote Request');
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${subject}&body=${body}`;
    window.open(gmailUrl, '_blank');
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setFormData({ company: '', name: '', email: '', phone: '', product: '', volume: '', message: '' });
    }, 2000);
  };

  const openWithMailto = () => {
    const body = buildBody();
    const subject = encodeURIComponent(isES ? 'Solicitud de Cotización' : 'Quote Request');
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  };

  const openWithGmail = () => {
    const body = buildBody();
    const subject = encodeURIComponent(isES ? 'Solicitud de Cotización' : 'Quote Request');
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${contactEmail}&su=${subject}&body=${body}`, '_blank');
  };

  const openWithOutlook = () => {
    const body = buildBody();
    const subject = encodeURIComponent(isES ? 'Solicitud de Cotización' : 'Quote Request');
    window.open(`https://outlook.live.com/mail/0/deeplink/compose?to=${contactEmail}&subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose} style={{ background: 'rgba(0,0,0,0.7)' }}>
      <div className="relative" onClick={(e) => e.stopPropagation()} style={{ background: 'white', borderRadius: '16px', padding: 'clamp(20px, 5vw, 40px)', maxWidth: '500px', width: '100%', maxHeight: '90dvh', overflowY: 'auto' }}>
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer' }}
        >
          <X size={24} color="#2d2d2d" />
        </button>
        
        <h3 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '8px', color: 'var(--color-brand-purple)' }}>
          {isES ? 'Solicitar Cotización' : 'Request Quote'}
        </h3>
        <p style={{ color: '#666', marginBottom: '24px' }}>
          {isES ? 'Completa el formulario y nos pondremos en contacto contigo.' : 'Fill out the form and we will contact you.'}
        </p>

        {submitted ? (
          <div style={{ textAlign: 'center', padding: '20px', color: 'green' }}>
            <p>{isES ? '¡Gracias! Tu mensaje ha sido enviado.' : 'Thank you! Your message has been sent.'}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Nombre de la empresa' : 'Company name'}
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Nombre completo' : 'Full name'}
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Teléfono' : 'Phone'}
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Producto de interés' : 'Product of interest'}
              </label>
              <input
                type="text"
                name="product"
                value={formData.product}
                onChange={handleChange}
                required
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Volumen estimado' : 'Estimated volume'}
              </label>
              <input
                type="text"
                name="volume"
                value={formData.volume}
                onChange={handleChange}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', color: '#2d2d2d' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', marginBottom: '6px', fontSize: '14px', fontWeight: '500', color: '#2d2d2d' }}>
                {isES ? 'Mensaje adicional' : 'Additional message'}
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={3}
                style={{ width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', resize: 'vertical', color: '#2d2d2d' }}
              />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <button
                type="button"
                onClick={openWithMailto}
                style={{ width: '100%', padding: '13px 16px', borderRadius: '8px', border: 'none', background: 'var(--color-brand-purple)', color: 'white', fontWeight: '600', cursor: 'pointer', fontSize: '15px' }}
              >
                {isES ? '📧 Enviar por correo' : '📧 Send via Email'}
              </button>
              <div className="quote-modal-desktop-only" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <p style={{ textAlign: 'center', fontSize: '12px', color: '#999', margin: '0' }}>
                {isES ? 'O abrir con:' : 'Or open with:'}
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={openWithGmail}
                  style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #EA4335', background: 'white', color: '#EA4335', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}
                >
                  Gmail
                </button>
                <button
                  type="button"
                  onClick={openWithOutlook}
                  style={{ flex: 1, padding: '10px 12px', borderRadius: '8px', border: '1px solid #0078D4', background: 'white', color: '#0078D4', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}
                >
                  Outlook
                </button>
              </div>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}