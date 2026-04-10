'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import Modal from '../../../components/Modal';

export default function EstoquePage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); toast.success('Produto catalogado com sucesso!'); }} title="Cadastro Manual de Produto">
        <div className="form-group" style={{ marginBottom: '1rem' }}>
          <label>Nome do Produto / Marca</label>
          <input type="text" className="form-input" placeholder="Ex: Ração Premier 15kg" />
        </div>
        <div className="admin-form-row">
          <div className="form-group" style={{ flex: 1 }}>
            <label>Código de Barras</label>
            <input type="text" className="form-input" placeholder="00000000000" />
          </div>
          <div className="form-group" style={{ flex: 1 }}>
            <label>Quantidade Entrada</label>
            <input type="number" className="form-input" defaultValue={1} />
          </div>
        </div>
        <div className="form-group" style={{ marginTop: '1rem' }}>
          <label>Data de Validade (Lote)</label>
          <input type="date" className="form-input" />
        </div>
      </Modal>

      <div className="admin-page-header">
        <h1 className="admin-page-title">Controle de Estoque</h1>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" onClick={() => {
            const tId = toast.loading('Processando arquivo XML da Nota Fiscal...');
            setTimeout(() => {
              toast.success('XML Processado! 14 itens importados pro estoque.', { id: tId });
            }, 2500);
          }} style={{ padding: '0.5rem 1rem' }}>📥 Importar Nota Fiscal (XML)</button>
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)} style={{ padding: '0.5rem 1rem' }}>+ Adicionar Produto Manual</button>
        </div>
      </div>

      <div className="admin-stats-grid" style={{ marginBottom: '2rem' }}>
        <div className="stat-card" style={{ background: '#fff' }}>
          <h3 className="stat-card-title">Total de Itens</h3>
          <p className="stat-card-value">1.452</p>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #f56565' }}>
          <h3 className="stat-card-title" style={{ color: '#f56565' }}>Estoque Baixo</h3>
          <p className="stat-card-value">14 itens</p>
        </div>
        <div className="stat-card" style={{ borderLeft: '4px solid #ed8936' }}>
          <h3 className="stat-card-title" style={{ color: '#ed8936' }}>Vencimento Próximo (30 dias)</h3>
          <p className="stat-card-value">8 itens</p>
        </div>
      </div>

      <div className="admin-panel">
        <div className="admin-panel-header">
          <h3>Inventário Ativo (Farmácia & Insumos)</h3>
        </div>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Cód. Barra</th>
                <th>Produto / Descrição</th>
                <th>Categoria</th>
                <th>Qtd. Atual</th>
                <th>Lote | Validade</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>789100010010</td>
                <td><strong>Vacina V10 Vanguard</strong> (Zoetis)</td>
                <td>Imunobiológicos</td>
                <td>45 Doses</td>
                <td>L31A | <span style={{ color: 'red', fontWeight: 'bold' }}>12/04/2026</span></td>
                <td><span className="badge badge-danger">VENCE EM 4 DIAS</span></td>
              </tr>
              <tr>
                <td>789200020020</td>
                <td><strong>Bravecto 10-20kg</strong></td>
                <td>Antiparasitário</td>
                <td>32 Caixas</td>
                <td>M40 | 18/10/2027</td>
                <td><span className="badge badge-success">OK</span></td>
              </tr>
              <tr>
                <td>789300030030</td>
                <td><strong>Propofol 1% 50ml</strong> (Injetável)</td>
                <td>Anestésico</td>
                <td><span style={{ color: 'red', fontWeight: 'bold' }}>2 Frascos</span></td>
                <td>Z99 | 05/01/2028</td>
                <td><span className="badge badge-warning">ESTOQUE CRÍTICO</span></td>
              </tr>
              <tr>
                <td>789400040040</td>
                <td><strong>Ração Royal Canin Renal Feline 1.5kg</strong></td>
                <td>Nutrição Clínica</td>
                <td>18 Sacos</td>
                <td>L01 | 22/08/2026</td>
                <td><span className="badge badge-success">OK</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
