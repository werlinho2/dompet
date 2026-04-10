'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../../components/Modal';

export default function AtendimentosPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Modal de Novo Registro */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); toast.success('Prontuário atualizado!'); }} title="Novo Registro Clínico">
        <p style={{ color: '#718096', marginBottom: '1rem' }}>Insira os detalhes técnicos do procedimento realizado para anexar ao prontuário do paciente.</p>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Identificador do Paciente (Prontuário)</label>
          <input type="text" className="form-input" placeholder="Ex: #4902 - Luna" />
        </div>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Relatório Médico</label>
          <textarea className="form-input" rows={4} placeholder="Paciente apresentou melhora nos quadros vitais..."></textarea>
        </div>
      </Modal>

      <div className="admin-page-header">
        <h1 className="admin-page-title">Registros Clínicos</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={() => toast('Filtros Avançados ativados (Simulação)', { icon: '🔍' })} style={{ padding: '0.5rem 1rem' }}>Filtros Avançados</button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ padding: '0.5rem 1rem' }}>Novo Registro</button>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header">
          <h3>Histórico Recente de Atendimentos</h3>
        </div>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Paciente</th>
                <th>Procedimento Realizado</th>
                <th>Médico Responsável</th>
                <th>Prontuário Eletrônico</th>
                <th>Status Terapêutico</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>08/04/2026 - 15:30</td>
                <td><strong>Luna</strong> (SRD - Cão)</td>
                <td>Consulta + Aplicação V10</td>
                <td>Dra. Maria (CRMV-ES 1234)</td>
                <td><button onClick={() => toast.success('Carregando prontuário #4901 em nova janela...')} style={{ color: 'var(--color-primary-dark)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.95rem' }}>Ver Prontuário #4901</button></td>
                <td><span className="badge badge-success">Alta</span></td>
              </tr>
              <tr>
                <td>08/04/2026 - 13:00</td>
                <td><strong>Tom</strong> (Siamês - Gato)</td>
                <td>Castração Eletiva</td>
                <td>Dr. Renato (Cirurgia)</td>
                <td><button onClick={() => toast.success('Carregando ficha cirúrgica...')} style={{ color: 'var(--color-primary-dark)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.95rem' }}>Ver Ficha Cirúrgica</button></td>
                <td><span className="badge badge-warning">Em Recuperação</span></td>
              </tr>
              <tr>
                <td>07/04/2026 - 22:15</td>
                <td><strong>Rex</strong> (Pastor Alemão)</td>
                <td>Atendimento de Emergência (Torção)</td>
                <td>Dra. Beatriz (Plantão)</td>
                <td><button onClick={() => toast.success('Acesso negado: Requer elevação de privilégios médicos', { icon: '🔒' })} style={{ color: 'var(--color-primary-dark)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.95rem' }}>Ver Prontuário #4899</button></td>
                <td><span className="badge badge-danger">Internado UTI</span></td>
              </tr>
              <tr>
                <td>07/04/2026 - 10:45</td>
                <td><strong>Nina</strong> (Yorkshire)</td>
                <td>Ultrassonografia Abdominal</td>
                <td>Dr. Carlos (Imagem)</td>
                <td><button onClick={() => toast.success('Baixando PDF do Laudo...')} style={{ color: 'var(--color-primary-dark)', background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', fontSize: '0.95rem' }}>Ver Laudo Emitido</button></td>
                <td><span className="badge badge-success">Finalizado</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
