import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Mail, MessageCircle, MapPin, Send } from 'lucide-react';
import { useContent } from '../../shared/hooks/useContent';

export default function ContactSection() {
  const { contact, language } = useContent();
  const { register, handleSubmit, reset } = useForm();
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  const onSubmit = (data) => {
    setStatus('submitting');
    const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || 'administrativo@colombiaessence.com';
    const subject = encodeURIComponent(`Contacto: ${data.name || ''}`);
    const body = encodeURIComponent(
      Object.entries(data)
        .map(([k, v]) => `${k}: ${v}`)
        .join('\n')
    );
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setStatus('success');
    reset();
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="py-20 px-5 sm:px-[8%] lg:px-[10%]">
      <p className="text-xs tracking-[0.35em] uppercase text-brand-purple mb-2">{contact.eyebrow}</p>
      <h2 className="section-title">{contact.title}</h2>
      <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mb-12">
        {contact.intro}
      </p>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h3 className="text-lg font-semibold text-brand-purple mb-2">{contact.b2b.title}</h3>
          <p className="text-gray-500 mb-6">{contact.b2b.body}</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            {Object.entries(contact.b2b.form).filter(([k]) => k !== 'submit').map(([key, field]) => (
              key === 'message'
                ? <textarea 
                    key={key} 
                    rows={4} 
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:border-brand-purple focus:outline-none transition-colors resize-none"
                    {...register(key)} 
                  />
                : <input 
                    key={key} 
                    type="text" 
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg text-gray-700 placeholder:text-gray-400 focus:border-brand-purple focus:outline-none transition-colors"
                    {...register(key)} 
                  />
            ))}
            <button 
              type="submit"
              disabled={status === 'submitting'}
              className="btn-primary flex items-center justify-center gap-2 w-fit disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <Send size={18} />
              {status === 'submitting' ? '...' : contact.b2b.form.submit.label}
            </button>
            {status === 'success' && (
              <p className="text-sm text-green-600 mt-2">
                {language === 'es' ? '¡Mensaje listo para enviar!' : 'Message ready to send!'}
              </p>
            )}
          </form>
        </div>
        
        <div className="flex flex-col gap-8">
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-brand-purple mb-2">{contact.b2c.title}</h3>
            <p className="text-gray-500 mb-4">{contact.b2c.body}</p>
            <a href={contact.b2c.cta.href} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
              {contact.b2c.cta.label}
            </a>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold text-brand-purple mb-4">{contact.direct.title}</h3>
            <div className="flex flex-col gap-4">
              <a 
                href={`mailto:${contact.direct.email}`} 
                className="flex items-center gap-3 text-gray-600 hover:text-brand-purple transition-colors"
              >
                <Mail size={18} className="text-brand-gold" />
                {contact.direct.email}
              </a>
              <a 
                href={`https://wa.me/${contact.direct.whatsapp.replace(/\D/g,'')}`} 
                className="flex items-center gap-3 text-gray-600 hover:text-brand-purple transition-colors"
              >
                <MessageCircle size={18} className="text-brand-gold" />
                {contact.direct.whatsapp}
              </a>
              <div className="flex items-center gap-3 text-gray-600">
                <MapPin size={18} className="text-brand-gold" />
                {contact.direct.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}