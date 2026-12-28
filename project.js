"use strict";

const projects = {
  bloodbridge: {
    title: "BloodBridge",
    category: "Full-Stack Blood Donation Platform",
    summary: "A full-stack platform for donor discovery, donation request coordination, and role-based platform management.",
    demo: "https://bloodbridge-client-ebon.vercel.app/",
    repo: "https://github.com/sajidraian/bloodbridge-client",
    serverRepo: "https://github.com/sajidraian/bloodbridge-server",
    healthCheck: "https://bloodbridge-server-sfgo.onrender.com/api/health",
    repoLabel: "Frontend Repository ↗",
    repoText: "View frontend repository ↗",
    previewLabel: "BRAND ILLUSTRATION",
    image: "assets/bloodbridge-preview.svg",
    imageAlt: "BloodBridge brand illustration for a blood donation management platform",

    tags: ["Next.js", "TypeScript", "Express.js", "MongoDB", "Gemini AI"],

    description:
      "BloodBridge is a full-stack blood donation management platform designed to make donor discovery and donation request coordination more organized. Users can search active donor profiles by blood group and location, create and manage donation requests, and use dedicated experiences for donor, volunteer, and administrator roles. The platform also includes administrative analytics, funding, profile image uploads, and BloodBridge AI assistance.",

    stack:
      "Frontend: Next.js, React, TypeScript, and Tailwind CSS. Backend: Node.js, Express.js, and TypeScript. Database: MongoDB with Mongoose. Authentication: JWT-based authentication and role-based authorization. Integrations: Google Gemini API for bilingual AI assistance, ImgBB for profile avatar uploads, and Stripe Checkout in test mode for funding. Deployment: Vercel for the frontend and Render for the backend.",

    challenges:
      "Key engineering areas included separating the frontend and backend into independently deployed applications, protecting routes and operations according to user roles, and enforcing donation request ownership and status rules on the server. The platform also limits access to private request details, verifies funding on the backend, and provides built-in chatbot guidance when the external Gemini service is unavailable.",

    future:
      "Potential next steps include donor-controlled availability updates with a last-confirmed time, notifications for relevant donation requests, expanded automated testing, and further improvements to accessibility and monitoring."
  },

  bazardor: {
    title: "BazarDor",
    category: "Marketplace",
    summary: "A digital marketplace web application.",
    demo: "https://bazardor26.vercel.app/",
    repo: "https://github.com/sajidraian/BazarDor",
    image: "assets/bazardor-preview.png",
    imageAlt: "BazarDor marketplace website preview",

    tags: ["Marketplace", "Web Application", "Personal Project"],

    description:
      "BazarDor is a portfolio project focused on creating a digital marketplace experience. Visit the live application to explore its available features and the GitHub repository to review its implementation.",

    stack:
      "For verified information about the technologies used, check the repository README, package files, and source code.",

    challenges:
      "Marketplace interfaces benefit from clear product information, intuitive navigation, responsive layouts, and consistent interactions.",

    future:
      "Potential improvements include accessibility enhancements, better error handling, refined responsive layouts, and more detailed documentation."
  },

  fitlog: {
    title: "FitLog",
    category: "Fitness Application",
    summary: "A fitness application focused on workouts and personal progress.",
    demo: "https://fitlog26.netlify.app/",
    repo: "https://github.com/sajidraian/fitlog-app",
    image: "assets/fitlog-preview.png",
    imageAlt: "FitLog fitness application preview",

    tags: ["Fitness", "Web Application", "Personal Project"],

    description:
      "FitLog is a fitness-focused project in my development portfolio. Explore the live demo to see its available features and visit the repository to review the source code.",

    stack:
      "For verified information about the technologies used, check the repository README, package files, and source code.",

    challenges:
      "Fitness applications benefit from clear activity information, understandable progress summaries, useful feedback, and interfaces that work across different screen sizes.",

    future:
      "Potential improvements include clearer progress summaries, accessible data visualizations, improved form validation, and expanded documentation."
  },

  fixmate: {
    title: "FixMate",
    category: "Full-Stack Service Booking Platform",
    summary: "A home repair service marketplace with customer, technician, and administrator workflows.",
    demo: "https://fixmate-client-psi.vercel.app/",
    repo: "https://github.com/sajidraian/fixmate-client",
    image: "assets/fixmate-preview.svg",
    imageAlt: "FixMate home repair service booking dashboard illustration",

    tags: ["React", "JavaScript", "Node.js", "Express.js", "MongoDB", "Stripe"],

    description:
      "FixMate is a full-stack service booking and management platform. Customers can browse, search, and filter repair services, create bookings, track request status, complete checkout, view invoices, and leave ratings after eligible bookings. Technicians can manage service listings and booking progress, while administrators can review listings, manage roles, and oversee bookings and platform statistics.",

    stack:
      "Frontend: React, JavaScript, and Tailwind CSS. Backend: Node.js and Express.js. Database: MongoDB. Payments: Stripe Checkout. The frontend source code is available in the linked GitHub repository.",

    challenges:
      "The project brings together separate customer, technician, and administrator experiences. Important implementation areas include protected role-based actions, booking state transitions, service listing review, payment completion, invoice access, and rating eligibility rules.",

    future:
      "Potential next steps include broader automated test coverage, stronger booking notifications, expanded service-provider analytics, and further accessibility improvements."
  },

  devstack: {
    title: "Dev Stack Builder",
    category: "Developer Tool",
    summary: "A developer tool for exploring technology stack choices.",
    demo: "https://building-devstack.netlify.app/",
    repo: "https://github.com/sajidraian/dev-stack-builder-a_05",
    image: "assets/devstack-preview.png",
    imageAlt: "Dev Stack Builder application preview",

    tags: ["Developer Tool", "Web Application", "Personal Project"],

    description:
      "Dev Stack Builder is a developer-oriented project for exploring and organizing technology stack choices. Visit the live application to explore its functionality and the GitHub repository for implementation details.",

    stack:
      "For verified information about the technologies used, check the repository README, package files, and source code.",

    challenges:
      "Developer tools benefit from clear choices, understandable results, predictable interactions, and helpful explanations that support technology decisions.",

    future:
      "Potential improvements include technology stack presets, clearer technology explanations, export options, accessibility enhancements, and expanded documentation."
  },

  studiospace: {
    title: "StudioSpace",
    category: "Full-Stack Marketplace",
    summary: "A peer-to-peer marketplace for discovering and booking creative workspaces.",
    demo: "https://studiospace-client-one.vercel.app/",
    repo: "https://github.com/sajidraian/studiospace-client",
    image: "assets/studiospace-preview.svg",
    imageAlt: "StudioSpace creative workspace booking platform preview",

    tags: ["Next.js", "TypeScript", "MongoDB", "Express.js", "Full-Stack"],

    description:
      "StudioSpace is a peer-to-peer creative workspace and production studio sharing platform. It helps creators discover and book spaces such as photography studios, podcast rooms, music suites, and production spaces, while allowing studio owners to manage their listings and reservations. The application includes separate customer and owner workflows.",

    stack:
      "Frontend: Next.js, React, TypeScript, and Tailwind CSS. Backend: Node.js, Express.js, and TypeScript. Database: MongoDB. Authentication: Better Auth with JWT-based authentication using HTTPOnly cookies. Deployment: Vercel and Render. See the client and server repositories for implementation details.",

    challenges:
      "Key engineering areas included protecting private operations with HTTPOnly-cookie-based JWT authentication, maintaining authenticated sessions across private-route reloads, and preventing overlapping confirmed bookings. The application also includes booking status management and a system-wide light/dark theme.",

    future:
      "Potential next steps include expanding automated test coverage, improving booking availability tools, adding richer analytics for studio owners, and refining accessibility across the application."
  },
};

const projectRoot = document.getElementById("projectDetail");
const currentYear = document.getElementById("year");

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== undefined) {
    element.textContent = text;
  }

  return element;
}

function createExternalLink(href, text, className) {
  const link = document.createElement("a");

  link.href = href;
  link.textContent = text;
  link.className = className;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  return link;
}

function showProjectNotFound() {
  if (!projectRoot) {
    console.error('Could not find the "#projectDetail" element.');
    return;
  }

  projectRoot.replaceChildren();

  const errorCard = createElement("section", "project-error");
  errorCard.appendChild(
    createElement("span", "section-kicker", "404 / PROJECT NOT FOUND")
  );
  errorCard.appendChild(
    createElement("h1", "", "This project doesn't exist.")
  );
  errorCard.appendChild(
    createElement(
      "p",
      "",
      "Choose a project from the portfolio to explore its details."
    )
  );

  const backLink = document.createElement("a");
  backLink.href = "index.html#projects";
  backLink.className = "btn btn-primary";
  backLink.textContent = "← Back to projects";

  errorCard.appendChild(backLink);
  projectRoot.appendChild(errorCard);

  document.title = "Project Not Found | Sajid Al Raian";
}

function renderProject(project) {
  if (!projectRoot) {
    console.error('Could not find the "#projectDetail" element.');
    return;
  }

  document.title = `${project.title} | Sajid Al Raian`;

  const description = document.getElementById("detailDescription");
  const stack = document.getElementById("detailStack");
  const challenges = document.getElementById("detailChallenges");
  const future = document.getElementById("detailFuture");
  const tagsContainer = document.getElementById("detailTags");

  const setText = (id, value) => {
    const element = document.getElementById(id);

    if (element) {
      element.textContent = value;
    }
  };

  setText("detailTitle", project.title);
  setText("detailSummary", project.summary);
  setText("detailCategory", project.category);
  setText("detailDescription", project.description);
  setText("detailStack", project.stack);
  setText("detailChallenges", project.challenges);
  setText("detailFuture", project.future);

  if (description) {
    description.textContent = project.description;
  }

  if (stack) {
    stack.textContent = project.stack;
  }

  if (challenges) {
    challenges.textContent = project.challenges;
  }

  if (future) {
    future.textContent = project.future;
  }

  if (tagsContainer) {
    tagsContainer.replaceChildren();

    project.tags.forEach((tag) => {
      tagsContainer.appendChild(createElement("span", "", tag));
    });
  }

  const liveLink = document.getElementById("liveLink");
  const repoLink = document.getElementById("repoLink");
  const repoLinkText = document.getElementById("repoLinkText");
  const liveLinkText = document.getElementById("liveLinkText");

  [
    [liveLink, project.demo],
    [liveLinkText, project.demo],
    [repoLink, project.repo],
    [repoLinkText, project.repo]
  ].forEach(([link, url]) => {
    if (!link) {
      return;
    }

    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });

  if (repoLink) {
    repoLink.textContent = project.repoLabel || "GitHub Repository ↗";
  }
  if (repoLinkText) {
    repoLinkText.textContent = project.repoText || "View GitHub repository ↗";
  }

  [
    ["serverRepoLink", project.serverRepo],
    ["serverRepoLinkText", project.serverRepo],
    ["healthLink", project.healthCheck],
    ["healthLinkText", project.healthCheck]
  ].forEach(([id, url]) => {
    const link = document.getElementById(id);
    if (!link) return;
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.hidden = false;
    } else {
      link.hidden = true;
      link.removeAttribute("href");
    }
  });

  setText(
    "liveNote",
    `Explore ${project.title} directly in your browser using the live demo.`
  );

  const previewLabel = document.getElementById("previewToolbarLabel");
  if (previewLabel) {
    previewLabel.textContent = project.previewLabel || "PROJECT PREVIEW";
  }

  const preview = document.getElementById("detailProjectImage");

  if (preview) {
    preview.src = project.image;
    preview.alt = project.imageAlt;
  }

  const hero = document.querySelector(".detail-hero");

  if (hero && !preview && project.image) {
    const image = document.createElement("img");

    image.id = "detailProjectImage";
    image.className = "detail-project-image";
    image.src = project.image;
    image.alt = project.imageAlt;
    image.loading = "eager";
    image.decoding = "async";

    image.addEventListener("error", () => {
      image.hidden = true;
    });

    hero.appendChild(image);
  }

  const categoryLabel = document.getElementById("detailCategory");

  if (categoryLabel) {
    categoryLabel.textContent = project.category;
  }
}

const queryParams = new URLSearchParams(window.location.search);
const projectId = (queryParams.get("id") || "").trim().toLowerCase();
const selectedProject = projects[projectId];

if (selectedProject) {
  renderProject(selectedProject);
} else {
  showProjectNotFound();
}