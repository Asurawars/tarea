// Data for Legends
const legends = [
  {
    name: "Babe Ruth",
    title: "El Gran Bambino",
    description: "Revolucionó el juego con su poder al bate, convirtiéndose en el icono más grande de la historia.",
    img: "imagenes/babe-ruth.jpg"
  },
  {
    name: "Jackie Robinson",
    title: "Rompiendo Barreras",
    description: "Desafió la segregación racial y cambió el béisbol para siempre con su coraje y talento excepcional.",
    img: "imagenes/jackie-robinson.webp"
  },
  {
    name: "Roberto Clemente",
    title: "El Cometa de Carolina",
    description: "Un humanitario y jugador legendario que demostró la grandeza del béisbol latinoamericano.",
    img: "imagenes/roberto-clemente.webp"
  },
  {
    name: "Lou Gehrig",
    title: "El Caballo de Hierro",
    description: "Famoso por su durabilidad y destreza ofensiva, Gehrig dejó una marca indeleble con sus 2,130 juegos consecutivos.",
    img: "imagenes/lou-gehrig.jpg"
  },
  {
    name: "Willie Mays",
    title: "The Say Hey Kid",
    description: "Probablemente el jugador más completo de la historia, capaz de dominar el juego con su guante, brazo, piernas y bateo.",
    img: "imagenes/willie-mays.jpg"
  },
  {
    name: "Hank Aaron",
    title: "Hammerin' Hank",
    description: "Superó el récord de jonrones de Babe Ruth y se convirtió en un símbolo de excelencia y perseverancia.",
    img: "imagenes/hank-aaron.webp"
  }
];

// Populate Legends Grid
const legendsGrid = document.getElementById('legends-grid');
if (legendsGrid) {
  legends.forEach(legend => {
    const card = document.createElement('div');
    card.className = 'card reveal';
    card.innerHTML = `
      <img src="${legend.img}" alt="${legend.name}" style="width: 100%; height: 250px; object-fit: cover; border-radius: 12px; margin-bottom: 1.5rem; display: block; object-position: top;">
      <h3 style="color: var(--secondary); margin-bottom: 0.5rem;">${legend.name}</h3>
      <h4 style="font-size: 0.9rem; text-transform: uppercase; margin-bottom: 1rem; color: var(--text-muted);">${legend.title}</h4>
      <p>${legend.description}</p>
    `;
    legendsGrid.appendChild(card);
  });
}

// Scroll Reveal Observer
const observerOptions = {
  threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
  observer.observe(el);
});

// Smooth Scroll for Navigation
document.querySelectorAll('nav a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Newsletter Form Submission
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = newsletterForm.querySelector('input').value;
    alert(`¡Gracias por unirte, fan del béisbol! Pronto recibirás noticias en: ${email}`);
    newsletterForm.reset();
  });
}

// Chatbot Logic
const chatTrigger = document.getElementById('chat-trigger');
const chatWindow = document.getElementById('chat-window');
const closeChat = document.getElementById('close-chat');
const chatInputForm = document.getElementById('chat-input-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

if (chatTrigger && chatWindow) {
  chatTrigger.addEventListener('click', () => {
    chatWindow.classList.toggle('hidden');
    if (!chatWindow.classList.contains('hidden')) {
      chatInput.focus();
    }
  });

  closeChat.addEventListener('click', () => {
    chatWindow.classList.add('hidden');
  });

  chatInputForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userMessage = chatInput.value.trim();
    if (userMessage) {
      addMessage(userMessage, 'user');
      chatInput.value = '';

      // Simple Bot Response Logic
      setTimeout(() => {
        const botResponse = getBotResponse(userMessage);
        addMessage(botResponse, 'bot');
      }, 600);
    }
  });
}

function addMessage(text, sender) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

const FALLBACK_KNOWLEDGE = `Orígenes y historia 
Desde los campos de Cooperstown hasta la profesionalización global, el béisbol ha evolucionado como el pasatiempo nacional, evolucionó en el siglo XIX a partir de juegos ingleses como el rounders, formalizándose sus reglas modernas en 1845 por Alexander Cartwright. Desde su origen profesional con los Cincinnati Red Stockings en 1869, se expandió internacionalmente a finales de siglo, convirtiéndose en una pasión cultural en Latinoamérica, especialmente en Venezuela, Cuba y México, y estableciéndose como un deporte global.

Impacto Global
El béisbol hoy une continentes, desde la pasión en el Caribe hasta la precisión técnica en Japón y Corea.

La Era de Oro
La época de los grandes jonroneros y la consolidación de las ligas mayores como el estándar del deporte mundial.

El Lanzamiento
La batalla estratégica entre el lanzador y el bateador es el corazón de cada jugada.

El Cuadrangular
El momento máximo de gloria donde la fuerza y la técnica se encuentran para cruzar la barda.

leyendas:Babe Ruth El Gran Bambino, Jackie Robinson Rompiendo Barreras, Roberto Clemente El Cometa de Carolina, Lou Gehrig El Caballo de Hierro, Willie Mays The Say Hey Kid, Hank Aaron Hammerin' Hank, Ty Cobb La Leyenda de Georgia, Ted Williams El Último .400, Cy Young El Ciclón de Victorias

Babe Ruth
El Gran Bambino
Revolucionó el juego con su poder al bate, convirtiéndose en el icono más grande de la historia.

Jackie Robinson
Rompiendo Barreras
Desafió la segregación racial y cambió el béisbol para siempre con su coraje y talento excepcional.

Roberto Clemente
El Cometa de Carolina
Un humanitario y jugador legendario que demostró la grandeza del béisbol latinoamericano.

Lou Gehrig
El Caballo de Hierro
Famoso por su durabilidad y destreza ofensiva, Gehrig dejó una marca indeleble con sus 2,130 juegos consecutivos.

Willie Mays
The Say Hey Kid
Probablemente el jugador más completo de la historia, capaz de dominar el juego con su guante, brazo, piernas y bateo.

Hank Aaron
Hammerin' Hank
Superó el récord de jonrones de Babe Ruth y se convirtió en un símbolo de excelencia y perseverancia.

Que es el beisbol 
es un deporte de conjunto jugado entre dos equipos de nueve jugadores cada uno, cuyo objetivo es anotar más carreras que el rival golpeando una pelota con un bate y recorriendo cuatro bases dispuestas en forma de diamante. Se juega principalmente en nueve entradas (innings), alternando turnos de bateo y defensa, El béisbol ha tenido una fuerte presencia internacional desde el siglo XX y se consolidó como deporte olímpico en diversas ocasiones.

Fundamentos: Un equipo busca batear para avanzar por las bases mientras el otro defiende, intentando eliminar a tres bateadores para cambiar de turno. Las carreras se anotan al completar el circuito de las bases.

Posiciones: Incluyen lanzador (pitcher), receptor (catcher), cuatro defensores en el cuadro (primera, segunda, tercera base y campocorto) y tres jardineros (izquierdo, central, derecho).

Popularidad: Es inmensamente popular en Estados Unidos (MLB), el Caribe (Cuba, República Dominicana, Puerto Rico, Venezuela) y Asia (Japón, Corea, Taiwán).

Estructura del Juego: El terreno se divide en diamante y jardines. Las ligas profesionales, como la MLB, juegan temporadas regulares seguidas de postemporada.

Beneficios: Fomenta la coordinación, velocidad, resistencia y fuerza muscular. 

La Major League Baseball (MLB), la liga profesional más importante de béisbol, cuenta actualmente con 30 equipos (franquicias) en Estados Unidos y Canadá, divididos equitativamente en la Liga Americana y la Liga Nacional. Cada una de estas ligas se subdivide en tres divisiones (Este, Central y Oeste). 

Estructura MLB: 30 equipos en total (15 en la Liga Nacional, 15 en la Liga Americana).

Temporada: Cada equipo juega 162 partidos en la temporada regular.

Postemporada: Actualmente, 12 equipos clasifican a los playoffs.

Clásico Mundial de Béisbol (2026): En el torneo internacional de élite participan 20 países.`;

// Función para dividir texto en bloques de forma robusta
function splitIntoBlocks(text) {
  return text.split(/\r?\n\s*\r?\n/).map(b => b.trim()).filter(b => b.length > 0);
}

let knowledgeBase = splitIntoBlocks(FALLBACK_KNOWLEDGE);

// Load external knowledge if available
fetch('./beisbol.txt')
  .then(response => {
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return response.text();
  })
  .then(text => {
    if (text && text.trim().length > 0) {
      knowledgeBase = splitIntoBlocks(text);
      console.log("Base de conocimientos cargada satisfactoriamente con", knowledgeBase.length, "bloques.");
    }
  })
  .catch(err => {
    console.warn("Usando base de conocimientos de respaldo:", err.message);
  });

function getBotResponse(input) {
  const normalize = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const lowInput = normalize(input);
  const stopWords = ['el', 'la', 'los', 'las', 'un', 'una', 'unos', 'unas', 'de', 'del', 'al', 'y', 'o', 'pero', 'si', 'no', 'que', 'qué', 'quien', 'quién', 'como', 'cómo', 'donde', 'dónde', 'cuando', 'cuándo', 'por', 'para', 'con', 'sobre', 'a', 'e', 'en', 'es', 'era', 'son', 'cuanto', 'cuanta', 'dura'];

  // Extraemos la consulta real (quitando el comando debug)
  const searchQuery = lowInput.replace('debug-full', '').replace('debug', '').trim();
  const userWords = searchQuery.split(/\s+/).filter(w => w.length > 1 && !stopWords.includes(w));

  // Modo debug avanzado
  if (lowInput.includes('debug-full')) {
    let debugInfo = `Diagnóstico V11 - Consulta: "${searchQuery}" - Palabras: [${userWords.join(', ')}]\n`;
    let matches = [];
    knowledgeBase.forEach((block, i) => {
      let score = calculateScore(block, searchQuery, userWords);
      if (score > 0) matches.push({ i, score, text: block.substring(0, 30).replace(/\n/g, ' ') });
    });
    matches.sort((a, b) => b.score - a.score).slice(0, 10).forEach(m => {
      debugInfo += `Bloque ${m.i} (${m.score}pts): ${m.text}...\n`;
    });
    return debugInfo || "No hay coincidencias con puntos positivos para esta consulta.";
  }

  if (lowInput === 'debug') {
    return `Diagnóstico V11: Base con ${knowledgeBase.length} secciones activa.`;
  }

  // 1. Saludos
  if (userWords.length <= 1 && (lowInput.includes('hola') || lowInput.includes('saludo') || lowInput.includes('buenos dias'))) {
    return "¡Hola! Soy tu asistente de Béisbol Pro. ¿Qué te gustaría saber hoy?";
  }

  if (userWords.length === 0) return "¿Podrías darme más detalles sobre lo que buscas?";

  // 2. Búsqueda principal
  let bestMatch = null;
  let maxScore = -999;

  for (const block of knowledgeBase) {
    const score = calculateScore(block, lowInput, userWords);
    if (score > maxScore) {
      maxScore = score;
      bestMatch = block;
    }
  }

  if (maxScore < 2) {
    return "No estoy seguro de tener esa información exacta. Prueba preguntando por reglas, historia o leyendas como Babe Ruth.";
  }

  return bestMatch;
}

function calculateScore(block, lowInput, userWords) {
  const normalize = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
  const cleanBlock = normalize(block);
  let score = 0;

  if (lowInput.length === 0) return 0;

  // 1. Coincidencia de frase exacta (Puntos extra por precisión)
  if (cleanBlock.includes(lowInput)) {
    score += 25;
  }

  // 2. Coincidencia de palabras individuales
  userWords.forEach(w => {
    if (cleanBlock.includes(w)) {
      score += (w.length > 5 ? 5 : 2);
    }
  });

  // 3. BONUS DE TÍTULO (Clave para "Temporada", "Postemporada", "Reglas", etc.)
  const lines = block.split(/\r?\n/);
  const firstLine = lines[0].trim();
  const cleanFirstLine = normalize(firstLine);

  // Extraemos lo que hay antes del primer punto o dos puntos (posible etiqueta)
  const titlePart = cleanFirstLine.split(/[:\.]/)[0].trim();

  userWords.forEach(w => {
    // Si la palabra es exactamente el título o etiqueta (ej: "temporada" == "Temporada:")
    if (titlePart === w) {
      score += 60; // Bonus masivo: ¡Esto es de lo que habla este bloque!
    } else if (titlePart.includes(w)) {
      score += 30; // Bonus fuerte por estar en la cabecera
    }
  });

  // 4. PENALIZACIÓN: Lista de leyendas vs biografías
  if (cleanBlock.startsWith('leyendas:') && userWords.some(w => ['ruth', 'robinson', 'clemente', 'gehrig', 'mays', 'aaron', 'cobb', 'williams', 'young'].includes(w))) {
    score -= 100;
  }

  // 5. Pesos semánticos adicionales
  if (lowInput.includes('historia') && cleanBlock.includes('historia')) score += 15;
  if ((lowInput.includes('regla') || lowInput.includes('fundamento')) && (cleanBlock.includes('fundamentos') || cleanBlock.includes('reglas'))) score += 15;
  if ((lowInput.includes('postemporada') || lowInput.includes('playoff')) && cleanBlock.includes('postemporada')) score += 20;

  return score;
}
