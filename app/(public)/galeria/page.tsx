export default function GaleriaPage() {
  return (
    <>
      <div className="page-header">
        <h1 className="text-h1" style={{ color: 'var(--color-primary-dark)' }}>Nossa Estrutura</h1>
        <p className="text-lead mt-2">Visita virtual pela nossa clínica desenhada para o conforto do seu pet.</p>
      </div>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="gallery-grid">
            <div className="gallery-item">
              <img src="/images/gallery-1.png" alt="Salas de Consulta" />
              <div className="gallery-overlay">
                <h4>Consultórios Cat-Friendly</h4>
                <p className="text-sm">Ambiente livre do cheiro de cães para não estressar felinos.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/gallery-2.png" alt="Centro Cirúrgico" />
              <div className="gallery-overlay">
                <h4>Centro Cirúrgico</h4>
                <p className="text-sm">Equipamentos de suporte à vida e ventilação avançada.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="/images/gallery-3.png" alt="Área de Recuperação" />
              <div className="gallery-overlay">
                <h4>Recuperação e UTI</h4>
                <p className="text-sm">Recuperação anestésica quente, segura e monitorada.</p>
              </div>
            </div>
            {/* Adicionando alguns placeholders adicionais para compor a galeria */}
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1596222734185-30fa2eedce4e?q=80&w=2670&auto=format&fit=crop" alt="Laboratório" />
              <div className="gallery-overlay">
                <h4>Laboratório Próprio</h4>
                <p className="text-sm">Resultados rápidos para urgências.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1581888227599-779811939961?q=80&w=2574&auto=format&fit=crop" alt="Recepção" />
              <div className="gallery-overlay">
                <h4>Recepção</h4>
                <p className="text-sm">Área de espera ampla e moderna.</p>
              </div>
            </div>
            <div className="gallery-item">
              <img src="https://images.unsplash.com/photo-1628009368231-7bb7cbcb8127?q=80&w=2670&auto=format&fit=crop" alt="RaioX" />
              <div className="gallery-overlay">
                <h4>Diagnóstico de Imagem</h4>
                <p className="text-sm">Raio-X Digital moderno.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
