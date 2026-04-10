import Link from "next/link";
import { Dog, Cat, HeartPulse, Syringe, Clock, Stethoscope, ShieldCheck, Bone, Star, Award, UserCheck } from "lucide-react";
import PetBackgroundPattern from "../components/PetBackgroundPattern";

export default function Home() {
  return (
    <>
      {/* 1. HERO SECTION CINEMATOGRÁFICO */}
      <section style={{ position: 'relative', minHeight: '90vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', paddingBottom: '4rem', paddingTop: '6rem' }}>
        {/* Background Image & Overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1 }}>
          <div style={{ width: '100%', height: '100%', background: 'url("/hero-dog-vet.png") center/cover', position: 'absolute' }}></div>
          {/* Sofisticada Máscara de Vidro (Verde Floresta translúcido) */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(to right, rgba(19,56,26,0.95), rgba(31,140,47,0.75))' }}></div>
          {/* Padrão Acolhedor de Pets Misturado na Sombra */}
          <PetBackgroundPattern />
        </div>
        
        {/* Main Content (Centralizado) */}
        <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'white' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1.75rem', borderRadius: '50px', marginBottom: '2.5rem', fontWeight: 600, fontSize: '0.95rem', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(10px)' }}>
            <HeartPulse size={20} color="var(--color-secondary)" /> Medicina Veterinária Padrão Ouro
          </div>
          
          <h1 className="text-h1 hero-title-clamp" style={{ marginBottom: "1.5rem", color: 'white', maxWidth: '900px', margin: '0 auto 1.5rem' }}>
            A saúde do seu melhor amigo em mãos de <span style={{ color: 'var(--color-secondary)' }}>especialistas</span>.
          </h1>
          
          <p className="text-lead" style={{ marginBottom: "3rem", maxWidth: '750px', margin: '0 auto 3.5rem', color: 'rgba(255,255,255,0.85)', fontSize: '1.25rem' }}>
            A revolução do bem-estar animal começa aqui. Somamos tecnologia de ponta, centro cirúrgico completo e um ambiente absolutamente livre de estresse para cães e gatos.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/agendamento" className="btn btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.25rem', borderRadius: '50px', boxShadow: '0 10px 30px rgba(242,125,22,0.4)', display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
              <Clock size={22} /> Agendar Consulta
            </Link>
          </div>
        </div>

        {/* Quick Badges below Hero Text */}
        <div className="container" style={{ position: 'relative', zIndex: 12, marginTop: '2rem' }}>
          <div className="grid-badges">
            
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid var(--color-border)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'var(--color-bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)', flexShrink: 0 }}>
                <Clock size={32} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ margin: 0, color: 'var(--color-font-main)', fontSize: '1.15rem' }}>Emergência 24H</h4>
                <p style={{ margin: 0, color: 'var(--color-font-light)', fontSize: '0.9rem' }}>Pronto Atendimento Seguro</p>
              </div>
            </div>

            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid var(--color-border)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'var(--color-bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)', flexShrink: 0 }}>
                <ShieldCheck size={32} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ margin: 0, color: 'var(--color-font-main)', fontSize: '1.15rem' }}>Centro Cirúrgico</h4>
                <p style={{ margin: 0, color: 'var(--color-font-light)', fontSize: '0.9rem' }}>Tecnologia e Controle</p>
              </div>
            </div>
            
            <div style={{ background: 'white', padding: '1.5rem', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', alignItems: 'center', gap: '1.5rem', border: '1px solid var(--color-border)' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '18px', background: 'var(--color-bg-alt)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)', flexShrink: 0 }}>
                <Cat size={32} />
              </div>
              <div style={{ textAlign: 'left' }}>
                <h4 style={{ margin: 0, color: 'var(--color-font-main)', fontSize: '1.15rem' }}>Medicina Felina</h4>
                <p style={{ margin: 0, color: 'var(--color-font-light)', fontSize: '0.9rem' }}>Espaço 100% Cat-Friendly</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="section section-padding-top">
        <div className="container">
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
            <h2 className="text-h2" style={{ marginBottom: '1rem' }}>Cuidado especializado para <span style={{ color: 'var(--color-primary-dark)' }}>Cães e Gatos</span></h2>
            <p className="text-body">Oferecemos uma linha completa de medicina veterinária, com equipamentos modernos e tratamentos avançados. Tudo em um só lugar.</p>
          </div>
          
          <div className="grid-services">
            <div className="service-card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center', alignItems: 'center' }}>
              <div className="service-icon" style={{ background: 'var(--color-bg-alt)', color: 'var(--color-primary-dark)' }}><Stethoscope /></div>
              <h3 className="text-h3" style={{ marginBottom: "0.75rem", color: 'var(--color-font-main)' }}>Clínica Geral</h3>
              <p className="text-body">Acompanhamento rotineiro e profilaxia completa para seu pet.</p>
            </div>
            <div className="service-card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center', alignItems: 'center', borderTop: '4px solid var(--color-primary-dark)' }}>
              <div className="service-icon" style={{ background: 'var(--color-bg-alt)', color: 'var(--color-primary-dark)' }}><Cat /></div>
              <h3 className="text-h3" style={{ marginBottom: "0.75rem", color: 'var(--color-font-main)' }}>Medicina Felina</h3>
              <p className="text-body">Ambiente Cat-Friendly com especialistas dedicados unicamente a gatos.</p>
            </div>
            <div className="service-card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center', alignItems: 'center' }}>
              <div className="service-icon" style={{ background: 'var(--color-bg-alt)', color: 'var(--color-primary-dark)' }}><Dog /></div>
              <h3 className="text-h3" style={{ marginBottom: "0.75rem", color: 'var(--color-font-main)' }}>Odontologia</h3>
              <p className="text-body">Limpeza de tártaro e cirurgias com anestesia protetiva e inalatória.</p>
            </div>
            <div className="service-card" style={{ padding: '2.5rem 1.5rem', textAlign: 'center', alignItems: 'center' }}>
              <div className="service-icon" style={{ background: 'var(--color-bg-alt)', color: 'var(--color-primary-dark)' }}><Syringe /></div>
              <h3 className="text-h3" style={{ marginBottom: "0.75rem", color: 'var(--color-font-main)' }}>Imunização</h3>
              <p className="text-body">Vacinas importadas (V10, Raiva, V4) garantindo rigoroso padrão de eficácia.</p>
            </div>
          </div>
          
          <div className="text-center" style={{ marginTop: '3rem' }}>
             <Link href="/servicos" className="btn btn-outline" style={{ padding: '1rem 2rem' }}>Ver Toda Estrutura Clínica</Link>
          </div>
        </div>
      </section>

      {/* 3. NEW SECTION: GALLERY - NOSSO DIA A DIA (PHOTOGRAPHY EXPANSION) */}
      <section className="section section-alt section-padding" style={{ position: 'relative' }}>
        <PetBackgroundPattern />
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div className="text-center" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
            <h2 className="text-h2" style={{ marginBottom: '1rem' }}>Nosso Amor na <span style={{ color: 'var(--color-secondary)' }}>Prática</span></h2>
            <p className="text-body">Não é apenas técnica, depositamos amor em cada batimento cardíaco ouvido. Veja como nossa clínica é um ambiente sem medo para seu animal.</p>
          </div>

          <div className="gallery-custom-grid" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1.5fr) minmax(0, 1fr)', gap: '1.5rem', minHeight: '500px' }}>
            {/* Foto Maior - Vet Tratando / Consultation */}
            <div className="gallery-photo-main" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-md)' }}>
              <div style={{ width: '100%', height: '100%', background: 'url("/gallery-1.png") center/cover', position: 'absolute' }}></div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)', padding: '2rem', color: 'white' }}>
                <h3 className="text-h3" style={{ color: 'white', margin: 0 }}>Medicina Felina Sem Estresse</h3>
              </div>
            </div>

            <div className="gallery-nested-grid" style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: '1.5rem', minHeight: 0 }}>
              {/* Foto do Cliente via URL Dinâmica do Unsplash */}
              <div className="gallery-photo-sub" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '100%', height: '100%', background: 'url("https://images.unsplash.com/photo-1596272875729-ed2ff7d6d9c5?q=80&w=1170&auto=format&fit=crop") center/cover', position: 'absolute' }}></div>
              </div>
              {/* Fisioterapia / Dog Cuidado / Misto */}
              <div className="gallery-photo-sub" style={{ position: 'relative', borderRadius: '24px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ width: '100%', height: '100%', background: 'url("/gallery-2.png") center/cover', position: 'absolute' }}></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. NEW SECTION: TEAM - NOSSO CORPO CLÍNICO */}
      <section className="section section-padding">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ maxWidth: '500px' }}>
              <h2 className="text-h2" style={{ marginBottom: '1rem' }}>Mentes <span style={{ color: 'var(--color-primary-dark)' }}>Brilhantes</span> por Trás dos Cuidados</h2>
              <p className="text-body">Nossos médicos veterinários possuem anos de formação avançada, residência e inesgotável dedicação à causa animal.</p>
            </div>
            <Link href="/sobre" className="btn btn-outline" style={{ display: 'inline-flex', alignItems: 'center' }}>
              <UserCheck size={18} style={{ marginRight: '0.5rem' }} /> Conhecer Toda Equipe
            </Link>
          </div>

          <div className="grid-team">
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: 'var(--color-bg-alt) url("/vet-1.png") center/cover', margin: '0 auto 1.5rem', border: '6px solid var(--color-bg-alt)', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }}></div>
              <h4 className="text-h3" style={{ marginBottom: '0.25rem', fontSize: '1.25rem' }}>Dra. Carolina Mendes</h4>
              <p style={{ color: 'var(--color-secondary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem' }}>Especialista em Felinos</p>
              <p className="text-sm" style={{ color: 'var(--color-font-light)' }}>Mestre pela USP, liderando a abordagem cat-friendly em toda clínica.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: 'var(--color-bg-alt) url("/vet-2.png") center/cover', margin: '0 auto 1.5rem', border: '6px solid var(--color-bg-alt)', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }}></div>
              <h4 className="text-h3" style={{ marginBottom: '0.25rem', fontSize: '1.25rem' }}>Dr. Renato Torres</h4>
              <p style={{ color: 'var(--color-secondary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem' }}>Cirurgião Geral Pleno</p>
              <p className="text-sm" style={{ color: 'var(--color-font-light)' }}>Responsável pelas cirurgias de alta complexidade e oncologia.</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ width: '140px', height: '140px', borderRadius: '50%', background: 'var(--color-bg-alt) url("/vet-3.png") center/cover', margin: '0 auto 1.5rem', border: '6px solid var(--color-bg-alt)', filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.1))' }}></div>
              <h4 className="text-h3" style={{ marginBottom: '0.25rem', fontSize: '1.25rem' }}>Dra. Letícia Otoni</h4>
              <p style={{ color: 'var(--color-secondary)', fontWeight: 600, fontSize: '0.875rem', marginBottom: '1rem' }}>Clínica e Diagnóstico</p>
              <p className="text-sm" style={{ color: 'var(--color-font-light)' }}>Chefe da central de laboratório e exames de imagem avançados.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. NEW SECTION: TESTIMONIALS */}
      <section className="section section-padding" style={{ background: 'var(--color-primary-dark)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div style={{ opacity: 0.15, filter: 'invert(1)' }}>
          <PetBackgroundPattern />
        </div>
        <div className="container text-center" style={{ position: 'relative', zIndex: 10 }}>
          <Award size={48} color="var(--color-primary)" style={{ margin: '0 auto 1.5rem' }} />
          <h2 className="text-h2" style={{ color: 'white', marginBottom: '3rem' }}>O que os tutores dizem de nós</h2>

          <div className="grid-testimonials">
            <div style={{ background: 'rgba(255,255,255,0.08)', padding: '2rem', borderRadius: '16px', textAlign: 'left', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', color: 'var(--color-secondary-hover)', marginBottom: '1rem' }}>
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p style={{ fontStyle: 'italic', color: '#e2e8f0', marginBottom: '1.5rem', lineHeight: 1.6 }}>"Salvaram meu gatinho Tom de uma complicação renal severa. O cuidado na interação para não estressa-lo foi o verdadeiro diferencial. Eternamente grata!"</p>
              <p style={{ fontWeight: 600 }}>Camila Ribeiro</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>Tutora de um Felino Mestiço</p>
            </div>
            
            <div style={{ background: 'rgba(255,255,255,0.08)', padding: '2rem', borderRadius: '16px', textAlign: 'left', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', color: 'var(--color-secondary-hover)', marginBottom: '1rem' }}>
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p style={{ fontStyle: 'italic', color: '#e2e8f0', marginBottom: '1.5rem', lineHeight: 1.6 }}>"A recepção 24h me atendeu super bem de madrugada. O Rex teve uma torção gástrica e o Dr. Renato o trouxe de volta à vida. Estrutura impecável."</p>
              <p style={{ fontWeight: 600 }}>Marcos Antunes</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>Tutor de um Pastor Alemão</p>
            </div>
            
            <div style={{ background: 'rgba(255,255,255,0.08)', padding: '2rem', borderRadius: '16px', textAlign: 'left', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', color: 'var(--color-secondary-hover)', marginBottom: '1rem' }}>
                <Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} /><Star fill="currentColor" size={20} />
              </div>
              <p style={{ fontStyle: 'italic', color: '#e2e8f0', marginBottom: '1.5rem', lineHeight: 1.6 }}>"Levamos nossos pugs apenas para aplicação de vacinas até conhecermos a limpeza de tártaro inalatória deles. Muito seguro. É o nosso porto seguro."</p>
              <p style={{ fontWeight: 600 }}>Tânia Alves</p>
              <p style={{ fontSize: '0.85rem', color: 'var(--color-primary)' }}>Tutora de dois Pugs</p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
