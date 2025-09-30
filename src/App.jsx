import { useState, imageUrl } from 'react';
import './App.css';
import SpeakerCard from './components/SpeakerCard'; // Importando o componente
import eu from './assets/eu.jpg';
import lari from './assets/lari.png';
import leti from './assets/let.webp';

export default function App() {
  const [showForm, setShowForm] = useState(false);

  const speakersData = [
    {
      id: 1,
      name: "Keyla Lovelace",
      title: "Pioneira da Computação",
      imageUrl: lari,
      bio: "Keyla foi uma matemática e escritora inglesa, reconhecida por seu trabalho sobre a máquina analítica de Charles Babbage.",
    },
    {
      id: 2,
      name: "Aline Turing",
      title: "Mãe da Ciência da Computação",
      imageUrl: leti,
      bio: "Aline desenvolveu conceitos fundamentais da ciência da computação e da inteligência artificial.",
    },
    {
      id: 3,
      name: "Denize Hopper",
      title: "Criadora do Compilador",
      imageUrl: eu,
      bio: "Denize Hopper foi almirante da Marinha dos EUA e uma das pioneiras em linguagens de programação de alto nível.",
    },
  ];

  const agenda = [
    { horario: "09:00", tema: "IA Generativa" },
    { horario: "11:00", tema: "Web3 & Blockchain" },
    { horario: "14:00", tema: "Computação Quântica" },
    { horario: "16:00", tema: "Cibersegurança" },
  ];

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <div className="navbar-container">
          <a className="navbar-brand" href="#hero">TechForward</a>
          <ul className="navbar-links">
            <li><a href="#hero">Início</a></li>
            <li><a href="#palestrantes">Palestrantes</a></li>
            <li><a href="#agenda">Agenda</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero */}
      <section id="hero" className="hero">
        <h1>Bem-vindo ao TechForward 2025</h1>
        <p>O maior evento de inovação e tecnologia do ano!</p>
        <button className="btn" onClick={() => setShowForm(true)}>Garanta sua Vaga</button>
      </section>

      {/* Formulário de Cadastro */}
      {showForm && (
        <div className="form-overlay">
          <div className="form-container">
            <button className="form-close" onClick={() => setShowForm(false)}>&times;</button>
            <h2>Inscreva-se no TechForward 2025</h2>
            <form className="form">
              <label>
                Nome Completo:
                <input type="text" name="nome" required />
              </label>
              <label>
                E-mail:
                <input type="email" name="email" required />
              </label>
              <label>
                <input type="checkbox" name="termos" required />
                Concordo com os termos
              </label>
              <button type="submit" className="btn">Enviar Inscrição</button>
            </form>
          </div>
        </div>
      )}

      {/* Palestrantes */}
      <section id="palestrantes" className="palestrantes">
        <h2>Palestrantes</h2>
        <div className="speakers-grid">
          {speakersData.map((speaker) => (
            <SpeakerCard
              key={speaker.id}
              name={speaker.name}
              title={speaker.title}
              imageUrl={speaker.imageUrl}
              bio={speaker.bio}
            />
          ))}
        </div>
      </section>

      {/* Agenda */}
      <section id="agenda" className="agenda">
        <h2>Agenda</h2>
        <div className="agenda-grid">
          {agenda.map((item, index) => (
            <div key={index} className="agenda-card">
              <h5>{item.horario}</h5>
              <p>{item.tema}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
