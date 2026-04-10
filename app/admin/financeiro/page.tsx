'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../../components/Modal';

export default function FinanceiroPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); toast.success('Novo lançamento salvo no caixa da clínica!'); }} title="Lançar Movimentação Manual">
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Tipo de Lançamento</label>
          <select className="form-input">
            <option>Receita (Entrada)</option>
            <option>Despesa (Saída)</option>
          </select>
        </div>
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Histórico / Descrição da Movimentação</label>
          <input type="text" className="form-input" placeholder="Ex: Pagamento conta de luz" />
        </div>
        <div className="admin-form-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label>Valor (R$)</label>
            <input type="text" className="form-input" placeholder="0,00" />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Data de Vencimento/Pago</label>
            <input type="date" className="form-input" />
          </div>
        </div>
      </Modal>

      <div className="admin-page-header">
        <h1 className="admin-page-title">Controle Financeiro</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={() => toast.success('Iniciando o Download do Csv Financeiro (Mês Atual)...', { icon: '⬇️' })} style={{ padding: '0.5rem 1rem' }}>Baixar Relatórios</button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ padding: '0.5rem 1rem' }}>Nova Movimentação</button>
        </div>
      </div>

      <div className="admin-stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card" style={{ background: '#f0fff4' }}>
          <h3 className="stat-card-title">Receita do Mês</h3>
          <p className="stat-card-value text-green-700">R$ 52.400,00</p>
        </div>
        <div className="stat-card" style={{ background: '#fff5f5' }}>
          <h3 className="stat-card-title">Despesas (Contas a Pagar)</h3>
          <p className="stat-card-value text-red-700">R$ 18.250,00</p>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #ed8936' }}>
          <h3 className="stat-card-title">Clientes Inadimplentes</h3>
          <p className="stat-card-value">R$ 3.150,00</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        {/* Lado Esquerdo - Entradas (Clientes) */}
        <div className="admin-panel">
          <div className="admin-panel-header">
            <h3>Controle de Clientes (Recebimentos)</h3>
          </div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tutor</th>
                  <th>Serviço/Produto</th>
                  <th>Valor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Marcos Silva</td>
                  <td>Cirurgia Ortopédica (Rex)</td>
                  <td>R$ 2.500,00</td>
                  <td><span className="badge badge-success">PAGO (Pix)</span></td>
                </tr>
                <tr>
                  <td>Ana Joaquina</td>
                  <td>Internação UTI (Bolinha)</td>
                  <td>R$ 850,00</td>
                  <td><span className="badge badge-danger">DÉBITO PENDENTE</span></td>
                </tr>
                <tr>
                  <td>Carlos Eduardo</td>
                  <td>Vacina V10 + Consulta</td>
                  <td>R$ 280,00</td>
                  <td><span className="badge badge-success">PAGO (Cartão)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Lado Direito - Contas a Pagar (Despesas) */}
        <div className="admin-panel">
          <div className="admin-panel-header" style={{ borderBottom: '1px solid #f56565' }}>
            <h3>Contas a Pagar (Despesas)</h3>
          </div>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Fornecedor / Custo</th>
                  <th>Vencimento</th>
                  <th>Valor</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Distribuidora Vet (Medicamentos)</td>
                  <td>10/04/2026</td>
                  <td>R$ 4.200,00</td>
                  <td><span className="badge badge-warning">VENCE NESTA SEMANA</span></td>
                </tr>
                <tr>
                  <td>Energisa (Conta de Luz)</td>
                  <td>15/04/2026</td>
                  <td>R$ 1.850,00</td>
                  <td><span className="badge badge-info">A VENCER</span></td>
                </tr>
                <tr>
                  <td>Laboratório Central (Exames Terceirizados)</td>
                  <td>05/04/2026</td>
                  <td>R$ 2.100,00</td>
                  <td><span className="badge badge-success">PAGO</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
