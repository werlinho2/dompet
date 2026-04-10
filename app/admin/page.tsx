'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../components/Modal';

export default function AdminDashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      {/* Modal Genérico Simulação */}
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); toast.success('Atendimento salvo com sucesso!'); }} title="Criar Novo Atendimento">
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Nome do Pet</label>
          <input type="text" className="form-input" placeholder="Ex: Bob" />
        </div>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Motivo da Visita</label>
          <select className="form-input">
            <option>Consulta de Rotina</option>
            <option>Urgência/Emergência</option>
            <option>Retorno</option>
            <option>Vacinação</option>
          </select>
        </div>
        <div className="form-group">
          <label>Doutor Solicitado</label>
          <select className="form-input">
            <option>Dr. Renato (Cirurgia)</option>
            <option>Dra. Maria (Clínico Geral)</option>
            <option>Dra. Ana (Ultrassom)</option>
          </select>
        </div>
      </Modal>

      <div className="admin-page-header">
        <h1 className="admin-page-title">Visão Geral</h1>
        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ padding: '0.5rem 1rem' }}>+ Novo Atendimento</button>
      </div>

      <div className="admin-stats-grid">
        <div className="stat-card">
          <div className="stat-card-title">Pacientes Hoje</div>
          <div className="stat-card-value">24</div>
          <div className="stat-card-delta delta-positive">↗ +3 relação a ontem</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Faturamento Mês</div>
          <div className="stat-card-value">R$ 42.500</div>
          <div className="stat-card-delta delta-positive">↗ +12% relação ao mês anterior</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Internados na UTI</div>
          <div className="stat-card-value">5</div>
          <div className="stat-card-delta delta-negative">Alerta de lotação</div>
        </div>
        <div className="stat-card">
          <div className="stat-card-title">Produtos Próx. Vencimento</div>
          <div className="stat-card-value">8</div>
          <div className="stat-card-delta delta-negative">Verificar estoque!</div>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header">
          <h3>Próximos Agendamentos (Hoje)</h3>
        </div>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Horário</th>
                <th>Paciente</th>
                <th>Tutor</th>
                <th>Tipo</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>09:00</td>
                <td><strong>Thor</strong> (Golden Retriever)</td>
                <td>Roberto Almeida</td>
                <td>Consulta de Rotina</td>
                <td><span className="badge badge-success">Aguardando Recepção</span></td>
              </tr>
              <tr>
                <td>09:30</td>
                <td><strong>Mia</strong> (Persa)</td>
                <td>Camila Santos</td>
                <td>Especialista (Dermatologia)</td>
                <td><span className="badge badge-warning">Em Atendimento</span></td>
              </tr>
              <tr>
                <td>10:00</td>
                <td><strong>Bidu</strong> (Pug)</td>
                <td>João Pedro</td>
                <td>Retorno Cirúrgico</td>
                <td><span className="badge badge-info">Confirmado</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
