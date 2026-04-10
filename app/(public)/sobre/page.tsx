export default function SobrePage() {
  return (
    <>
      <div className="page-header">
        <h1 className="text-h1" style={{ color: 'var(--color-primary-dark)' }}>Sobre a DomPet</h1>
        <p className="text-lead mt-2">Nossa história, nossa missão e o amor que nos move.</p>
      </div>

      <section className="section">
        <div className="container">
          <div className="about-grid">
            <div>
              <h2 className="text-h2 mb-2">Medicina Veterinária com propósito</h2>
              <p className="text-body mb-2" style={{ fontSize: '1.1rem' }}>
                A Clínica Veterinária DomPet nasceu do sonho de oferecer um atendimento verdadeiramente humanizado para os animais de estimação da região. Acreditamos que cada pet é um membro fundamental da família, e tratamos cada paciente com a dignidade, o respeito e a técnica que eles merecem.
              </p>
              <p className="text-body mb-2" style={{ fontSize: '1.1rem' }}>
                Com mais de 10 anos de experiência acumulada, nossa estrutura moderna na Serra-ES foi desenhada do zero para minimizar o estresse animal. Possuímos consultórios cat-friendly, separação acústica nas internações e tecnologia hospitalar humana adaptada para uso veterinário.
              </p>
              
              <div style={{ padding: '1.5rem', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)', marginTop: '2rem' }}>
                <h3 className="text-h3" style={{ color: 'var(--color-secondary)' }}>Nossa Missão</h3>
                <p className="text-body">Promover saúde, bem-estar e longevidade aos pets através de medicina de precisão aliada ao afeto e compaixão.</p>
              </div>
            </div>
            
            <div className="about-image-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <img src="https://images.unsplash.com/photo-1576201836106-db1758fd1c97?q=80&w=2670&auto=format&fit=crop" alt="Cachorro Feliz com Vet" style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              <img src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=2594&auto=format&fit=crop" alt="Equipe Vet" style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
