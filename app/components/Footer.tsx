'use client';
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import PetBackgroundPattern from "./PetBackgroundPattern";

export default function Footer() {
  return (
    <footer className="footer" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Background Pattern Watermark */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, opacity: 0.05, filter: 'invert(1)', pointerEvents: 'none' }}>
        <PetBackgroundPattern />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        
        {/* Newsletter Banner - Cima do Footer */}
        <div className="grid-footer-newsletter" style={{ 
          background: 'var(--color-primary-dark)', 
          borderRadius: '16px', 
          padding: '2.5rem', 
          marginBottom: '4rem',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ maxWidth: '500px' }}>
            <h3 style={{ fontSize: '1.5rem', margin: '0 0 0.5rem 0', color: 'white' }}>Assine nossa Newsletter Pet</h3>
            <p style={{ margin: 0, color: 'rgba(255,255,255,0.8)' }}>Dicas semanais de saúde veterinária e estilo de vida para o seu animalzinho.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '400px' }}>
            <input 
              type="email" 
              placeholder="Digite seu melhor e-mail..." 
              style={{ flex: 1, padding: '1rem', borderRadius: '8px', border: 'none', outline: 'none', fontSize: '1rem' }} 
            />
            <button className="btn btn-primary" style={{ padding: '0 1.5rem', borderRadius: '8px' }}>
              <Send size={20} />
            </button>
          </div>
        </div>

        {/* Grade Principal do Footer */}
        <div className="footer-grid">
          
          {/* Coluna 1 - Marca */}
          <div className="footer-col" style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ background: 'white', padding: '1rem', borderRadius: '12px', display: 'inline-flex', marginBottom: '1.5rem', width: 'fit-content' }}>
               <Image src="/logo.png" alt="DomPet Clínica Veterinária" width={160} height={40} style={{ objectFit: 'contain' }} />
            </div>
            <p className="text-body" style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', lineHeight: 1.6 }}>
              A revolução do bem-estar animal começa aqui. Somamos tecnologia cirúrgica, zelo incondicional e medicina veterinária baseada em compaixão.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: '0.3s' }} onMouseOver={e => e.currentTarget.style.background='var(--color-primary)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', transition: '0.3s' }} onMouseOver={e => e.currentTarget.style.background='var(--color-primary)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
            </div>
          </div>
          
          {/* Coluna 2 - Contato */}
          <div className="footer-col">
            <h4 style={{ color: 'var(--color-primary)', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Fale Conosco</h4>
            <ul className="footer-links text-body" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <MapPin size={24} color="var(--color-secondary)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>Avenida Brasil, 1920 - Laranjeiras<br />Serra, ES - 29165-000</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Phone size={20} color="var(--color-secondary)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>(27) 3228-9999 | 99999-9999</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Mail size={20} color="var(--color-secondary)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>atendimento@dompet.vet.br</span>
              </li>
              <li style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <Clock size={20} color="var(--color-secondary)" style={{ flexShrink: 0 }} />
                <span style={{ color: 'rgba(255,255,255,0.85)' }}>Aberto 24 horas (Pronto Vet)</span>
              </li>
            </ul>
          </div>

          {/* Coluna 3 - Mapa e Como Chegar */}
          <div className="footer-col">
            <h4 style={{ color: 'var(--color-primary)', fontSize: '1.1rem', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '1.5rem' }}>Como Chegar</h4>
            <div className="map-container" style={{ borderRadius: '16px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119793.18956972002!2d-40.35467383626159!3d-20.187383656910626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xb818a7aaff0db5%3A0xc6cb1c7dfad2c72b!2sSerra%2C%20ES!5e0!3m2!1spt-BR!2sbr!4v1714151241243!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps DomPet"
              ></iframe>
            </div>
          </div>
          
        </div>

        {/* Rodapé Base (Copyright) */}
        <div className="footer-bottom" style={{ 
          marginTop: '2rem', 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <div style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} DomPet Medicina Veterinária Avançada. CNPJ: 00.000.000/0001-00.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem' }}>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.6)' }}>Política de Privacidade</Link>
            <Link href="#" style={{ color: 'rgba(255,255,255,0.6)' }}>Termos e Condições</Link>
            <Link href="/admin" style={{ color: 'var(--color-primary)', fontWeight: 'bold' }}>Área Restrita do Médico</Link>
          </div>
        </div>
        
      </div>
    </footer>
  );
}
