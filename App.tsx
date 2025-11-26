import React, { useState } from 'react';
import { Menu, X, Target, Calendar, Award, Monitor, Book, Link as LinkIcon, Users, FileText, CheckCircle, MapPin, List } from 'lucide-react';
import RosaPresenter from './components/RosaPresenter';
import SectionWrapper from './components/SectionWrapper';

const App: React.FC = () => {
  const [currentTip, setCurrentTip] = useState<string>("Olá! Sou a Rosa. Vamos transformar o SUS juntos?");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false); // New state for loading

  const navLinks = [
    { href: "#identificacao", label: "Identificação" },
    { href: "#sobre", label: "Justificativa" },
    { href: "#objetivos", label: "Objetivos" },
    { href: "#estrutura", label: "Módulos" },
    { href: "#metodologia", label: "Metodologia" },
    { href: "#cronograma", label: "Cronograma" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <RosaPresenter message={currentTip} isLoading={isLoading} /> {/* Pass isLoading prop */}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm shadow-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <a href="#home" className="text-xl md:text-2xl font-extrabold text-primary tracking-tight">
                PET-Saúde <span className="text-secondary">Equidade</span>
              </a>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex space-x-6 xl:space-x-8">
              {navLinks.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href} 
                  className="text-sm font-medium text-gray-600 hover:text-secondary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a href="entrar.html" className="bg-accent text-primary px-5 py-2 rounded-full font-bold text-sm hover:shadow-lg hover:scale-105 transition-all">
                Entrar
              </a>
            </nav>

            {/* Mobile Menu Button */}
            <div className="lg:hidden">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-primary hover:text-secondary p-2"
                aria-label="Menu"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 absolute w-full shadow-lg h-screen overflow-y-auto pb-20 z-50">
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <a 
                  key={link.href} 
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-secondary hover:bg-gray-50"
                >
                  {link.label}
                </a>
              ))}
               <a 
                href="entrar.html"
                onClick={() => setMobileMenuOpen(false)}
                className="block mt-4 text-center bg-accent text-primary font-bold py-3 rounded-md"
              >
                Entrar no Curso
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* 0. Home Section */}
        <section id="home" className="relative bg-primary text-white py-24 md:py-32 overflow-hidden scroll-mt-20">
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
             <p className="text-accent font-bold text-xl md:text-2xl mb-4 tracking-wider uppercase">PET-Saúde Equidade | 2025–2026</p>
             <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
               Educação Profissional <br/><span className="text-white">Equidade em Saúde</span>
             </h1>
             <div className="flex flex-col sm:flex-row justify-center gap-4 mt-10">
                <a href="entrar.html" className="bg-accent text-primary px-8 py-4 rounded-xl text-lg font-bold shadow-xl hover:scale-105 transition-transform">
                  Entrar no Curso
                </a>
                <a href="#identificacao" className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white hover:text-primary transition-colors">
                  Saiba Mais
                </a>
             </div>
          </div>
        </section>

        {/* 1. Identificação */}
        <SectionWrapper 
          id="identificacao" 
          tip="Confira aqui todos os detalhes técnicos, nossa equipe de peso e o link oficial para inscrição."
          onVisible={setCurrentTip}
          className="bg-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-10 border-b-4 border-secondary inline-block pb-2">
              1. Identificação
            </h2>

            {/* 1.1 Apresentação */}
            <div className="grid lg:grid-cols-2 gap-12 mb-12">
              <div className="bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
                 <h3 className="text-xl font-bold text-secondary mb-6 flex items-center gap-2">
                   <FileText /> 1.1 Apresentação
                 </h3>
                 <ul className="space-y-4 text-sm md:text-base">
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Título:</span>
                     <span className="text-gray-700">Educação Profissional - Equidade em Saúde</span>
                   </li>
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Modalidade:</span>
                     <span className="text-gray-700">Híbrido (online e presencial)</span>
                   </li>
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Carga horária:</span>
                     <span className="text-gray-700">60h</span>
                   </li>
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Certificação:</span>
                     <span className="text-gray-700">Certificado de conclusão</span>
                   </li>
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Público-alvo:</span>
                     <span className="text-gray-700">Trabalhadoras e trabalhadores da saúde - SESAPI</span>
                   </li>
                   <li className="flex flex-col sm:flex-row sm:items-baseline gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Período:</span>
                     <span className="text-gray-700">Novembro 2025 a Abril 2026</span>
                   </li>
                   <li className="flex flex-col sm:flex-row gap-2">
                     <span className="font-bold text-primary min-w-[140px]">Local:</span>
                     <span className="text-gray-700">
                       - Plataforma ESP-PI / SESAPI<br/>
                       - Encontros presenciais na SESAPI com a participação de convidados e movimentos sociais.
                     </span>
                   </li>
                 </ul>
                 <div className="mt-8">
                   <a href="entrar.html" className="inline-block bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-purple-900 transition-colors">
                     Acesso após inscrição (Entrar)
                   </a>
                 </div>
              </div>

              <div className="space-y-6">
                {/* 1.2 Promotores */}
                <div className="bg-white p-6 rounded-xl shadow-md border-l-4 border-accent">
                   <h3 className="text-xl font-bold text-secondary mb-4 flex items-center gap-2">
                     <Award /> 1.2 Promotores
                   </h3>
                   <ul className="space-y-2 text-sm text-gray-700 font-medium">
                     <li>UNIVERSIDADE FEDERAL DO PIAUÍ – UFPI</li>
                     <li>NÚCLEO DE ESTUDOS EM SAÚDE PÚBLICA (NESP/UFPI)</li>
                     <li>PET SAÚDE: EQUIDADE UFPI/SESAPI</li>
                     <li>SECRETARIA DE ESTADO DA SAÚDE DO PIAUÍ (SESAPI)</li>
                     <li>ESCOLA DE SAÚDE PÚBLICA DO ESTADO DO PIAUÍ (ESP-PI)</li>
                   </ul>
                </div>

                {/* 1.3 Inscrição */}
                <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
                   <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                     <LinkIcon /> 1.3 Inscrição
                   </h3>
                   <p className="text-gray-600 mb-2 text-sm">Link disponibilizado pela Escola de Saúde Pública do Piauí (ESP-PI):</p>
                   <a 
                     href="https://doity.com.br/educacao-profissional" 
                     target="_blank" 
                     rel="noreferrer"
                     className="text-secondary font-bold hover:underline break-all"
                   >
                     https://doity.com.br/educacao-profissional
                   </a>
                </div>
                
                 {/* 1.5 & 1.6 Coordenação e Colaboradores */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                   <h3 className="text-lg font-bold text-gray-800 mb-3">Coordenação & Colaboradores</h3>
                   <div className="mb-4">
                     <span className="text-xs font-bold uppercase text-gray-500">1.5 Coordenação:</span>
                     <p className="font-medium text-sm">Professora Lucia</p>
                   </div>
                   <div>
                     <span className="text-xs font-bold uppercase text-gray-500">1.6 Colaboradores:</span>
                     <ul className="text-sm space-y-2 mt-2 text-gray-700">
                       <li><strong>Mirian Perpétua Palha Dias Parente</strong> - Diretora (ESP-PI/SESAPI) <br/><span className="text-xs text-gray-500 italic">Apoiadora do Projeto</span></li>
                       <li><strong>Jacira Gonsalves de Oliveira</strong> - Assistente de Serviço I (ESP-PI) <br/><span className="text-xs text-gray-500 italic">Criadora do Link de Inscrição</span></li>
                       <li><strong>David Perfeito Leôncio</strong> – Desenvolvedor WEB (ESP-PI) <br/><span className="text-xs text-gray-500 italic">Desenvolvedor da Plataforma</span></li>
                       <li><strong>Rochely da Silva Barros</strong> - Ciências sociais (PET SAÚDE) <br/><span className="text-xs text-gray-500 italic">Desenvolvedora da Ferramenta</span></li>
                     </ul>
                   </div>
                </div>
              </div>
            </div>

            {/* 1.4 Auditoria / Equipe Detalhada */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200">
               <div className="bg-gray-50 p-6 border-b border-gray-200">
                  <h3 className="text-xl font-bold text-primary flex items-center gap-2">
                    <Users /> 1.4 Auditoria
                  </h3>
               </div>
               <div className="p-6 grid md:grid-cols-3 gap-8 text-sm">
                  <div>
                    <h4 className="font-bold text-secondary mb-3 uppercase tracking-wider bg-secondary/5 inline-block px-2 py-1 rounded">Tutor/a (UFPI)</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>Ângelo Brito Rodrigues – Medicina Comunitária</li>
                      <li>Bruno Leandro Diniz – Medicina Veterinária</li>
                      <li>Fernando Jose Guedes da Silva Junior – Enfermagem</li>
                      <li>Ilres</li>
                      <li>Lucia da Silva Vilarinho – Serviço Social</li>
                      <li>Mara Jordania</li>
                      <li>Maria Rosângela de Souza – Ciências sociais</li>
                      <li>Osmar de Oliveira Cardoso – Parasitologia</li>
                      <li>Otacílio Batista Netto – Odontologia</li>
                      <li>Sofia Laurentino Barbosa Pereira – Serviço Social</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-3 uppercase tracking-wider bg-secondary/5 inline-block px-2 py-1 rounded">Preceptoras (SESAPI)</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>Andréa Nunes Mendes de Carvalho</li>
                      <li>Ariana Gualter Azevedo de Vilhena Teive</li>
                      <li>Gisela Brito</li>
                      <li>Ialane Dantas</li>
                      <li>Karinna Alves Amorim de Sousa</li>
                      <li>Leidimar Barbosa de Alencar</li>
                      <li>Norma Sueli Marques da Costa Alberto</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary mb-3 uppercase tracking-wider bg-secondary/5 inline-block px-2 py-1 rounded">Discentes (PET Saúde)</h4>
                    <ul className="space-y-1 text-gray-600">
                      <li>Andréia de Sousa Braga</li>
                      <li>Carlos Eduardo Laurindo Bezerra</li>
                      <li>Clara Maria</li>
                      <li>Francisca Mikaelly da Costa Cunha</li>
                      <li>Gabriel R</li>
                      <li>Graziela Eulália de Brito</li>
                      <li>Ítalo</li>
                      <li>Lívia Lorenna</li>
                      <li>Maria Eduarda Carreiro Torres</li>
                      <li>Rochely da Silva Barros – Ciências Sociais</li>
                      <li>Rondinele da Silva de Araújo Cardoso – Serviço Social</li>
                      <li>Valéria Feitosa Ferreira</li>
                      <li>Vinicius</li>
                      <li>Vitória Régia Vasconcelos Marques dos Santos</li>
                    </ul>
                  </div>
               </div>
            </div>

          </div>
        </SectionWrapper>

        {/* 2. Justificativa */}
        <SectionWrapper 
          id="sobre" 
          tip="A equidade é vital para reduzir desigualdades. Aqui explicamos por que esse curso é tão necessário."
          onVisible={setCurrentTip}
          className="bg-gray-50 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-10 border-b-4 border-secondary inline-block pb-2">
              2. Justificativa
            </h2>
            <div className="prose prose-lg max-w-none text-gray-700 text-justify">
              <p>
                O SUS se organiza pelos princípios de universalidade, integralidade e equidade, sendo a equidade essencial para reduzir desigualdades históricas e sociais que impactam no acesso à saúde e ao cuidado humanizado e inclusivo.
              </p>
              <p>
                Esta proposta de educação permanente - Equidade em Saúde responde à necessidade de trabalhadoras e trabalhadores do SUS estarem preparadas/os para a atuação nos serviços de saúde com competência ética, técnica e relacional e também para a construção do serviço público comprometido com uma gestão pública mais justa e eficiente.
              </p>
              <p>
                Trata de uma estratégia de qualificação profissional elaborada pelo PET Saúde: Equidade UFPI-SESAPI e seus Grupos Tutoriais de Aprendizagem (GAT), a ser executada no âmbito da parceria Universidade Federal do Piauí (UFPI) e a Secretaria de Estado da Saúde (SESAPI), por meio da Escola de Saúde Pública do Estado (ESP-PI) e o Núcleo de estudos em Saúde Pública (NESP-UFPI), para as trabalhadoras e os trabalhadores da SESAPI (Sede, Diretoria de Unidade de Vigilância Sanitária (DIVISA), Centro de Referência de Saúde do Trabalhador (CEREST) e Centro de Atenção Psico-Social Infantil (CAPSi), cenários de prática do PET Saúde - Equidade UFPI-SESAPI.
              </p>
            </div>
          </div>
        </SectionWrapper>

        {/* 3. Objetivos */}
        <SectionWrapper 
          id="objetivos" 
          tip="Nosso foco: qualificar para incluir, combatendo assédio e valorizando a diversidade."
          onVisible={setCurrentTip}
          className="bg-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-10 border-b-4 border-secondary inline-block pb-2">
              3. Objetivos
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1 bg-secondary text-white p-8 rounded-2xl shadow-lg transform md:-translate-y-4">
                <Target size={48} className="mb-6 text-accent" />
                <h3 className="text-2xl font-bold mb-4">3.1 Geral</h3>
                <p className="leading-relaxed">
                  Fomentar a qualificação de trabalhadoras e trabalhadores da SESAPI sobre equidade em saúde para lidarem com diversidades culturais, de gênero, étnico-raciais e territoriais, e favorecer um atendimento mais inclusivo e humanizado no SUS.
                </p>
              </div>
              <div className="md:col-span-2 bg-gray-50 p-8 rounded-2xl shadow-sm border border-gray-100">
                <h3 className="text-2xl font-bold text-primary mb-6">3.2 Específicos</h3>
                <ul className="grid gap-4">
                  {[
                    "Compreender os determinantes sociais que impactam a saúde de grupos em situação de vulnerabilidade;",
                    "Reconhecer os direitos de povos indígenas, quilombolas, populações do campo, das águas e das florestas, Pessoas LGBTQIAPN+ e pessoas com deficiência.",
                    "Promover práticas inclusivas e seguras para populações vulnerabilizadas;",
                    "Discutir estratégias de enfrentamento ao assédio, às violências e às iniquidades no ambiente de trabalho;",
                    "Valorizar a saúde mental das trabalhadoras e dos trabalhadores da saúde como dimensão essencial para a qualidade do cuidado."
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span className="flex-shrink-0 bg-primary/10 text-primary font-bold w-6 h-6 rounded-full flex items-center justify-center text-xs">{idx + 1}</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 4. Rosa Avatar */}
        <SectionWrapper 
          id="rosa" 
          tip="Prazer, sou a Rosa! Vou te ajudar a refletir sobre os estudos durante o curso."
          onVisible={setCurrentTip}
          className="bg-primary overflow-hidden scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 border-b-4 border-accent inline-block pb-2">
              4. "Rosa" Avatar
            </h2>
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col md:flex-row items-center gap-10">
              <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative">
                <div className="absolute inset-0 bg-accent rounded-full opacity-20 animate-pulse"></div>
                <img 
                  src="./rosa.png" 
                  alt="Rosa dos Santos Nascimento"
                  className="w-full h-full object-cover rounded-full border-8 border-white shadow-lg relative z-10"
                />
              </div>
              <div className="text-center md:text-left flex-grow">
                <div className="inline-block bg-secondary text-white px-4 py-1 rounded-full text-sm font-bold mb-4">Agente da Equidade</div>
                <h3 className="text-3xl md:text-4xl font-bold text-primary mb-2">Rosa dos Santos Nascimento</h3>
                <p className="text-gray-500 text-lg mb-6">38 anos • Técnica da Secretaria de Saúde</p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-gray-500 uppercase">Orientação</span>
                    <span className="font-semibold text-primary">Bissexual</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-gray-500 uppercase">Identidade</span>
                    <span className="font-semibold text-primary">Mulher Cis</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-gray-500 uppercase">Raça/Cor</span>
                    <span className="font-semibold text-primary">Negra</span>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg text-center">
                    <span className="block text-xs text-gray-500 uppercase">Formação</span>
                    <span className="font-semibold text-primary leading-tight text-xs">Ensino médio + Téc. Saúde</span>
                  </div>
                </div>
                
                <p className="text-gray-700 italic border-l-4 border-accent pl-4">
                  "Rosa é o nosso avatar e vai acompanhar você durante os módulos, propondo reflexões sobre os estudos para facilitar a compreensão dos conteúdos."
                </p>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 5. Estrutura */}
        <SectionWrapper 
          id="estrutura" 
          tip="São 5 módulos de 10h cada. Confira o conteúdo e o cronograma!"
          onVisible={setCurrentTip}
          className="bg-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4 border-b-4 border-secondary inline-block pb-2">
              5. Estrutura e Conteúdo Programático
            </h2>
            <p className="text-lg text-gray-600 mb-12">
              O curso está dividido em cinco módulos temáticos, totalizando 60h (10h cada módulo), cada um sob responsabilidade operacional de um Grupo de Aprendizagem Tutorial (GAT) do PET Saúde-Equidade UFPI-SESAPI.
            </p>

            {/* 5.1 Módulos */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {[
                {
                  title: "Módulo 1 – Equidade em Saúde (10h)",
                  gat: "GAT-01 (Andreia Checar)",
                  content: ["Determinantes sociais da saúde, iniquidades e interceccionalidades", "Equidade como princípio do SUS e populações vulnerabilizadas", "Políticas e estratégias de promoção da equidade em saúde"]
                },
                {
                  title: "Módulo 2 – Populações vulnerabilizadas (10h)",
                  gat: "Responsável: GAT 5",
                  content: ["População negra e comunidades quilombolas: racismo estrutural", "Povos indígenas: Sub-sistema de atenção", "Pessoas LGBTQIAPN+: Impactos da fobia", "Pessoas com deficiência: Saúde e inclusão", "Povos do Campo, da floresta e das águas"]
                },
                {
                  title: "Módulo 3 – Racismo e outros marcadores (10h)",
                  gat: "Responsável: GAT 3",
                  content: ["Manifestações dos racismos no ambiente de trabalho", "Preconceitos e discriminações no ambiente de trabalho", "Estratégias de prevenção e enfrentamento"]
                },
                {
                  title: "Módulo 4 – Assédio e violências (10h)",
                  gat: "Responsável: GAT 4",
                  content: ["Assédio e violências no serviço público", "O trabalho feminino e a divisão sociosexual do trabalho", "Estratégias de prevenção e enfrentamento"]
                },
                {
                  title: "Módulo 5 – Saúde mental (10h)",
                  gat: "Responsável: GAT 2",
                  content: ["Sofrimento psíquico relacionado ao trabalho", "Política Nacional de Saúde do Trabalhador", "Principais acometimentos psíquicos e desafios"]
                }
              ].map((mod, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-6 hover:shadow-xl transition-shadow border-t-4 border-primary">
                  <span className="text-secondary font-bold text-xs uppercase mb-2 block">{mod.gat}</span>
                  <h3 className="text-lg font-bold text-primary mb-4">{mod.title}</h3>
                  <ul className="space-y-2">
                    {mod.content.map((c, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full mt-1.5 flex-shrink-0"></div>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            {/* 5.2 Cronograma */}
            <div id="cronograma" className="bg-secondary/5 rounded-2xl p-8 border border-secondary/20 scroll-mt-24">
              <h3 className="text-2xl font-bold text-secondary mb-6 flex items-center gap-2">
                <Calendar /> 5.2 Cronograma
              </h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 bg-white rounded-lg shadow-sm">
                   <thead className="bg-gray-100">
                     <tr>
                       <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Módulo</th>
                       <th className="px-6 py-3 text-left text-xs font-bold text-gray-500 uppercase">Período de Realização</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-gray-200">
                     <tr><td className="px-6 py-4 font-medium">Módulo 1</td><td className="px-6 py-4">Novembro 2025 / Dezembro 2025</td></tr>
                     <tr><td className="px-6 py-4 font-medium">Módulo 2</td><td className="px-6 py-4">Dezembro 2025 / Janeiro 2026</td></tr>
                     <tr><td className="px-6 py-4 font-medium">Módulo 3</td><td className="px-6 py-4">Fevereiro 2026</td></tr>
                     <tr><td className="px-6 py-4 font-medium">Módulo 4</td><td className="px-6 py-4">Março 2026</td></tr>
                     <tr><td className="px-6 py-4 font-medium">Módulo 5</td><td className="px-6 py-4">Abril 2026</td></tr>
                   </tbody>
                </table>
              </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 6. Principios */}
        <SectionWrapper 
          id="principios" 
          tip="Valorizamos sua experiência! O curso parte da realidade do seu trabalho no SUS."
          onVisible={setCurrentTip}
          className="bg-primary text-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-10 border-b-4 border-accent inline-block pb-2">
              6. Princípios Norteadores
            </h2>
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { t: "Protagonismo dos participantes", d: "Valorização da experiência prévia dos trabalhadores da saúde." },
                { t: "Problematização da realidade", d: "Uso de situações concretas do SUS no Piauí como ponto de partida." },
                { t: "Aprendizagem significativa", d: "Conteúdos articulados às práticas de cuidado e gestão." },
                { t: "Reflexão-ação", d: "Foco na transformação das práticas de trabalho por meio da educação permanente." }
              ].map((p, i) => (
                <div key={i} className="bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                  <h3 className="font-bold text-accent text-xl mb-2">{p.t}</h3>
                  <p className="text-purple-100">{p.d}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionWrapper>

        {/* 7. Metodologia / Atividades */}
        <SectionWrapper 
          id="metodologia" 
          tip="Explore o tutorial de navegação no AVA e participe das rodas de conversa presenciais!"
          onVisible={setCurrentTip}
          className="bg-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-10 border-b-4 border-secondary inline-block pb-2">
              7. Atividades e Estratégias
            </h2>
            
            <p className="text-lg text-gray-700 mb-8">
              Esta proposta está estruturada para favorecer o pensamento investigativo e crítico-reflexivo. As estratégias metodológicas articulam momentos online e presenciais.
            </p>

            <div className="grid md:grid-cols-2 gap-10">
               <div>
                  <h3 className="text-2xl font-bold text-secondary mb-4">Instrumentos Pedagógicos (AVA)</h3>
                  <p className="text-sm text-gray-600 mb-4">Cada módulo traz:</p>
                  <ul className="space-y-4">
                     <li className="bg-gray-50 p-4 rounded-lg border-l-4 border-primary">
                        <strong>Resumo:</strong> Visão geral do tema abordado.
                     </li>
                     <li className="bg-gray-50 p-4 rounded-lg border-l-4 border-primary">
                        <strong>Questões Norteadoras:</strong> 3 questões para reflexão pré e pós estudo (sem envio obrigatório, para medir compreensão).
                     </li>
                     <li className="bg-gray-50 p-4 rounded-lg border-l-4 border-primary">
                        <strong>Ferramenta Interativa:</strong> Acesso a textos, vídeos, podcasts e documentos.
                     </li>
                  </ul>
                  
                  <div className="mt-8 bg-yellow-50 p-6 rounded-xl border border-yellow-200">
                     <h4 className="font-bold text-yellow-800 mb-2 flex items-center gap-2"><List size={18}/> Tutorial de Navegação (Resumo):</h4>
                     <ol className="list-decimal pl-5 text-sm text-yellow-900 space-y-1">
                        <li>Leia o <strong>Resumo do Módulo</strong> e as instruções iniciais.</li>
                        <li>Reflita sobre as <strong>Questões Norteadoras</strong>.</li>
                        <li>Explore as <strong>Janelas Temáticas</strong> (Equidade, Legislação, etc).</li>
                        <li>Realize a <strong>Avaliação Obrigatória</strong> para liberar o próximo módulo.</li>
                     </ol>
                  </div>
               </div>

               <div>
                  <h3 className="text-2xl font-bold text-secondary mb-4">Atividade Presencial</h3>
                  <p className="text-gray-700 mb-4 text-sm">
                    Rodas de conversa na SESAPI com especialistas e movimentos sociais (co-produtores da qualificação).
                  </p>
                  <div className="space-y-3 mb-6">
                     <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
                        <div className="bg-primary text-white p-2 rounded font-bold text-center min-w-[60px]">Roda 1</div>
                        <div>Novembro / 2025</div>
                     </div>
                     <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
                        <div className="bg-primary text-white p-2 rounded font-bold text-center min-w-[60px]">Roda 2</div>
                        <div>Fevereiro / 2026</div>
                     </div>
                     <div className="flex items-center gap-4 bg-gray-50 p-3 rounded-lg">
                        <div className="bg-primary text-white p-2 rounded font-bold text-center min-w-[60px]">Roda 3</div>
                        <div>Abril / 2026</div>
                     </div>
                  </div>
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-100 text-sm">
                    <strong>Objetivos:</strong> Cooperação com movimentos sociais (negro, indígena, LGBTQIA+, etc), considerá-los coprodutores e promover diálogo direto.
                  </div>
               </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 8. Avaliação */}
        <SectionWrapper 
          id="avaliacao" 
          tip="A avaliação é prática: analisar um caso e propor uma diretriz para o seu trabalho."
          onVisible={setCurrentTip}
          className="bg-gray-50 scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-10 border-b-4 border-secondary inline-block pb-2">
              8. Avaliação
            </h2>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
               <p className="text-lg text-gray-700 mb-6">
                 A avaliação consiste em um estudo de caso sobre situações vivenciadas no ambiente de trabalho (ex: assédio, acolhimento, etc). Deve ser realizada individualmente ao final de cada módulo.
               </p>
               <div className="grid md:grid-cols-2 gap-6">
                 <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                    <h3 className="font-bold text-primary mb-2">QUESTÃO 1: Estudo de Caso</h3>
                    <p className="text-sm text-gray-600">Análise de uma situação de trabalho fundamentada em vivências e nos materiais estudados.</p>
                 </div>
                 <div className="bg-primary/5 p-6 rounded-xl border border-primary/10">
                    <h3 className="font-bold text-primary mb-2">QUESTÃO 2: Proposição</h3>
                    <p className="text-sm text-gray-600">Proposição de uma diretriz a ser implementada no seu ambiente de trabalho para torná-lo mais plural, acolhedor, inclusivo e humanizado.</p>
                 </div>
               </div>
            </div>
          </div>
        </SectionWrapper>

        {/* 9, 10, 11 Info Grid */}
        <SectionWrapper 
          id="info-extra" 
          tip="Certificado de 60h garantido pela ESP-PI e UFPI para quem concluir tudo!"
          onVisible={setCurrentTip}
          className="bg-white scroll-mt-24"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
             {/* 9. Tecnologias */}
             <div className="bg-gray-50 p-6 rounded-xl">
               <h2 className="text-xl font-bold text-primary mb-4">9. Tecnologias</h2>
               <ul className="space-y-2 text-sm text-gray-700">
                 <li className="flex items-center gap-2"><Monitor size={16}/> Plataforma ESP-PI/SESAPI (assíncrono).</li>
                 <li className="flex items-center gap-2"><Book size={16}/> Materiais multimídia (vídeos, podcasts).</li>
                 <li className="flex items-center gap-2"><Users size={16}/> Rodas de Conversa.</li>
               </ul>
             </div>

             {/* 10. Monitoramento */}
             <div className="bg-gray-50 p-6 rounded-xl">
               <h2 className="text-xl font-bold text-primary mb-4">10. Monitoramento</h2>
               <p className="text-sm text-gray-700">
                 Curso acompanhado pela coordenação. Cada módulo conduzido por um GAT responsável pelo engajamento e relatórios.
               </p>
             </div>

             {/* 11. Certificação */}
             <div className="bg-secondary text-white p-6 rounded-xl shadow-lg">
               <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><Award /> 11. Certificação</h2>
               <p className="text-sm mb-4">
                 Certificado de conclusão de curso (60h) emitido pela ESP-PI e UFPI em formato digital.
               </p>
               <ul className="text-xs space-y-1 opacity-90">
                 <li>• Concluir os 5 módulos.</li>
                 <li>• Enviar avaliações respondidas.</li>
                 <li>• Participar de no mínimo 1 encontro presencial.</li>
               </ul>
             </div>
          </div>
        </SectionWrapper>

        {/* 12. Referencias */}
        <SectionWrapper 
          id="referencias" 
          tip="Base sólida: conheça as políticas e autores que fundamentam nosso curso."
          onVisible={setCurrentTip}
          className="bg-white pb-20 scroll-mt-24"
        >
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-primary mb-8 border-b pb-2">
              12. Referências
            </h2>
            <div className="text-sm text-gray-600 grid md:grid-cols-3 gap-8">
               <div>
                  <h3 className="font-bold text-gray-800 mb-2">Documentos Oficiais (MS/SUS)</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Política Nacional de Humanização (PNH).</li>
                    <li>Política Nacional de Educação Permanente (PNEPS).</li>
                    <li>Política Nacional de Saúde Integral da População Negra.</li>
                    <li>Política Nacional de Saúde Integral LGBT.</li>
                    <li>Política Nacional de Atenção à Saúde dos Povos Indígenas.</li>
                    <li>Política Nacional de Saúde do Campo, da Floresta e das Águas.</li>
                    <li>Cartilha de Prevenção e Enfrentamento do Assédio.</li>
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 mb-2">Acadêmicas e Bibliográficas</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>AYRES, J. R. C. M. Cuidado: trabalho e interação.</li>
                    <li>BRASIL. CNS Resolução nº 466/2012.</li>
                    <li>GIOVANELLA, L. et al. Políticas e Sistema de Saúde.</li>
                    <li>LUZ, M. T. Natural, racional, social.</li>
                    <li>PAIM, J. O que é o SUS.</li>
                    <li>SANTOS, B. de S. A gramática do tempo.</li>
                  </ul>
               </div>
               <div>
                  <h3 className="font-bold text-gray-800 mb-2">Multimédia e Educativos</h3>
                  <ul className="list-disc pl-5 space-y-1">
                    <li>Fiocruz VideoSaúde Distribuidora.</li>
                    <li>Canal UNA-SUS no YouTube.</li>
                    <li>Plataforma AVASUS (UFRN/MS).</li>
                    <li>Podcast “Saúde com Ciência” – ENSP/Fiocruz.</li>
                    <li>Repositório EDUCARE.</li>
                  </ul>
               </div>
            </div>
           </div>
        </SectionWrapper>

      </main>

      {/* Footer */}
      <footer className="bg-primary text-white border-t border-purple-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4">PET-Saúde Equidade</h3>
              <p className="text-sm text-purple-200 leading-relaxed">
                Um projeto de Educação Interprofissional em Equidade e Saúde para o fortalecimento do SUS no Piauí. Parceria UFPI, NESP, ESP-PI, SESAPI, governo do Piauí e SUS.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4">Navegação</h3>
               <ul className="space-y-2 text-sm text-purple-200">
                 <li><a href="#identificacao" className="hover:text-accent">Identificação</a></li>
                 <li><a href="#objetivos" className="hover:text-accent">Objetivos</a></li>
                 <li><a href="#estrutura" className="hover:text-accent">Módulos</a></li>
                 <li><a href="#metodologia" className="hover:text-accent">Metodologia</a></li>
               </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-secondary mb-4">Apoio</h3>
               <div className="flex flex-wrap gap-4 text-xs font-bold text-purple-300">
                  <span className="bg-purple-800 px-2 py-1 rounded">UFPI</span>
                  <span className="bg-purple-800 px-2 py-1 rounded">NESP</span>
                  <span className="bg-purple-800 px-2 py-1 rounded">ESP-PI</span>
                  <span className="bg-purple-800 px-2 py-1 rounded">SESAPI</span>
                  <span className="bg-purple-800 px-2 py-1 rounded">SUS</span>
               </div>
            </div>
          </div>
          <div className="border-t border-purple-800 pt-8 text-center text-sm text-purple-300">
            &copy; {new Date().getFullYear()} PET-Saúde Equidade. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;