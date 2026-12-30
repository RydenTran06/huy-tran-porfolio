import './index.css';

interface ProjectCaseStudy {
  role: string;
  title: string;
  problem: string;
  solution: string;
  outcome: string;
  flow: string[];
  bullets: string[];
  github: string;
  /** Optional live demo URL — leave empty string "" to hide the Live Demo button */
  demoUrl?: string;
}

const EMAIL_ADDRESS = 'rydentran06@gmail.com';
const THEME_STORAGE_KEY = 'huy-tran-portfolio-theme';

/* ==========================================================================
   PROJECT CASE STUDY DATA
   UPDATE LINKS BELOW:
   Replace the placeholder GitHub URLs and add optional `demoUrl` links for
   'etl-pipeline' and 'analytics-dash' once those repos/demos are ready.
   (Also update the matching card GitHub/Demo links in /index.html.)
   ========================================================================== */
const PROJECTS: Record<string, ProjectCaseStudy> = {
  'expected-impact': {
    role: 'Data Science & ML MVP · 2026',
    title: 'Expected Impact: Sports Analytics MVP',
    problem: 'Box-score stats miss off-ball and situational player value across matches.',
    solution: 'Built a SQL + Python pipeline feeding historical match events into a predictive ML model.',
    // TODO: Add real dataset size & model metric (e.g. rows processed, AUC/RMSE vs baseline)
    outcome: 'Produces ranked, interpretable player impact scores for decision-makers.',
    flow: ['Match Event Data', 'SQL Cleaning & Schema', 'Python Feature Eng.', 'ML Model', 'Impact Rankings'],
    bullets: [
      'Structured relational tables in SQL to cleanly join play-by-play events with player metadata.',
      'Engineered contextual features to separate team strength from individual contribution.',
      'Focused on model interpretability so coaches and analysts can act on the metrics.',
    ],
    // TODO: Update with the specific repository URL for Expected Impact
    github: 'https://github.com/RydenTran06',
    demoUrl: '',
  },
  'etl-pipeline': {
    role: 'Data Engineering · In Progress',
    title: 'Automated ETL Pipeline',
    problem: 'Manual CSV downloads and ad-hoc cleaning break easily and do not scale.',
    solution: 'Automated daily API ingestion with SQL transformations into a structured warehouse.',
    // TODO: Replace with concrete pipeline outcome once built (e.g. schedule, row count, time saved)
    outcome: 'Reliable, zero-touch dataset always ready for BI dashboards or ML training.',
    flow: ['Public REST API', 'Scheduled Trigger', 'Raw Storage', 'SQL / dbt Transform', 'Analytics Table'],
    bullets: [
      'Idempotent pipeline design so re-runs never create duplicate records.',
      'Automated data quality checks for null keys, schema drift, and fresh timestamps.',
      'Clear logging so pipeline failures are caught immediately.',
    ],
    // TODO [PROJECT 2]: Replace with your Automated ETL Pipeline GitHub repo URL
    github: 'https://github.com/RydenTran06',
    // TODO [PROJECT 2]: Optional live demo / docs URL (e.g. 'https://your-demo-link.com')
    demoUrl: '',
  },
  'analytics-dash': {
    role: 'Data Analytics · In Progress',
    title: 'Interactive Analytics Dashboard',
    problem: 'Raw spreadsheets hide trends and force stakeholders to dig for answers.',
    solution: 'Cleaned dataset paired with interactive visuals and concise KPI callouts.',
    // TODO: Replace with concrete outcome once built (e.g. KPIs tracked, reporting time saved)
    outcome: 'Cuts reporting time and highlights actionable trends in under 30 seconds.',
    flow: ['Raw Dataset', 'Exploratory Stats (R/Py)', 'KPI Definitions', 'Interactive Dashboard'],
    bullets: [
      'Selected KPIs tied directly to business decisions rather than vanity metrics.',
      'Validated outliers and statistical significance before visualizing trends.',
      'Designed with clear hierarchy so non-technical readers grasp takeaways fast.',
    ],
    // TODO [PLACEHOLDER 2]: Replace with your Interactive Analytics GitHub repo URL
    github: 'https://github.com/RydenTran06',
    // TODO [PLACEHOLDER 2]: Optional live demo URL (e.g. 'https://your-dashboard-link.com')
    demoUrl: '',
  },
};

function getStoredTheme(): 'light' | 'dark' | null {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

function setStoredTheme(theme: 'light' | 'dark'): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage errors in restricted browsing contexts
  }
}

function applyTheme(isDark: boolean, themeBtn: HTMLButtonElement | null, themeIcon: HTMLElement | null): void {
  document.documentElement.classList.toggle('dark', isDark);
  if (themeIcon) {
    themeIcon.className = isDark ? 'fa-regular fa-sun text-sm' : 'fa-regular fa-moon text-sm';
  }
  if (themeBtn) {
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  }
}

function initThemeToggle(): void {
  const themeBtn = document.getElementById('themeToggle') as HTMLButtonElement | null;
  const themeIcon = document.getElementById('themeIcon');

  // Dark mode is the default unless the user previously toggled light mode manually
  const initialDark = getStoredTheme() !== 'light';
  applyTheme(initialDark, themeBtn, themeIcon);

  themeBtn?.addEventListener('click', () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    applyTheme(nextDark, themeBtn, themeIcon);
    setStoredTheme(nextDark ? 'dark' : 'light');
  });
}

function initScrollEffects(): void {
  const scrollProgress = document.getElementById('scrollProgress');
  const backToTopBtn = document.getElementById('backToTopBtn');
  let ticking = false;

  const updateScrollUI = (): void => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${Math.min(Math.max(scrolled, 0), 100)}%`;
    }

    if (backToTopBtn) {
      const showTop = window.scrollY > 500;
      backToTopBtn.classList.toggle('opacity-0', !showTop);
      backToTopBtn.classList.toggle('pointer-events-none', !showTop);
      backToTopBtn.classList.toggle('translate-y-3', !showTop);
    }

    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollUI);
        ticking = true;
      }
    },
    { passive: true },
  );

  updateScrollUI();

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function initRevealAndNavObservers(): void {
  const revealElements = document.querySelectorAll<HTMLElement>('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
    );
    revealElements.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll<HTMLElement>('section[id]');
    const navLinks = document.querySelectorAll<HTMLAnchorElement>('header nav a[href^="#"]');
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active-link', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' },
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }
}

async function copyTextWithFallback(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy textarea copy fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function initProjectModals(): void {
  const modal = document.getElementById('projectModal');
  const modalPanel = modal?.querySelector<HTMLElement>('.modal-panel');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalFooterCloseBtn = document.getElementById('modalFooterCloseBtn');
  const modalRole = document.getElementById('modalRole');
  const modalTitle = document.getElementById('modalTitle');
  const modalProblem = document.getElementById('modalProblem');
  const modalSolution = document.getElementById('modalSolution');
  const modalOutcome = document.getElementById('modalOutcome');
  const modalFlow = document.getElementById('modalFlow');
  const modalBullets = document.getElementById('modalBullets');
  const modalGithub = document.getElementById('modalGithub') as HTMLAnchorElement | null;
  const modalDemo = document.getElementById('modalDemo') as HTMLAnchorElement | null;

  let lastTriggerEl: HTMLElement | null = null;

  const openModal = (id: string, trigger?: HTMLElement): void => {
    const project = PROJECTS[id];
    if (!project || !modal) return;

    lastTriggerEl = trigger ?? null;

    if (modalRole) modalRole.textContent = project.role;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalProblem) modalProblem.textContent = project.problem;
    if (modalSolution) modalSolution.textContent = project.solution;
    if (modalOutcome) modalOutcome.textContent = project.outcome;

    if (modalFlow) {
      modalFlow.replaceChildren();
      project.flow.forEach((step, index) => {
        const badge = document.createElement('span');
        badge.className =
          'px-2.5 py-1 rounded bg-white dark:bg-[#242B35] border border-[#E5E7EB] dark:border-[#353F4E] font-medium';
        badge.textContent = step;
        modalFlow.appendChild(badge);

        if (index < project.flow.length - 1) {
          const arrow = document.createElement('i');
          arrow.className = 'fa-solid fa-arrow-right text-[#1D4ED8] dark:text-[#7AA2F7] text-[10px]';
          arrow.setAttribute('aria-hidden', 'true');
          modalFlow.appendChild(arrow);
        }
      });
    }

    if (modalBullets) {
      modalBullets.replaceChildren();
      project.bullets.forEach((bullet) => {
        const li = document.createElement('li');
        li.textContent = bullet;
        modalBullets.appendChild(li);
      });
    }

    if (modalGithub) {
      modalGithub.href = project.github;
    }

    if (modalDemo) {
      const hasDemo = Boolean(project.demoUrl && project.demoUrl.trim().length > 0);
      modalDemo.classList.toggle('hidden', !hasDemo);
      modalDemo.classList.toggle('inline-flex', hasDemo);
      if (hasDemo && project.demoUrl) {
        modalDemo.href = project.demoUrl;
      }
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    modalCloseBtn?.focus();
  };

  const closeModal = (): void => {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    lastTriggerEl?.focus();
  };

  document.querySelectorAll<HTMLElement>('[data-project-id]').forEach((card) => {
    const projectId = card.dataset.projectId;
    if (!projectId) return;

    card.addEventListener('click', (event) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('a')) return;
      openModal(projectId, card);
    });

    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        const target = event.target as HTMLElement | null;
        if (target?.closest('a')) return;
        event.preventDefault();
        openModal(projectId, card);
      }
    });
  });

  let pressedProjectBackdrop = false;
  modal?.addEventListener('pointerdown', (event) => {
    pressedProjectBackdrop = event.target === modal;
  });
  modal?.addEventListener('click', (event) => {
    if (pressedProjectBackdrop && event.target === modal) {
      closeModal();
    }
    pressedProjectBackdrop = false;
  });
  modalPanel?.addEventListener('click', (event) => event.stopPropagation());
  modalCloseBtn?.addEventListener('click', closeModal);
  modalFooterCloseBtn?.addEventListener('click', closeModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeModal();
    }
  });
}

function initMobileMenu(): void {
  const toggleBtn = document.getElementById('mobileMenuToggle') as HTMLButtonElement | null;
  const menu = document.getElementById('mobileMenu');
  const icon = document.getElementById('mobileMenuIcon');
  const header = document.querySelector('header');
  if (!toggleBtn || !menu) return;

  const setOpen = (isOpen: boolean): void => {
    menu.classList.toggle('hidden', !isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    if (icon) {
      icon.className = isOpen ? 'fa-solid fa-xmark text-sm' : 'fa-solid fa-bars text-sm';
    }
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = !menu.classList.contains('hidden');
    setOpen(!isCurrentlyOpen);
  });

  menu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('click', (event) => {
    const target = event.target as Node | null;
    if (menu.classList.contains('hidden')) return;
    if (header && target && !header.contains(target)) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.classList.contains('hidden')) {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

// Formspree endpoint for direct in-site email sending straight to your Gmail.
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xeaknlde';
const DEFAULT_EMAIL_SUBJECT = 'Internship Opportunity - Data Science / Engineering';

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function initEmailModal(): void {
  const emailMeBtn = document.getElementById('emailMeBtn');
  const modal = document.getElementById('emailModal');
  const modalPanel = modal?.querySelector<HTMLElement>('.modal-panel');
  const closeBtn = document.getElementById('emailModalCloseBtn');
  const footerCloseBtn = document.getElementById('emailModalFooterCloseBtn');
  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  const directSendFields = document.getElementById('directSendFields');
  const honeyInput = document.getElementById('contactHoney') as HTMLInputElement | null;
  const nameInput = document.getElementById('contactNameInput') as HTMLInputElement | null;
  const emailInput = document.getElementById('contactEmailInput') as HTMLInputElement | null;
  const subjectInput = document.getElementById('emailSubjectInput') as HTMLInputElement | null;
  const bodyInput = document.getElementById('emailBodyInput') as HTMLTextAreaElement | null;
  const statusBox = document.getElementById('emailFormStatus');
  const sendBtn = document.getElementById('sendEmailBtn') as HTMLButtonElement | null;
  const sendIcon = document.getElementById('sendEmailIcon');
  const sendLabel = document.getElementById('sendEmailLabel');
  const gmailLink = document.getElementById('gmailComposeLink') as HTMLAnchorElement | null;
  const copyMessageBtn = document.getElementById('copyMessageBtn');
  const copyMessageText = document.getElementById('copyMessageText');
  const modalCopyEmailBtn = document.getElementById('modalCopyEmailBtn');
  const modalCopyEmailText = document.getElementById('modalCopyEmailText');
  const successState = document.getElementById('emailSuccessState');
  const successSummary = document.getElementById('emailSuccessSummary');
  const sendAnotherBtn = document.getElementById('sendAnotherBtn');
  const successDoneBtn = document.getElementById('emailSuccessDoneBtn');

  if (!emailMeBtn || !modal || !form) return;

  const hasDirectSend = FORMSPREE_ENDPOINT.trim().length > 0;
  if (hasDirectSend) {
    directSendFields?.classList.remove('hidden');
    directSendFields?.classList.add('grid');
    sendBtn?.classList.remove('hidden');
    sendBtn?.classList.add('inline-flex');
    gmailLink?.classList.add('hidden');
    copyMessageBtn?.classList.add('hidden');
  }

  let copyEmailTimer: number | undefined;
  let copyMessageTimer: number | undefined;
  let isSubmitting = false;

  const updateGmailLink = (): void => {
    if (!gmailLink) return;
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: EMAIL_ADDRESS,
    });
    const subject = (subjectInput?.value ?? '').trim();
    const body = bodyInput?.value ?? '';
    if (subject) params.set('su', subject);
    if (body) params.set('body', body);
    gmailLink.href = `https://mail.google.com/mail/?${params.toString()}`;
  };

  const setStatus = (message: string): void => {
    if (!statusBox) return;
    if (!message) {
      statusBox.textContent = '';
      statusBox.classList.add('hidden');
      return;
    }
    statusBox.textContent = message;
    statusBox.className =
      'px-3.5 py-2.5 rounded-lg text-xs leading-5 border bg-[#FEF2F2] dark:bg-[#7F1D1D]/25 border-[#FECACA] dark:border-[#991B1B]/60 text-[#B91C1C] dark:text-[#FCA5A5]';
  };

  const setSubmittingState = (submitting: boolean): void => {
    isSubmitting = submitting;
    if (sendBtn) sendBtn.disabled = submitting;
    if (sendIcon) {
      sendIcon.className = submitting ? 'fa-solid fa-spinner fa-spin' : 'fa-regular fa-paper-plane';
    }
    if (sendLabel) {
      sendLabel.textContent = submitting ? 'Sending...' : 'Send Message';
    }
  };

  const showFormView = (resetFields = false): void => {
    if (resetFields) {
      form.reset();
      if (subjectInput) subjectInput.value = DEFAULT_EMAIL_SUBJECT;
      updateGmailLink();
    }
    setStatus('');
    form.classList.remove('hidden');
    successState?.classList.add('hidden');
  };

  const showSuccessView = (senderName: string, senderEmail: string): void => {
    if (successSummary) {
      successSummary.textContent = `Thanks, ${senderName} — your message was delivered to ${EMAIL_ADDRESS}. I'll reply to ${senderEmail} soon.`;
    }
    form.classList.add('hidden');
    successState?.classList.remove('hidden');
  };

  const openEmailModal = (): void => {
    setStatus('');
    updateGmailLink();
    if (successState && !successState.classList.contains('hidden')) {
      showFormView(true);
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    if (hasDirectSend) {
      nameInput?.focus();
    } else {
      bodyInput?.focus();
    }
  };

  const closeEmailModal = (): void => {
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    emailMeBtn.focus();
  };

  emailMeBtn.addEventListener('click', openEmailModal);
  subjectInput?.addEventListener('input', updateGmailLink);
  bodyInput?.addEventListener('input', updateGmailLink);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!hasDirectSend || isSubmitting) return;

    const name = (nameInput?.value ?? '').trim();
    const email = (emailInput?.value ?? '').trim();
    const subject = (subjectInput?.value ?? '').trim();
    const message = (bodyInput?.value ?? '').trim();
    const honey = honeyInput?.value ?? '';

    if (!name) {
      setStatus('Please enter your name.');
      nameInput?.focus();
      return;
    }
    if (!email || !isValidEmail(email)) {
      setStatus('Please enter a valid email address so I can reply.');
      emailInput?.focus();
      return;
    }
    if (!subject) {
      setStatus('Please enter a subject.');
      subjectInput?.focus();
      return;
    }
    if (!message) {
      setStatus('Please write a message before sending.');
      bodyInput?.focus();
      return;
    }

    if (honey) {
      showSuccessView(name, email);
      return;
    }

    setStatus('');
    setSubmittingState(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          _replyto: email,
          _subject: `[Portfolio] ${subject}`,
        }),
      });

      if (response.ok) {
        form.reset();
        if (subjectInput) subjectInput.value = DEFAULT_EMAIL_SUBJECT;
        showSuccessView(name, email);
        return;
      }

      const data = (await response.json().catch(() => null)) as {
        errors?: Array<{ message?: string }>;
        error?: string;
      } | null;
      const formspreeMsg =
        data?.errors?.map((err) => err.message).filter(Boolean).join(' ') || data?.error || '';
      setStatus(
        formspreeMsg || `Could not send right now. Please copy ${EMAIL_ADDRESS} above and email directly.`,
      );
    } catch {
      setStatus(`Unable to reach the email service. Please copy ${EMAIL_ADDRESS} above and email directly.`);
    } finally {
      window.clearTimeout(timeoutId);
      setSubmittingState(false);
    }
  });

  modalCopyEmailBtn?.addEventListener('click', async () => {
    const copied = await copyTextWithFallback(EMAIL_ADDRESS);
    if (!modalCopyEmailText) return;
    window.clearTimeout(copyEmailTimer);
    modalCopyEmailText.textContent = copied ? 'Copied!' : 'Failed';
    copyEmailTimer = window.setTimeout(() => {
      modalCopyEmailText.textContent = 'Copy Email';
    }, 2000);
  });

  copyMessageBtn?.addEventListener('click', async () => {
    const subject = (subjectInput?.value ?? '').trim();
    const body = (bodyInput?.value ?? '').trim();
    const draftParts = [`To: ${EMAIL_ADDRESS}`];
    if (subject) draftParts.push(`Subject: ${subject}`);
    if (body) draftParts.push('', body);

    const copied = await copyTextWithFallback(draftParts.join('\n'));
    if (!copyMessageText) return;
    window.clearTimeout(copyMessageTimer);
    copyMessageText.textContent = copied ? 'Copied!' : 'Failed';
    copyMessageTimer = window.setTimeout(() => {
      copyMessageText.textContent = 'Copy Draft';
    }, 2000);
  });

  sendAnotherBtn?.addEventListener('click', () => {
    showFormView(true);
    nameInput?.focus();
  });

  successDoneBtn?.addEventListener('click', closeEmailModal);
  let pressedEmailBackdrop = false;
  modal.addEventListener('pointerdown', (event) => {
    pressedEmailBackdrop = event.target === modal;
  });
  modal.addEventListener('click', (event) => {
    if (pressedEmailBackdrop && event.target === modal) {
      closeEmailModal();
    }
    pressedEmailBackdrop = false;
  });
  modalPanel?.addEventListener('click', (event) => event.stopPropagation());
  closeBtn?.addEventListener('click', closeEmailModal);
  footerCloseBtn?.addEventListener('click', closeEmailModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeEmailModal();
    }
  });

  updateGmailLink();
}

function init(): void {
  initThemeToggle();
  initMobileMenu();
  initScrollEffects();
  initRevealAndNavObservers();
  initProjectModals();
  initEmailModal();
}

init();
