import Link from 'next/link';

export default function ServicosPage() {
  return (
    <>
      <div className="page-header">
        <h1 className="text-h1" style={{ color: 'var(--color-primary-dark)' }}>Nossos Serviços</h1>
        <p className="text-lead mt-2">Cuidado completo, diagnósticos precisos e acolhimento.</p>
      </div>

      <section className="section" style={{ paddingTop: '2rem' }}>
        <div className="container">
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">🩺</div>
              <h3 className="service-title">Consultas Clínicas Pediátricas e Geriátricas</h3>
              <p className="text-body">Atendimento clínico especializado focado em prevenção. Desde o protocolo vacinal inicial do seu filhote até o acompanhamento vitalício do seu paciente geriátrico.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">💉</div>
              <h3 className="service-title">Programa de Imunização</h3>
              <p className="text-body">Utilizamos as vacinas importadas mais seguras do mercado (V10, Antirrábica, Giárdia, Gripe, Leishmaniose) garantindo altíssima conversão de anticorpos.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">✂️</div>
              <h3 className="service-title">Centro Cirúrgico de Alta Complexidade</h3>
              <p className="text-body">Equipado com anestesia inalatória, monitoração multiparamétrica, ventilação mecânica e profissionais especialistas em cirurgias gerais e ortopédicas.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🩻</div>
              <h3 className="service-title">Diagnóstico por Imagem e Laboratório</h3>
              <p className="text-body">Raio-X digitalizado e Ultrassonografia com doppler. Resultados de exames laboratoriais básicos (hemograma) entregues em até 15 minutos.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🏥</div>
              <h3 className="service-title">Internação UTI e Semi-Intensiva</h3>
              <p className="text-body">Espaços separados para cães e felinos (Cat-friendly). Oxigenoterapia on-demand, bombas de infusão contínua e veterinário monitorando 24h por dia.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🦷</div>
              <h3 className="service-title">Odontologia Veterinária</h3>
              <p className="text-body">Profilaxia dental, remoção de tártaro, extrações complexas e tratamento de periodontite para garantir que seu pet não sinta dores ocultas.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🧬</div>
              <h3 className="service-title">Especialidades Médicas</h3>
              <p className="text-body">Dermatologia, Cardiologia, Oncologia, Neurologia e Endocrinologia disponíveis sob agendamento com nossa rede de mestres e doutores parceiros.</p>
            </div>
          </div>
          
          <div className="text-center" style={{ marginTop: '4rem' }}>
            <Link href="/agendamento" className="btn btn-primary" style={{ padding: '1rem 3rem', fontSize: '1.25rem' }}>
              Agendar Serviço
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
