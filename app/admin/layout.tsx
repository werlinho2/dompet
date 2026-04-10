'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import './admin.css';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { name: 'Dashboard', path: '/admin', icon: '📊' },
    { name: 'Atendimentos Clínicos', path: '/admin/atendimentos', icon: '🐾' },
    { name: 'Controle de Estoque', path: '/admin/estoque', icon: '📦' },
    { name: 'Financeiro', path: '/admin/financeiro', icon: '💰' },
    { name: 'PDV & Vendas', path: '/admin/vendas', icon: '🛍️' },
  ];

  return (
    <div className="admin-layout">
      {/* SIDEBAR */}
      <aside className="admin-sidebar">
        <div className="admin-logo">
          DomPet<span style={{ color: "var(--color-secondary)", marginLeft: "4px" }}>ERP</span>
        </div>
        <nav className="admin-nav">
          {menuItems.map(item => {
            const isActive = pathname === item.path;
            return (
              <Link 
                href={item.path} 
                key={item.path} 
                className={`admin-nav-item ${isActive ? 'active' : ''}`}
              >
                <span>{item.icon}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>
        <div style={{ padding: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <p className="text-sm" style={{ color: '#718096' }}>DomPet Admin v1.0</p>
        </div>
      </aside>

      {/* MAIN LAYOUT */}
      <div className="admin-content-wrapper">
        {/* TOPBAR */}
        <header className="admin-topbar">
          <div style={{ color: '#a0aec0' }}>
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="admin-topbar-profile">
            <div className="admin-avatar">MD</div>
            <span>Dra. Maria (Admin)</span>
          </div>
        </header>

        {/* CONTENT */}
        <main className="admin-main">
          {children}
        </main>
      </div>
    </div>
  );
}
