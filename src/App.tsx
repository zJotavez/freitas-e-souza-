/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SmoothScroll } from "./components/SmoothScroll";
import { ScrollToTop } from "./components/ScrollToTop";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { FloatingAI } from "./components/FloatingAI";
import { Home } from "./pages/Home";
import { Contato } from "./pages/Contato";
import { Sobre } from "./pages/Sobre";
import { Advogados } from "./pages/Advogados";
import { AreasAtuacao } from "./pages/AreasAtuacao";
import { Blog } from "./pages/Blog";

// Gerenciador de SEO Dinâmico e Reativo
function SEOManager() {
  const location = useLocation();

  useEffect(() => {
    let title = "Freitas e Souza | Direito Imobiliário, Sucessório e Empresarial";
    let description = "Freitas e Souza Advogados é um escritório boutique sob a liderança das advogadas Gisely Sousa e Tereza Freitas. Especialistas em Direito Imobiliário, Sucessório e Empresarial.";

    switch (location.pathname) {
      case "/":
        title = "Freitas e Souza | Direito Imobiliário, Sucessório e Empresarial";
        description = "Freitas e Souza Advogados é um escritório boutique sob a liderança das advogadas Gisely Sousa e Tereza Freitas. Especialistas em Direito Imobiliário, Sucessório e Empresarial em João Pessoa/PB.";
        break;
      case "/sobre":
        title = "Sobre Nós | Freitas e Souza Advogados";
        description = "Conheça a história de Gisely Sousa e Tereza Freitas, nosso método estratégico de trabalho e nosso compromisso com a proteção patrimonial dos nossos clientes.";
        break;
      case "/advogados":
        title = "Nossa Banca de Advogados | Freitas e Souza";
        description = "Conheça nossa equipe: Dra. Gisely Sousa e Dra. Tereza Freitas. Advogadas de elite prontas para proteger seus interesses com segurança e excelência.";
        break;
      case "/atuacao":
        title = "Áreas de Atuação | Freitas e Souza Advogados";
        description = "Oferecemos assessoria jurídica de alto padrão em Direito Imobiliário, Regularização de Imóveis, Planejamento Sucessório, Inventários e Direito Empresarial.";
        break;
      case "/blog":
        title = "Blog Jurídico & Notícias | Freitas e Souza";
        description = "Acompanhe artigos informativos, análises de mercado e novidades jurisprudenciais sobre negócios imobiliários, sucessões e estruturação de contratos.";
        break;
      case "/contato":
        title = "Fale Conosco | Freitas e Souza Advogados";
        description = "Entre em contato conosco na Avenida Pombal, Manaíra, João Pessoa/PB. Agende uma consulta jurídica especializada.";
        break;
      default:
        break;
    }

    document.title = title;
    
    // Atualizar meta description dinamicamente
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", description);
    }
    
    // Atualizar Open Graph para compartilhamentos em tempo real
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", description);
  }, [location]);

  return null;
}

export default function App() {
  return (
    <Router>
      <SEOManager />
      <ScrollToTop />
      <SmoothScroll>
        <div className="flex flex-col min-h-screen bg-brand-900 text-slate-200">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="/advogados" element={<Advogados />} />
              <Route path="/atuacao" element={<AreasAtuacao />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/contato" element={<Contato />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
          <FloatingAI />
        </div>
      </SmoothScroll>
    </Router>
  );
}

