(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ======================= Preloader ======================= */
  const preloader = document.getElementById("preloader");
  const hidePreloader = () => preloader && preloader.classList.add("is-hidden");
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 3500);

  /* ======================= Custom Cursor ======================= */
  const dot = document.getElementById("cursor-dot");
  const ring = document.getElementById("cursor-ring");
  if (dot && ring && window.matchMedia("(pointer: fine)").matches) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    });
    const loopCursor = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      requestAnimationFrame(loopCursor);
    };
    loopCursor();
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest("a, button, .service-card, .glass-card")) {
        ring.classList.add("is-hover");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest("a, button, .service-card, .glass-card")) {
        ring.classList.remove("is-hover");
      }
    });
  }

  /* ======================= Navbar ======================= */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");
  const navOverlay = document.getElementById("nav-overlay");
  let lastScrollY = window.scrollY;

  const setMenu = (open) => {
    navLinks.classList.toggle("is-open", open);
    navOverlay.hidden = !open;
    navToggle.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("lock-scroll", open);
  };

  navToggle.addEventListener("click", () => setMenu(!navLinks.classList.contains("is-open")));
  navOverlay.addEventListener("click", () => setMenu(false));
  navLinks.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    nav.classList.toggle("is-solid", y > 40);
    nav.classList.toggle("is-hidden", y > lastScrollY && y > 300 && !navLinks.classList.contains("is-open"));
    lastScrollY = y;
  }, { passive: true });

  /* ---------- Active section highlight ---------- */
  const navLinkEls = [...document.querySelectorAll(".nav-link[data-section]")];
  const sectionIds = navLinkEls.map((l) => l.dataset.section);
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinkEls.forEach((l) => l.classList.toggle("is-active", l.dataset.section === entry.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });

  /* ======================= Hero Particles Canvas ======================= */
  const canvas = document.getElementById("hero-canvas");
  const hero = document.getElementById("hero");
  if (canvas && hero && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let particles = [];
    let w = 0, h = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener("resize", resize);

    const count = () => Math.min(90, Math.floor((w * h) / 16000));
    const init = () => {
      const n = count();
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.8,
      }));
    };
    init();

    hero.addEventListener("mousemove", (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("mouseleave", () => {
      mouse.x = -9999;
      mouse.y = -9999;
    });

    const linkDist = 130;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 120 && d > 0.001) {
          const force = (120 - d) / 120;
          p.x += (dx / d) * force * 2.2;
          p.y += (dy / d) * force * 2.2;
        }

        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(167, 139, 250, 0.55)";
        ctx.fill();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i];
          const b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < linkDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(124, 58, 237, ${0.16 * (1 - dist / linkDist)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    };
    animate();
  }

  /* ======================= Typewriter ======================= */
  const typeEl = document.getElementById("typewriter");
  if (typeEl && !prefersReducedMotion) {
    const text = "La empresa del futuro, funcionando hoy.";
    let i = 0;
    const tick = () => {
      typeEl.textContent = text.slice(0, i);
      i++;
      if (i <= text.length) setTimeout(tick, 55);
    };
    setTimeout(tick, 600);
  } else if (typeEl) {
    typeEl.textContent = "La empresa del futuro, funcionando hoy.";
  }

  /* ======================= Rotating Words ======================= */
  const rotating = document.getElementById("rotating");
  if (rotating) {
    const words = rotating.querySelectorAll(".rotating__word");
    words.forEach((word, idx) => {
      if (idx > 0) word.style.display = "none";
    });
    let current = 0;
    if (!prefersReducedMotion) {
      setInterval(() => {
        const out = words[current];
        const next = (current + 1) % words.length;
        const inn = words[next];
        out.classList.add("swap-out");
        out.style.display = "block";
        setTimeout(() => {
          out.classList.remove("swap-out");
          out.style.display = "none";
          inn.style.display = "block";
          inn.classList.add("swap-in");
          setTimeout(() => inn.classList.remove("swap-in"), 400);
        }, 360);
        current = next;
      }, 3800);
    }
  }

  /* ======================= Scroll Reveal ======================= */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach((el) => revealObserver.observe(el));
  }

  /* ======================= Count-Up ======================= */
  const runCount = (el) => {
    const target = parseFloat(el.dataset.target || "0");
    const min = parseFloat(el.dataset.min || "0");
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const dur = 1600;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = min + (target - min) * eased;
      el.textContent = prefix + Math.round(val) + (p === 1 ? suffix : "");
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const counters = document.querySelectorAll("[data-count]");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach((el) => {
      el.textContent = (el.dataset.prefix || "") + el.dataset.target + (el.dataset.suffix || "");
    });
  } else {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCount(entry.target);
          countObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((el) => countObserver.observe(el));
  }

  /* ======================= Parallax Orbs ======================= */
  const orbs = document.querySelectorAll(".hero__orb");
  if (orbs.length && !prefersReducedMotion) {
    let raf = null;
    window.addEventListener("scroll", () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          orbs[0].style.transform = `translateY(${y * 0.16}px)`;
          orbs[1].style.transform = `translateY(${y * -0.12}px)`;
        }
        raf = null;
      });
    }, { passive: true });
  }

  /* ======================= Tabs ======================= */
  const tabs = document.querySelectorAll(".tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => {
        t.classList.toggle("is-active", t === tab);
        t.setAttribute("aria-selected", String(t === tab));
      });
      document.querySelectorAll(".tab-panel").forEach((panel) => {
        const active = panel.dataset.panel === tab.dataset.tab;
        panel.classList.toggle("is-active", active);
        panel.hidden = !active;
        panel.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      });
    });
  });

  /* ======================= Service Modal ======================= */
  const modal = document.getElementById("modal");
  const modalIconUse = document.getElementById("modal-icon-use");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalList = document.getElementById("modal-list");

  const serviceDetails = {
    contable: {
      icon: "#i-calculator",
      title: "Agente Contable",
      body: "Gestión total de la contabilidad con conexión a sistemas gubernamentales. Declaraciones y balances sin intervención humana.",
      points: ["Declaraciones tributarias automáticas", "Balances mensuales sin errores", "Conectado a tu contador para revisión", "Trae la paz del cierre de mes"],
    },
    cm: {
      icon: "#i-video",
      title: "Agente Community Manager",
      body: "Tu marca siempre publicando. Crea, edita y publica contenido basado en noticias y tendencias de tu sector.",
      points: ["Videos con avatar y subtítulos automáticos", "Calendario editorial autogenerado", "Publicación en redes sin fricción", "Responde comentarios esenciales"],
    },
    recepcion: {
      icon: "#i-calendar",
      title: "Agente Recepcionista",
      body: "Tu agenda gestionada en tiempo real. El agente organiza el calendario y te entrega resúmenes diarios.",
      points: ["Agenda citas 24/7", "Resumen diario de comunicaciones", "Recordatorios a clientes y equipo", "Priorización de reuniones"],
    },
    ventas: {
      icon: "#i-chat",
      title: "Agente de Ventas",
      body: "Un comercial que nunca duerme. Nutre prospectos en WhatsApp e Instagram y cierra citas de venta por ti.",
      points: ["Responder inmediato a leads", "Secuencias de nutrición en WhatsApp", "Calificación de prospectos", "Citas agendadas en tu calendario"],
    },
    atencion: {
      icon: "#i-headset",
      title: "Agente de Atención al Cliente",
      body: "Resuelve dudas de pedidos, tallas y logística en tu e-commerce, integrado con tu gestor de inventario.",
      points: ["Soporte 24/7 en tu tienda", "Integración con inventarios", "Gestión de devoluciones", "Escalamiento inteligente al humano"],
    },
    meta: {
      icon: "#i-target",
      title: "Meta Ads en 3 Fases",
      body: "Campañas estructuradas para capturar leads de alta calidad en cada etapa del viaje del comprador.",
      points: ["Fase fría: presentación", "Fase templada: evaluación", "Fase caliente: conversión", "Optimización semanal con datos reales"],
    },
    rag: {
      icon: "#i-database",
      title: "Sistemas RAG",
      body: "Bases de datos vectoriales privadas con la información exclusiva de tu empresa. Respuestas exactas, cero alucinaciones.",
      points: ["Tu base de conocimiento privada", "Respuestas 100% verificables", "Actualización continua", "Rápido de entrenar"],
    },
    funnel: {
      icon: "#i-funnel",
      title: "Growth Funnels",
      body: "Embudos que convierten: tráfico pagado + nutrición automatizada en Email y WhatsApp.",
      points: ["Viaje del comprador diseñado", "Emails secuenciales", "WhatsApp Marketing", "Métricas de cada etapa"],
    },
    auditoria: {
      icon: "#i-search",
      title: "Auditoría de Procesos",
      body: "Mapa completo de tu operación. Identificamos tareas repetitivas y costosas que automatizar esta semana.",
      points: ["Mapeo de procesos manuales", "Priorización por ROI", "Plan de automatización", "Estimación de horas ahorradas"],
    },
    etica: {
      icon: "#i-shield",
      title: "Riesgos y Ética",
      body: "Implementamos IA cumpliendo regulaciones de privacidad y transparencia como el Reglamento de IA de la UE.",
      points: ["Auditoría de cumplimiento", "Datos del cliente protegidos", "IA explicable y auditable", "Gobernanza responsable"],
    },
  };

  const modalCta = document.getElementById("modal-cta");
  const openModal = (key) => {
    const data = serviceDetails[key];
    if (!data || !modal) return;
    modalIconUse.setAttribute("href", data.icon);
    modalTitle.textContent = data.title;
    modalBody.textContent = data.body;
    modalList.innerHTML = data.points.map((p) => `<li><svg class="icon icon--sm"><use href="#i-check"/></svg>${p}</li>`).join("");
    const waText = encodeURIComponent(`Hola Fluxia, me interesa el servicio "${data.title}". Quiero agendar un diagnóstico gratuito.`);
    modalCta.setAttribute("href", `https://wa.me/573150453133?text=${waText}`);
    modal.hidden = false;
    document.body.classList.add("lock-scroll");
  };

  document.querySelectorAll(".service-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.modal));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(card.dataset.modal);
      }
    });
  });

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove("lock-scroll");
  };
  document.getElementById("modal-backdrop")?.addEventListener("click", closeModal);
  document.getElementById("modal-close")?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setMenu(false);
    }
  });

  /* ======================= Chat Demo ======================= */
  const chatWindow = document.getElementById("chat-window");
  const chatQuick = document.getElementById("chat-quick");
  const chatAgentName = document.getElementById("chat-agent-name");
  const typingMsg = chatWindow?.querySelector(".typing-msg");

  const agents = {
    ventas: {
      name: "Agente de Ventas",
      greeting: "Hola 👋 Soy el Agente de Ventas. Puedo ayudarte a agendar una demo o explicarte cómo aumentamos tus citas.",
      quick: ["¿Cómo agendo cita?", "¿Qué resultados hay?", "¿Cuánto cuesta?"],
      replies: {
        "¿Cómo agendo cita?": "Perfecto. 👉 Déjame tu nombre y un horario de preferencia en el formulario de contacto y agenda tu diagnóstico gratuito en menos de 24 horas. Así trabajamos todo un equipo comercial sin descanso.",
        "¿Qué resultados hay?": "Nuestros clientes pasan de 8 a 25 citas semanales promedio en el primer mes. El agente califica, nutre y agenda — tú solo asistes a la reunión 😉",
        "¿Cuánto cuesta?": "Cada proyecto es a medida. El Setup Inicial es un pago único y la Gestión Mensual incluye optimización continua. En el diagnóstico te damos una propuesta con ROI estimado.",
      },
    },
    atencion: {
      name: "Agente de Atención",
      greeting: "Hola 👋 Soy el Agente de Atención al Cliente. Puedo resolver dudas de pedidos, tallas y entregas 24/7.",
      quick: ["¿Dónde está mi pedido?", "¿Tienen cambios?", "¿Qué horarios?"],
      replies: {
        "¿Dónde está mi pedido?": "Puedo rastrear tu pedido al instante integrado con tu gestor de inventario y logística. Así evitamos 200+ tickets diarios en call center 📦",
        "¿Tienen cambios?": "Sí, gestiono devoluciones y cambios automáticamente según la política de la tienda, sin que un humano levante un dedo. Las excepciones escalan al equipo.",
        "¿Qué horarios?": "Atención 24/7/365. Mientras tu equipo duerme, yo respondo. El cliente siempre recibe respuesta en menos de 5 segundos ⚡",
      },
    },
    recepcion: {
      name: "Agente Recepcionista",
      greeting: "Hola 👋 Soy el Agente Recepcionista. Organizo tu calendario, agendas citas y te dejo cada mañana un resumen de tus comunicaciones.",
      quick: ["¿Cómo agendo algo?", "¿Qué hace por mí?", "¿Es seguro?"],
      replies: {
        "¿Cómo agendo algo?": "Dame una fecha, hora y contacto: yo confirmo la cita con el cliente, ajusto conflictos de agenda y envío recordatorios automáticos. Sin llamadas perdidas 📅",
        "¿Qué hace por mí?": "Gestiono tu calendario, priorizo reuniones, resumo tu correo y WhatsApp cada mañana, y bloqueo tiempo de foco para las tareas que importan ☕",
        "¿Es seguro?": "Totalmente. Tus datos están cifrados y usamos políticas de privacidad alineadas al Reglamento de IA de la UE. Tú defines qué puede hacer y qué no 🛡️",
      },
    },
  };

  let currentAgent = "ventas";
  let chatBusy = false;

  const addMessage = (text, who, typingDelay = 0) => {
    const msg = document.createElement("div");
    msg.className = `chat__msg ${who}`;
    const avatar = who === "bot"
      ? `<div class="chat__avatar" aria-hidden="true"><svg class="icon icon--sm"><use href="#i-cpu"/></svg></div>`
      : "";
    msg.innerHTML = `${avatar}<p></p>`;
    const p = msg.querySelector("p");
    if (typingDelay) {
      let i = 0;
      const tick = () => {
        p.textContent = text.slice(0, i);
        i++;
        if (i <= text.length) setTimeout(tick, 14);
      };
      setTimeout(tick, typingDelay);
    } else {
      p.textContent = text;
    }
    chatWindow.appendChild(msg);
    chatWindow.scrollTop = chatWindow.scrollHeight;
    return msg;
  };

  const setTyping = (on) => {
    typingMsg.hidden = !on;
    chatWindow.scrollTop = chatWindow.scrollHeight;
  };

  const selectAgent = (key) => {
    const agent = agents[key];
    if (!agent || chatBusy) return;
    currentAgent = key;
    chatAgentName.textContent = agent.name;
    document.querySelectorAll(".agent-chip").forEach((c) => c.classList.toggle("is-active", c.dataset.agent === key));
    chatQuick.innerHTML = agent.quick.map((q) => `<button type="button">${q}</button>`).join("");
    chatBusy = true;
    addMessage(agent.greeting, "bot", 400);
    setTimeout(() => {
      chatBusy = false;
    }, agent.greeting.length * 14 + 900);
  };

  const ask = (q) => {
    const agent = agents[currentAgent];
    if (chatBusy) return;
    addMessage(q, "user");
    chatBusy = true;
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      addMessage(agent.replies[q] || "Entiendo. En el diagnóstico gratuito te muestro exactamente cómo se implementa esto en tu empresa 🚀", "bot", 150);
      setTimeout(() => {
        chatBusy = false;
      }, 1600);
    }, 1100);
  };

  document.querySelectorAll(".agent-chip").forEach((chip) => {
    chip.addEventListener("click", () => selectAgent(chip.dataset.agent));
  });
  chatQuick.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) ask(btn.textContent);
  });
  selectAgent("ventas");

  /* ======================= Carousel ======================= */
  const track = document.getElementById("carousel-track");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const dotsWrap = document.getElementById("carousel-dots");
  if (track) {
    const slides = [...track.children];
    let index = 0;
    let autoplay = null;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.className = "carousel__dot" + (i === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Testimonio ${i + 1}`);
      dot.addEventListener("click", () => go(i));
      dotsWrap.appendChild(dot);
    });
    const dots = [...dotsWrap.children];

    const go = (i) => {
      index = (i + slides.length) % slides.length;
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, di) => d.classList.toggle("is-active", di === index));
    };

    prevBtn.addEventListener("click", () => go(index - 1));
    nextBtn.addEventListener("click", () => go(index + 1));

    if (!prefersReducedMotion && slides.length > 1) {
      autoplay = setInterval(() => go(index + 1), 5200);
      track.parentElement.addEventListener("mouseenter", () => clearInterval(autoplay));
      track.parentElement.addEventListener("mouseleave", () => {
        autoplay = setInterval(() => go(index + 1), 5200);
      });
    }
  }

  /* ======================= Form ======================= */
  const form = document.getElementById("contact-form");
  if (form) {
    const fields = {
      nombre: form.querySelector("#f-nombre"),
      email: form.querySelector("#f-email"),
      mensaje: form.querySelector("#f-mensaje"),
    };
    const successOverlay = document.getElementById("form-success");
    const submitBtn = document.getElementById("form-submit");

    const setError = (key, on) => {
      const field = fields[key].closest(".form__field");
      field.classList.toggle("is-error", on);
      field.querySelector("[data-error]").hidden = !on;
    };

    const validate = () => {
      let ok = true;
      if (!fields.nombre.value.trim()) { setError("nombre", true); ok = false; } else setError("nombre", false);
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value.trim());
      if (!emailOk) { setError("email", true); ok = false; } else setError("email", false);
      if (!fields.mensaje.value.trim()) { setError("mensaje", true); ok = false; } else setError("mensaje", false);
      return ok;
    };

    Object.keys(fields).forEach((key) => {
      fields[key].addEventListener("input", () => setError(key, false));
      fields[key].addEventListener("blur", () => {
        if (!fields[key].value.trim()) setError(key, true);
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!validate()) return;

      const endpoint = form.dataset.endpoint;
      submitBtn.disabled = true;
      submitBtn.textContent = "Enviando...";

      const payload = {
        name: fields.nombre.value.trim(),
        email: fields.email.value.trim(),
        message: fields.mensaje.value.trim(),
      };

      let sent = false;
      if (endpoint) {
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
          });
          sent = res.ok;
        } catch { /* sin conexión */ }
      } else {
        await new Promise((r) => setTimeout(r, 900));
        sent = true;
      }

      if (sent) {
        successOverlay.classList.add("is-visible");
        successOverlay.setAttribute("aria-hidden", "false");
        form.reset();
      } else {
        submitBtn.textContent = "Error al enviar. Intenta de nuevo";
      }
      setTimeout(() => {
        successOverlay.classList.remove("is-visible");
        successOverlay.setAttribute("aria-hidden", "true");
        submitBtn.disabled = false;
        submitBtn.textContent = "Solicitar diagnóstico";
      }, 4200);
    });
  }

  /* ======================= Konami Easter Egg ======================= */
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let konamiIndex = 0;
  const easterCanvas = document.createElement("canvas");
  const easterCtx = easterCanvas.getContext("2d");
  Object.assign(easterCanvas.style, {
    position: "fixed", inset: "0", zIndex: "9990", pointerEvents: "none",
  });

  const fireConfetti = () => {
    document.body.appendChild(easterCanvas);
    easterCanvas.width = innerWidth;
    easterCanvas.height = innerHeight;
    const colors = ["#7c3aed", "#a78bfa", "#06d6a0", "#00d4ff", "#fbbf24"];
    const pieces = Array.from({ length: 180 }, () => ({
      x: innerWidth / 2,
      y: innerHeight * 0.4,
      vx: (Math.random() - 0.5) * 16,
      vy: -Math.random() * 14 - 4,
      g: 0.3,
      s: Math.random() * 8 + 4,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      c: colors[Math.floor(Math.random() * colors.length)],
    }));
    let frames = 0;
    const loop = () => {
      easterCtx.clearRect(0, 0, easterCanvas.width, easterCanvas.height);
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.g;
        p.rot += p.vr;
        easterCtx.save();
        easterCtx.translate(p.x, p.y);
        easterCtx.rotate(p.rot);
        easterCtx.fillStyle = p.c;
        easterCtx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
        easterCtx.restore();
      });
      frames++;
      if (frames < 220) requestAnimationFrame(loop);
      else easterCanvas.remove();
    };
    loop();
  };

  document.addEventListener("keydown", (e) => {
    if (e.key === konami[konamiIndex]) {
      konamiIndex++;
      if (konamiIndex === konami.length) {
        konamiIndex = 0;
        fireConfetti();
      }
    } else {
      konamiIndex = e.key === "ArrowUp" ? 1 : 0;
    }
  });
})();