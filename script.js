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

  chatInputForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const userMessage = chatInput.value.trim();
    if (userMessage) {
      addMessage(userMessage, 'user');
      chatInput.value = '';

      // Mostramos indicador de carga
      const loadingId = "loading-" + Date.now();
      addMessage("Pensando...", 'bot', loadingId);

      try {
        // IMPORTANTE: Cuando despliegues en Hugging Face, cambia esta URL por la de tu Space.
        // Ejemplo: const backendUrl = 'https://TU_USUARIO-TU_SPACE.hf.space/chat';
        const backendUrl = 'https://deshot-chat-bot.hf.space/chat';
        
        const response = await fetch(backendUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ message: userMessage })
        });
        
        const data = await response.json();
        
        // Removemos el mensaje de 'Pensando...'
        const loadingMsg = document.getElementById(loadingId);
        if(loadingMsg) loadingMsg.remove();

        if (data.response) {
            addMessage(data.response, 'bot');
        } else {
            addMessage("Lo siento, ocurrió un error obteniendo la respuesta.", 'bot');
        }
      } catch (error) {
        console.error("Error al consultar el backend RAG:", error);
        const loadingMsg = document.getElementById(loadingId);
        if(loadingMsg) loadingMsg.remove();
        addMessage("Lo siento, no pude conectarme al servidor de IA. Verifica si está activo.", 'bot');
      }
    }
  });
}

function addMessage(text, sender, id = null) {
  const msgDiv = document.createElement('div');
  msgDiv.className = `message ${sender}`;
  if (id) msgDiv.id = id;
  msgDiv.textContent = text;
  chatMessages.appendChild(msgDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}
