'use client';

import React, { useState } from 'react';

const servicosAgendaveis = [
  { id: 'consulta', icon: '🩺', title: 'Consulta Clínica Geral', desc: 'Avaliação de rotina ou queixas não-emergenciais.' },
  { id: 'vacina', icon: '💉', title: 'Vacinação', desc: 'Imunização preventiva (V10, Antirrábica, Gripe, Giárdia).' },
  { id: 'especialista', icon: '🧬', title: 'Consulta Especialista', desc: 'Dermatologia, Cardiologia, Oncologia, Ortopedia.' },
  { id: 'exame', icon: '🩻', title: 'Exame de Imagem', desc: 'Raio-X Digital ou Ultrassonografia com doppler.' },
  { id: 'odonto', icon: '🦷', title: 'Avaliação Odontológica', desc: 'Avaliação para limpeza de tártaro e extrações.' },
];

export default function AgendamentoPage() {
  const [selectedService, setSelectedService] = useState('consulta');
  const [agendamentoEnviado, setAgendamentoEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulação de envio para o backend
    setAgendamentoEnviado(true);
    setTimeout(() => {
      setAgendamentoEnviado(false);
    }, 4000);
  };

  return (
    <>
      <div className="page-header" style={{ paddingBottom: '2rem' }}>
        <h1 className="text-h1" style={{ color: 'var(--color-primary-dark)' }}>Portal de Agendamento</h1>
        <p className="text-lead mt-2">Escolha a categoria que o seu pet necessita no momento e faça uma pré-reserva.</p>
      </div>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          
          <div className="appointment-catalog">
            
            {/* Lado Esquerdo: Catálogo Interativo */}
            <div className="appointment-catalog-options">
              <h3 className="text-h3 mb-2">1. Selecione o Tipo de Serviço</h3>
              {servicosAgendaveis.map(serv => (
                <div 
                  key={serv.id}
                  className={`option-card ${selectedService === serv.id ? 'active' : ''}`}
                  onClick={() => setSelectedService(serv.id)}
                >
                  <div style={{ fontSize: '2rem' }}>{serv.icon}</div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--color-font-main)' }}>{serv.title}</h4>
                    <p className="text-sm" style={{ color: 'var(--color-font-light)' }}>{serv.desc}</p>
                  </div>
                  {/* Radio button indicator falso */}
                  <div style={{ 
                    marginLeft: 'auto', 
                    width: '24px', 
                    height: '24px', 
                    borderRadius: '50%', 
                    border: `2px solid ${selectedService === serv.id ? 'var(--color-primary-dark)' : '#ccc'}`,
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    marginTop: '0.5rem'
                  }}>
                    {selectedService === serv.id && <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--color-primary-dark)' }}></div>}
                  </div>
                </div>
              ))}
              
              <div style={{ marginTop: '2rem', padding: '1.5rem', background: '#ffebee', borderRadius: 'var(--radius-md)', border: '1px solid #ffcdd2' }}>
                <h4 style={{ color: '#c62828', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>🚨 ATENÇÃO: Caso de Emergência?</h4>
                <p className="text-sm mt-2" style={{ color: '#b71c1c' }}>Animais engasgados, com dificuldade grave de respirar, convulsão, trauma, atropelamento ou sangramento abundante NÃO DEVEM AGENDAR! Venha IMEDIATAMENTE para nossa clínica (Plantão 24h).</p>
              </div>
            </div>

            {/* Lado Direito: Widget de Formulário */}
            <div>
              <div className="appointment-form-panel">
                <h3 className="text-h3 mb-2 text-center" style={{ color: 'var(--color-primary-dark)' }}>2. Preencha seus Dados</h3>
                
                {agendamentoEnviado ? (
                  <div style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                    <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>✅</div>
                    <h4 style={{ color: 'var(--color-primary-dark)' }}>Agendamento Solicitado!</h4>
                    <p className="text-sm mt-2">Nossa equipe entrará em contato em breve via WhatsApp para confirmar o melhor horário no consultório.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Serviço Selecionado</label>
                      <input 
                        type="text" 
                        readOnly 
                        value={servicosAgendaveis.find(s => s.id === selectedService)?.title || ''} 
                        className="form-control" 
                        style={{ backgroundColor: 'var(--color-bg-alt)', color: 'var(--color-font-main)', fontWeight: 'bold' }} 
                      />
                    </div>
                    <div className="form-group">
                      <label>Nome do Tutor (Seu Nome)</label>
                      <input type="text" className="form-control" placeholder="Digite seu nome completo" required />
                    </div>
                    <div className="form-group">
                      <label>Telefone / WhatsApp</label>
                      <input type="tel" className="form-control" placeholder="(00) 00000-0000" required />
                    </div>
                    <div className="form-group">
                      <label>Nome da Espécie do Pet</label>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <input type="text" className="form-control" placeholder="Nome do Pet" required />
                        <select className="form-control" required>
                          <option value="cao">Cão</option>
                          <option value="gato">Gato</option>
                          <option value="silvestre">Pet Silvestre</option>
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Preferência de Data</label>
                      <input type="date" className="form-control" required />
                    </div>
                    <button type="submit" className="btn btn-primary btn-block" style={{ marginTop: '1.5rem', padding: '1rem', fontSize: '1.1rem' }}>
                      Concluir Pré-Agendamento
                    </button>
                    <p className="text-center text-sm" style={{ marginTop: '1rem', opacity: 0.7 }}>Sua reserva está sujeita à confirmação de nossa recepção.</p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
