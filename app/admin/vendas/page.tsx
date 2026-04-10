'use client';

import React, { useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import toast from 'react-hot-toast';

interface CartItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

export default function VendasPDVPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([
    { id: '1', description: 'Ração Golden Premium Cães Adultos 15kg', quantity: 1, unitPrice: 145.90, totalPrice: 145.90 },
    { id: '2', description: 'Shampoo Pet Clean Pelos Claros 500ml', quantity: 2, unitPrice: 22.00, totalPrice: 44.00 },
    { id: '3', description: 'NexGard 10-25kg (3 Tabletes)', quantity: 1, unitPrice: 290.00, totalPrice: 290.00 }
  ]);

  // Estados dos Dados Cadastrais
  const [clientName, setClientName] = useState('');
  const [tutorCPF, setTutorCPF] = useState('');
  const [tutorPhone, setTutorPhone] = useState('');
  const [petName, setPetName] = useState('');
  const [petBreed, setPetBreed] = useState('');
  
  const [paymentMethod, setPaymentMethod] = useState('Cartão de Crédito');

  const subtotal = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);

  const formatCurrency = (value: number) => {
    return `R$ ${value.toFixed(2).replace('.', ',')}`;
  };

  const removeItem = (id: string) => {
    setCartItems(cartItems.filter(item => item.id !== id));
  };

  const handleFinalizarAgendamento = () => {
    if (cartItems.length === 0) {
      toast.error("Adicione itens ao carrinho antes de finalizar.");
      return;
    }

    // Geração do PDF
    const doc = new jsPDF();
    const dataAtual = new Date().toLocaleString('pt-BR');

    // Cabeçalho da Clínica
    doc.setFontSize(22);
    doc.setTextColor(34, 139, 34); // Cor Verde Similar
    doc.text("DomPet Clínica Veterinária", 14, 22);
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text("CNPJ: 00.000.000/0001-00 - Serra, ES", 14, 28);
    doc.text(`Data da Emissão: ${dataAtual}`, 14, 34);

    // Bloco de Dados do Tutor e Paciente
    let currentY = 44;
    doc.setFontSize(11);
    doc.setTextColor(0);
    doc.setFont("helvetica", "bold");
    doc.text("DADOS DO CLIENTE E PACIENTE", 14, currentY);
    
    doc.setFont("helvetica", "normal");
    currentY += 6;
    doc.text(`Tutor Responsável: ${clientName || 'Consumidor Não Identificado'}`, 14, currentY);
    
    if (tutorCPF) {
      currentY += 6;
      doc.text(`CPF: ${tutorCPF}`, 14, currentY);
    }
    if (tutorPhone) {
      currentY += 6;
      doc.text(`Contato (WhatsApp): ${tutorPhone}`, 14, currentY);
    }
    if (petName) {
      currentY += 8;
      doc.setFont("helvetica", "bold");
      doc.text(`Paciente Prontuário: ${petName}`, 14, currentY);
      doc.setFont("helvetica", "normal");
      if (petBreed) {
        doc.text(` - Espécie/Raça: ${petBreed}`, doc.getTextWidth(`Paciente Prontuário: ${petName}`) + 15, currentY);
      }
    }

    currentY += 8;

    // Linha Separadora
    doc.setLineWidth(0.5);
    doc.line(14, currentY, 196, currentY);

    currentY += 10;
    // Titulo da Tabela
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Recibo de Compra / Procedimentos", 14, currentY);

    // Corpo da Tabela
    const tableBody = cartItems.map(item => [
      item.description,
      item.quantity.toString(),
      formatCurrency(item.unitPrice),
      formatCurrency(item.totalPrice)
    ]);

    autoTable(doc, {
      startY: currentY + 5,
      head: [['Descrição do Item', 'Qtd', 'Vlr Unit.', 'Total']],
      body: tableBody,
      theme: 'grid',
      headStyles: { fillColor: [116, 180, 160] }, // Cor Tema (Teal)
      styles: { fontSize: 10, font: 'helvetica' }
    });

    // Subtotal e Pagamento
    const finalY = (doc as any).lastAutoTable.finalY || currentY + 5;
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Forma de Pagamento: ${paymentMethod}`, 14, finalY + 15);
    
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(`TOTAL PAGO: ${formatCurrency(subtotal)}`, 14, finalY + 25);

    // Assinatura ou Termo Médico
    doc.setLineWidth(0.2);
    doc.line(14, finalY + 45, 100, finalY + 45);
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.text("Assinatura do Responsável", 20, finalY + 50);

    // Rodapé Institucional
    doc.setFontSize(9);
    doc.setTextColor(150);
    doc.text("Agradecemos a preferência! Confie a saúde veterinária avançada e carinho conosco.", 14, finalY + 65);

    // Dispara o Donwload
    doc.save(`Prontuario_Recibo_${clientName.replace(/\s+/g, '_') || 'PDV'}.pdf`);

    // Resetar PDV Simulation
    setCartItems([]);
    setClientName('');
    setTutorCPF('');
    setTutorPhone('');
    setPetName('');
    setPetBreed('');
  };

  return (
    <>
      <div className="admin-page-header">
        <h1 className="admin-page-title">Ponto de Venda (PDV) / Caixa</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1.1fr', gap: '2rem' }}>
        
        {/* Painel Esquerdo - Seleção de Vendas */}
        <div className="admin-panel" style={{ marginBottom: 0 }}>
          <div className="admin-panel-header">
            <h3>Terminal de Venda</h3>
          </div>
          <div style={{ padding: '1.5rem' }}>
            <div className="admin-form-row">
              <input type="text" className="form-input" placeholder="🛒 Digite Serviço, Cirurgia ou Produto (Cód Barra)..." style={{ flexGrow: 1 }} />
              <button className="btn btn-outline">Lançar Item</button>
            </div>
            
            <table className="admin-table" style={{ marginTop: '1rem' }}>
              <thead>
                <tr>
                  <th>Descrição</th>
                  <th>Qtd</th>
                  <th>Preço Unit.</th>
                  <th>Total</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: '#a0aec0' }}>
                      Nenhum item na fatura.
                    </td>
                  </tr>
                ) : (
                  cartItems.map(item => (
                    <tr key={item.id}>
                      <td>{item.description}</td>
                      <td>{item.quantity}</td>
                      <td>{formatCurrency(item.unitPrice)}</td>
                      <td>{formatCurrency(item.totalPrice)}</td>
                      <td><button onClick={() => removeItem(item.id)} style={{ color: '#f56565', cursor: 'pointer', background: 'none', border: 'none', fontWeight: 'bold' }}>Remover</button></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Painel Direito - Fechamento de Vínculos e Documentação */}
        <div className="admin-panel" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="admin-panel-header" style={{ background: '#1a202c', color: 'white' }}>
            <h3>Fechamento e Prontuário</h3>
          </div>
          <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
            
            <h4 style={{ fontSize: '1rem', color: '#4a5568', marginBottom: '0.75rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Dados do Cadastrais (Tutor)</h4>
            
            <div className="form-group" style={{ marginBottom: '0.75rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Nome do Cliente / Tutor" 
                value={clientName}
                onChange={e => setClientName(e.target.value)}
              />
            </div>
            
            <div className="admin-form-row" style={{ marginBottom: '0.75rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="CPF" 
                value={tutorCPF}
                onChange={e => setTutorCPF(e.target.value)}
              />
              <input 
                type="tel" 
                className="form-input" 
                placeholder="Telefone (WhatsApp)" 
                value={tutorPhone}
                onChange={e => setTutorPhone(e.target.value)}
              />
            </div>

            <h4 style={{ fontSize: '1rem', color: '#4a5568', margin: '1rem 0 0.75rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Identificação do Paciente Pet</h4>
            
            <div className="admin-form-row" style={{ marginBottom: '1rem' }}>
              <input 
                type="text" 
                className="form-input" 
                placeholder="Nome do Pet (Ex: Thor)" 
                value={petName}
                onChange={e => setPetName(e.target.value)}
              />
              <input 
                type="text" 
                className="form-input" 
                placeholder="Ração/Espécie (Ex: Golden Retriever)" 
                value={petBreed}
                onChange={e => setPetBreed(e.target.value)}
              />
            </div>

            <h4 style={{ fontSize: '1rem', color: '#4a5568', margin: '1rem 0 0.75rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '0.25rem' }}>Pagamento</h4>
            <div className="form-group">
              <select 
                className="form-input" 
                value={paymentMethod}
                onChange={e => setPaymentMethod(e.target.value)}
              >
                <option value="Cartão de Crédito">💳 Cartão de Crédito</option>
                <option value="Cartão de Débito">💳 Cartão de Débito</option>
                <option value="PIX / Transferência">📱 PIX / Transferência Instantânea</option>
                <option value="Dinheiro em Espécie">💵 Dinheiro em Espécie</option>
              </select>
            </div>

            <div style={{ marginTop: 'auto', background: '#f8fafc', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span style={{ color: '#718096' }}>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <span style={{ color: '#718096' }}>Descontos Aplicados</span>
                <span>R$ 0,00</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '2px dashed #cbd5e0', paddingTop: '1rem', fontSize: '1.5rem', fontWeight: 'bold', color: '#2d3748' }}>
                <span>Total a Pagar</span>
                <span style={{ color: 'var(--color-primary-dark)' }}>{formatCurrency(subtotal)}</span>
              </div>
              
              <button 
                onClick={handleFinalizarAgendamento}
                className="btn btn-primary" 
                style={{ width: '100%', marginTop: '1.5rem', padding: '1rem', fontSize: '1.1rem', backgroundColor: '#48bb78', border: 'none', boxShadow: 'none' }}
              >
                📥 Gerar Fatura e Recibo PDF
              </button>
            </div>
          </div>
        </div>
        
      </div>
    </>
  );
}
