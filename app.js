/**
 * Portafolio de Iker Gabriel Martínez del Valle
 * Datos extraídos de Portafolio_Actualizado.pdf.
 * Las portadas subidas se guardan localmente en el navegador (localStorage).
 */
const STORAGE_KEY = "iker_portfolio_v1";

const DEFAULT_PROJECTS = [
  {
    id: "tlali-nantli",
    index: "01",
    context: "Prácticas",
    title: "Promoción de obra de teatro · Tlali Nantli",
    categories: ["Video", "Guion"],
    year: "2026",
    role: "Guion, grabación y edición.",
    description:
      "Serie de videos promocionales para la obra, con un compañero como actor.",
    result: "La organización quedó satisfecha con el estilo dinámico.",
    cover: "",
    links: [
      {
        label: "Ver videos →",
        url: "https://drive.google.com/drive/folders/1Cdx3mQtaFrJ9Xnb7N4C7-gaC8zb1ogIb"
      }
    ]
  },
  {
    id: "rebranding-max",
    index: "02",
    context: "Proyecto de clase",
    title: "Comercial: rebranding de MAX",
    categories: ["Video"],
    year: "2025",
    role: "Edición de video.",
    description:
      "Comercial sobre el cambio de nombre e identidad visual de MAX.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver video →",
        url: "https://drive.google.com/file/d/19FZSc5E35T9jndxlATJrMFbUlMhF2G7N/view"
      }
    ]
  },
  {
    id: "aprueba-de-principiantes",
    index: "03",
    context: "Materia",
    title: "Aprueba de Principiantes",
    categories: ["Video"],
    year: "2026",
    role: "Actuación y edición.",
    description:
      "Video para una materia de la licenciatura, realizado en poco tiempo.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver video →",
        url: "https://drive.google.com/file/d/1UPMA9BuDGqzhpHcUBVe7w-ERPSmLlKWb/view"
      }
    ]
  },
  {
    id: "reportaje-noticiero",
    index: "04",
    context: "Materia de Política",
    title: "Reportaje de noticiero",
    categories: ["Video", "Guion"],
    year: "2023",
    role: "Guion, preguntas, grabación y edición.",
    description:
      "Reportaje en formato noticiero para la materia de Política.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver reportaje →",
        url: "https://drive.google.com/file/d/1eV0fPpWybY5zf6avRsDvjyjiNHBa8cEw/view"
      }
    ]
  },
  {
    id: "video-musical-sana",
    index: "05",
    context: "Campaña ficticia",
    title: "Video Musical SANa",
    categories: ["Video"],
    year: "2025",
    role: "Apoyo en grabación y edición completa.",
    description:
      "Video musical realizado para una campaña política ficticia.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver video →",
        url: "https://drive.google.com/file/d/15OEJisbiZL6OhGxtP9NuOKynoHW7MPC5/view"
      }
    ]
  },
  {
    id: "miniaturas-youtube",
    index: "06",
    context: "Proyecto propio",
    title: "Miniaturas para YouTube",
    categories: ["Diseño"],
    year: "2024–2025",
    role: "Diseño completo, 100% propio.",
    description: "Diseños creados para mi canal de YouTube.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver miniaturas →",
        url: "https://drive.google.com/drive/folders/1Sly1ydeCkfmZlE8jONRHk3ghMmLY04Kg"
      }
    ]
  },
  {
    id: "fotografia-platillos",
    index: "07",
    context: "Fotografía de producto",
    title: "Fotografía de platillos",
    categories: ["Fotografía"],
    year: "2024–2025",
    role: "Fotos, montaje del set y edición de imágenes.",
    description: "Sesión fotográfica de platillos para un restaurante.",
    result: "",
    cover: "",
    links: [
      {
        label: "Ver fotos →",
        url: "https://drive.google.com/file/d/1JsniWXpg3MH5E1sQs64uTSrLADDo0Xiq/view"
      },
      {
        label: "Ver publicación →",
        url: "https://drive.google.com/file/d/13uTEmihCCbNO98DC0t_FxjtE0pwW_Lm4/view"
      }
    ]
  }
];

function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_PROJECTS);
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length) {
      return parsed;
    }
  } catch (err) {
    console.warn("No se pudo leer localStorage:", err);
  }
  return structuredClone(DEFAULT_PROJECTS);
}

function saveProjects() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (err) {
    alert(
      "No se pudo guardar la imagen porque excede el límite de almacenamiento del navegador. Intenta con una imagen más ligera (JPG o WebP)."
    );
  }
}

let projects = loadProjects();

const state = {
  category: "Todos",
  view: "gallery",
  activeProjectId: null
};

// DOM References
const header = document.getElementById("site-header");
const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
const projectCount = document.getElementById("project-count");
const galleryGrid = document.getElementById("gallery-grid");
const indexView = document.getElementById("index-view");
const indexList = document.getElementById("index-list");
const viewGalleryBtn = document.getElementById("view-gallery-btn");
const viewIndexBtn = document.getElementById("view-index-btn");

const modal = document.getElementById("project-modal");
const modalCounter = document.getElementById("modal-counter");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalMediaStage = document.getElementById("modal-media-stage");
const modalFileInput = document.getElementById("modal-file-input");
const modalRemoveCoverBtn = document.getElementById("modal-remove-cover-btn");
const modalCategory = document.getElementById("modal-category");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalResult = document.getElementById("modal-result");
const modalSpecs = document.getElementById("modal-specs");
const modalExternalLinks = document.getElementById("modal-external-links");
const modalPrevBtn = document.getElementById("modal-prev-btn");
const modalNextBtn = document.getElementById("modal-next-btn");

function getFilteredProjects() {
  if (state.category === "Todos") {
    return projects;
  }
  return projects.filter((p) => p.categories.includes(state.category));
}

function buildPlateMarkup(project) {
  return `
    <div class="archival-plate">
      <div class="plate-top">
        <span>${project.context}</span>
        <span>${project.year}</span>
      </div>
      <div class="plate-num">${project.index}</div>
      <div class="plate-bottom">
        <span>${project.categories.join(" · ")}</span>
        <span class="plate-hint">+ Subir portada</span>
      </div>
    </div>
  `;
}

function renderMediaContent(project) {
  if (project.cover) {
    return `<img src="${project.cover}" alt="Portada de ${project.title}" loading="eager" />`;
  }
  return buildPlateMarkup(project);
}

function updateHeaderBorder() {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
}

function renderProjects() {
  const list = getFilteredProjects();
  projectCount.textContent =
    list.length === 1
      ? "01 proyecto"
      : `${String(list.length).padStart(2, "0")} proyectos`;

  galleryGrid.innerHTML = "";
  list.forEach((project, idx) => {
    const card = document.createElement("article");
    card.className = "project-card";
    card.style.animationDelay = `${idx * 45}ms`;

    const linksMarkup = project.links
      .map(
        (lnk) => `
          <a
            href="${lnk.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="card-link"
          >
            ${lnk.label}
          </a>
        `
      )
      .join("");

    card.innerHTML = `
      <div
        class="card-media-wrap"
        role="button"
        tabindex="0"
        data-project-id="${project.id}"
        aria-label="Abrir detalles o subir portada de ${project.title}"
      >
        ${renderMediaContent(project)}
      </div>
      <div class="card-header">
        <span>${project.index} · ${project.context}</span>
        <span>${project.year}</span>
      </div>
      <button type="button" class="card-title-btn" data-project-id="${project.id}">
        <h2 class="card-title">${project.title}</h2>
      </button>
      <p class="card-description">${project.description}</p>
      <p class="card-role"><span>Mi rol:</span> ${project.role}</p>
      ${
        project.result
          ? `<p class="card-result">Resultado: ${project.result}</p>`
          : ""
      }
      <div class="card-links">
        ${linksMarkup}
        <button type="button" class="card-detail-btn" data-project-id="${project.id}">
          Detalle +
        </button>
      </div>
    `;

    card.querySelectorAll("[data-project-id]").forEach((el) => {
      el.addEventListener("click", () => openProjectModal(project.id));
      if (el.classList.contains("card-media-wrap")) {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(project.id);
          }
        });
      }
    });

    galleryGrid.appendChild(card);
  });

  // Render Index View
  indexList.innerHTML = "";
  list.forEach((project) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <button type="button" class="index-row-btn" data-project-id="${project.id}">
        <span class="index-num">${project.index}</span>
        <span class="index-title">${project.title}</span>
        <span class="index-ctx">${project.context}</span>
        <span class="index-cat">${project.categories.join(" · ")}</span>
        <span class="index-year">${project.year}</span>
      </button>
    `;
    li.querySelector(".index-row-btn").addEventListener("click", () => {
      openProjectModal(project.id);
    });
    indexList.appendChild(li);
  });
}

function setCategory(category) {
  state.category = category;
  filterTabs.forEach((tab) => {
    const active = tab.dataset.category === category;
    tab.classList.toggle("is-active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  renderProjects();
}

function setView(view) {
  state.view = view;
  const isGallery = view === "gallery";
  galleryGrid.hidden = !isGallery;
  indexView.hidden = isGallery;
  viewGalleryBtn.classList.toggle("is-active", isGallery);
  viewGalleryBtn.setAttribute("aria-pressed", String(isGallery));
  viewIndexBtn.classList.toggle("is-active", !isGallery);
  viewIndexBtn.setAttribute("aria-pressed", String(!isGallery));
}

function populateModal(project) {
  const list = getFilteredProjects();
  const idx = list.findIndex((p) => p.id === project.id);
  const displayIdx = idx >= 0 ? idx + 1 : 1;

  modalCounter.textContent = `${String(displayIdx).padStart(2, "0")} / ${String(
    list.length
  ).padStart(2, "0")}`;
  modalMediaStage.innerHTML = renderMediaContent(project);
  modalRemoveCoverBtn.hidden = !project.cover;
  modalCategory.textContent = `${project.index} · ${project.context} · ${project.year}`;
  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;

  if (project.result) {
    modalResult.hidden = false;
    modalResult.textContent = `Resultado: ${project.result}`;
  } else {
    modalResult.hidden = true;
  }

  modalSpecs.innerHTML = `
    <div class="spec-row"><dt>Mi rol</dt><dd>${project.role}</dd></div>
    <div class="spec-row"><dt>Contexto</dt><dd>${project.context}</dd></div>
    <div class="spec-row"><dt>Categoría</dt><dd>${project.categories.join(" · ")}</dd></div>
    <div class="spec-row"><dt>Año</dt><dd>${project.year}</dd></div>
  `;

  modalExternalLinks.innerHTML = project.links
    .map(
      (lnk) => `
        <a
          href="${lnk.url}"
          target="_blank"
          rel="noopener noreferrer"
          class="action-btn-primary"
        >
          ${lnk.label}
        </a>
      `
    )
    .join("");
}

function openProjectModal(projectId) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return;
  state.activeProjectId = projectId;
  populateModal(project);
  if (!modal.open) {
    modal.showModal();
    document.body.style.overflow = "hidden";
  }
  modal.scrollTop = 0;
}

function closeProjectModal() {
  if (modal.open) modal.close();
  document.body.style.overflow = "";
  state.activeProjectId = null;
}

function stepModal(delta) {
  const list = getFilteredProjects();
  if (!list.length) return;
  const currentIdx = list.findIndex((p) => p.id === state.activeProjectId);
  const nextIdx = (currentIdx + delta + list.length) % list.length;
  openProjectModal(list[nextIdx].id);
}

function handleCoverUpload(projectId, file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;
    project.cover = String(reader.result);
    saveProjects();
    renderProjects();
    if (state.activeProjectId === projectId && modal.open) {
      populateModal(project);
    }
  };
  reader.readAsDataURL(file);
}

// Event Listeners
filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => setCategory(tab.dataset.category));
});

viewGalleryBtn.addEventListener("click", () => setView("gallery"));
viewIndexBtn.addEventListener("click", () => setView("index"));

modalCloseBtn.addEventListener("click", closeProjectModal);
modalPrevBtn.addEventListener("click", () => stepModal(-1));
modalNextBtn.addEventListener("click", () => stepModal(1));

modalFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file && state.activeProjectId) {
    handleCoverUpload(state.activeProjectId, file);
  }
  e.target.value = "";
});

modalRemoveCoverBtn.addEventListener("click", () => {
  if (!state.activeProjectId) return;
  const project = projects.find((p) => p.id === state.activeProjectId);
  if (!project) return;
  project.cover = "";
  saveProjects();
  renderProjects();
  populateModal(project);
});

modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeProjectModal();
});

document.addEventListener("keydown", (event) => {
  if (!modal.open) return;
  if (event.key === "ArrowRight") stepModal(1);
  if (event.key === "ArrowLeft") stepModal(-1);
  if (event.key === "Escape") closeProjectModal();
});

window.addEventListener("scroll", updateHeaderBorder, { passive: true });

// Initial render
updateHeaderBorder();
renderProjects();
