'use client';
import { useState } from 'react';
import Link from "next/link";
import Image from "next/image";
import { PawPrint, MapPin, AtSign, Menu, X } from "lucide-react";

export default function Header() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Topbar Secundária */}
      <div style={{ background: 'var(--color-primary-dark)', color: 'white', padding: '0.5rem 5%', fontSize: '0.85rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', textAlign: 'center' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <MapPin size={14} color="var(--color-secondary)" /> Avenida Brasil, 1920 - Serra, ES
          </span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <AtSign size={14} color="var(--color-secondary)" /> atendimento@dompet.vet.br
          </span>
        </div>
        <div style={{ display: 'none' }} className="d-md-flex">
          <span style={{ fontWeight: 600 }}>Unidade Aberta 24 Horas</span>
        </div>
      </div>

      <header className="header" style={{ paddingLeft: '8%', paddingRight: '8%' }}>
      <Link href="/" className="logo" style={{ gap: '0.75rem' }}>
        <Image src="/logo.png" alt="DomPet Clínica Veterinária" width={180} height={45} className="logo-img" style={{ objectFit: 'contain' }} priority />
      </Link>
      <nav className="nav desktop-only">
        <Link href="/" className="nav-link">Início</Link>
        <Link href="/sobre" className="nav-link">Sobre Nós</Link>
        <Link href="/servicos" className="nav-link">Serviços</Link>
        <Link href="/galeria" className="nav-link">Galeria</Link>
      </nav>
      <div className="header-actions desktop-only">
        <a href="https://wa.me/5527999999999" target="_blank" rel="noopener noreferrer" className="btn btn-success" style={{ position: 'relative', overflow: 'hidden' }}>
          <PawPrint style={{ position: 'absolute', right: '-8px', bottom: '-10px', opacity: 0.15, transform: 'rotate(-25deg)' }} size={45} />
          <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PawPrint size={18} /> WhatsApp
          </span>
        </a>
        <Link href="/agendamento" className="btn btn-primary" style={{ position: 'relative', overflow: 'hidden' }}>
          <PawPrint style={{ position: 'absolute', right: '-8px', bottom: '-10px', opacity: 0.15, transform: 'rotate(-25deg)' }} size={45} />
          <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <PawPrint size={18} /> Agendamento
          </span>
        </Link>
      </div>

      {/* Botão Sanduíche Mobile */}
      <button className="mobile-toggle-btn" onClick={() => setIsMobileOpen(!isMobileOpen)}>
        {isMobileOpen ? <X size={32} /> : <Menu size={32} />}
      </button>

      {/* Menu Aberto no Mobile */}
      {isMobileOpen && (
        <div className="mobile-menu-panel">
          <nav className="mobile-nav">
            <Link href="/" className="nav-link" onClick={() => setIsMobileOpen(false)}>Início</Link>
            <Link href="/sobre" className="nav-link" onClick={() => setIsMobileOpen(false)}>Sobre Nós</Link>
            <Link href="/servicos" className="nav-link" onClick={() => setIsMobileOpen(false)}>Serviços</Link>
            <Link href="/galeria" className="nav-link" onClick={() => setIsMobileOpen(false)}>Galeria</Link>
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '1.5rem' }}>
            <a href="https://wa.me/5527999999999" className="btn btn-success" style={{ textAlign: 'center' }}>WhatsApp</a>
            <Link href="/agendamento" className="btn btn-primary" style={{ textAlign: 'center' }}>Agendamento Consulta</Link>
          </div>
        </div>
      )}
      </header>
    </>
  );
}
