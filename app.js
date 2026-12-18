const API_BASE = 'https://vectorsigma.org/briefer/api/v1';
const CUSTOMER_ID = 9;
const FILTER_KEY = 'ajokaista-filter';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function getJSON(url) {
  const response = await fetch(url);
  if (!response.ok) {
    const error = new Error(`HTTP ${response.status}`);
    error.status = response.status;
    error.retryAfter = Number(response.headers.get('Retry-After')) || 3;
    throw error;
  }
  return response.json();
}

async function getWithRetry(url, onRetry, tries = 3) {
  for (let attempt = 1; ; attempt++) {
    try {
      return await getJSON(url);
    } catch (error) {
      if (error.status !== 429 || attempt >= tries) {
        throw error;
      }
      const seconds = error.retryAfter || 3;
      if (onRetry) {
        onRetry(seconds);
      }
      await wait(seconds * 1000);
    }
  }
}

function formatDate(dateString) {
  if (!dateString) return 'Ilmoitetaan myöhemmin';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'Ilmoitetaan myöhemmin';
  return date.toLocaleDateString('fi-FI');
}

function createCourseCard(course) {
  const article = document.createElement('article');
  article.dataset.class = course.licence ?? '';

  const heading = document.createElement('h2');
  heading.textContent = course.name ?? 'Kurssi';
  article.append(heading);

  const startEl = document.createElement('p');
  startEl.textContent = `Alkaa: ${formatDate(course.start)}`;
  article.append(startEl);

  const seatsEl = document.createElement('p');
  if (course.seats_left === null || course.seats_left === undefined) {
    seatsEl.textContent = 'Vapaita paikkoja: Kysy toimistolta';
  } else if (course.seats_left === 0) {
    seatsEl.textContent = 'Vapaita paikkoja: Täynnä (0 paikkaa)';
  } else {
    seatsEl.textContent = `Vapaita paikkoja: ${course.seats_left}`;
  }
  article.append(seatsEl);

if (typeof course.price === 'number') {
  const priceEl = document.createElement('p');
  priceEl.textContent = `Hinta: ${course.price.toLocaleString('fi-FI')} €`;
  article.append(priceEl);
}

  if (course.theory_in_english) {
    const engEl = document.createElement('p');
    engEl.textContent = 'Teoriakurssi saatavilla englanniksi';
    article.append(engEl);
  }

  const isFull = course.seats_left === 0;
  if (isFull) {
    article.classList.add('course-full');
    const fullNote = document.createElement('p');
    fullNote.className = 'course-full-note';
    fullNote.textContent = 'Täynnä – tälle kurssille ei voi ilmoittautua.';
    article.append(fullNote);
  } else {
    const link = document.createElement('a');
    link.href = 'contact.html';
    link.textContent = 'Ilmoittaudu kurssille';
    link.setAttribute('aria-label', `Ilmoittaudu kurssille: ${course.name ?? 'Kurssi'}`);
    article.append(link);
  }

  return article;

}

const filtersGroup = document.querySelector('.filters');
const filterButtons = document.querySelectorAll('[data-filter]');
const courseList = document.querySelector('#course-list');
const courseStatus = document.querySelector('#course-status');

if (courseList) {
  if (filtersGroup) {
    filtersGroup.hidden = false;
  }

  let currentFilter = localStorage.getItem(FILTER_KEY) || 'all';

  const setStatus = (text, isError = false) => {
    if (!courseStatus) return;
    courseStatus.textContent = text;
    courseStatus.classList.toggle('status-error', isError);
  };

  const applyFilter = (filter) => {
    currentFilter = filter;
    localStorage.setItem(FILTER_KEY, filter);

    for (const button of filterButtons) {
      button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
    }

    const cards = courseList.querySelectorAll('article');
    if (cards.length === 0) return;

    let visibleCount = 0;
    for (const card of cards) {
      const matches = filter === 'all' || card.dataset.class === filter;
      card.hidden = !matches;
      if (matches) {
        visibleCount += 1;
      }
    }

    if (visibleCount === 0) {
      setStatus('Valitulla suodattimella ei löytynyt kursseja.');
    } else {
      setStatus(`Näytetään ${visibleCount} / ${cards.length} kurssia.`);
    }
  };

  for (const button of filterButtons) {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter);
    });
  }

async function loadCourses() {
    courseList.setAttribute('aria-busy', 'true');
    setStatus('Ladataan kursseja…');

    try {
      const allItems = [];
      let cursor = null;

      while (true) {
        const url = new URL(`${API_BASE}/items`);
        url.searchParams.set('customer', CUSTOMER_ID);
        url.searchParams.set('lang', 'fi');
        if (cursor) {
          url.searchParams.set('cursor', cursor);
        }

        const page = await getWithRetry(url.href, (seconds) => {
          setStatus(`Palvelin on kiireinen. Yritetään uudelleen ${seconds} s kuluttua…`);
        });

        if (Array.isArray(page.items)) {
          allItems.push(...page.items);
        }

        if (!page.next) break;
        cursor = page.next;
      }

      courseList.textContent = '';

      if (allItems.length === 0) {
        setStatus('Tällä hetkellä ei ole alkavia kursseja.');
        return;
      }

      for (const course of allItems) {
        courseList.append(createCourseCard(course));
      }

      applyFilter(currentFilter);
    } catch {
      courseList.textContent = '';
      setStatus('Kurssien lataaminen epäonnistui. Yritä hetken kuluttua uudelleen.', true);
    } finally {
      courseList.removeAttribute('aria-busy');
    }
  }

  loadCourses();
}

const customerInfo = document.querySelector('#customer-info');
const customerStatus = document.querySelector('#customer-status');

if (customerInfo) {
  const setCustomerStatus = (text, isError = false) => {
    if (!customerStatus) return;
    customerStatus.textContent = text;
    customerStatus.classList.toggle('status-error', isError);
  };

  async function loadCustomer() {
    customerInfo.setAttribute('aria-busy', 'true');
    setCustomerStatus('Ladataan yhteystietoja…');

    try {
      const url = new URL(`${API_BASE}/customer`);
      url.searchParams.set('customer', CUSTOMER_ID);
      url.searchParams.set('lang', 'fi');

      const data = await getWithRetry(url.href, (seconds) => {
        setCustomerStatus(`Palvelin on kiireinen. Yritetään uudelleen ${seconds} s kuluttua…`);
      });

      customerInfo.textContent = '';

      if (data.company) {
        const companyEl = document.createElement('p');
        companyEl.textContent = data.company;
        customerInfo.append(companyEl);
      }

      if (data.address) {
        const addressEl = document.createElement('p');
        addressEl.textContent = `Osoite: ${data.address}`;
        customerInfo.append(addressEl);
      }

      if (data.contact) {
        const contactEl = document.createElement('p');
        contactEl.textContent = `Yhteyshenkilö: ${data.contact}`;
        customerInfo.append(contactEl);
      }

      if (Array.isArray(data.hours) && data.hours.length > 0) {
        const hoursHeading = document.createElement('h3');
        hoursHeading.textContent = 'Aukioloajat';
        customerInfo.append(hoursHeading);

        const list = document.createElement('ul');
        for (const row of data.hours) {
          if (!row.days || !row.open || !row.close) continue;
          const li = document.createElement('li');
          li.textContent = `${row.days}: ${row.open}–${row.close}`;
          list.append(li);
        }
        customerInfo.append(list);
      }

      setCustomerStatus('');
    } catch {
      setCustomerStatus('Yhteystietojen lataaminen epäonnistui. Yritä myöhemmin uudelleen.', true);
    } finally {
      customerInfo.removeAttribute('aria-busy');
    }
  }

  loadCustomer();
}


const signupForm = document.querySelector('#signup-form');
const formStatus = document.querySelector('#form-status');
const DRAFT_KEY = 'ajokaista-signup-draft';

if (signupForm) {
  signupForm.noValidate = true;

  const birthdateField = signupForm.querySelector('#birthdate');
    birthdateField.max = new Date().toISOString().split('T')[0];

  const guardianNameField = signupForm.querySelector('#guardian-name');
  const guardianPhoneField = signupForm.querySelector('#guardian-phone');

  const isUnder18 = (dateString) => {
    if (!dateString) return false;
    const birth = new Date(dateString);
    const today = new Date();
    if (birth > today) return false;
    let age = today.getFullYear() - birth.getFullYear();

    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age -= 1;
    }
    return age < 18;
  };

  const updateGuardianRequirement = () => {
    const needsGuardian = isUnder18(birthdateField.value);
    guardianNameField.required = needsGuardian;
    guardianPhoneField.required = needsGuardian;
  };

  const showError = (field, message) => {
    const errorEl = document.querySelector(`#${field.id}-error`);
    if (errorEl) {
      errorEl.textContent = message;
    }
    field.setAttribute('aria-invalid', 'true');
  };

  const clearError = (field) => {
    const errorEl = document.querySelector(`#${field.id}-error`);
    if (errorEl) {
      errorEl.textContent = '';
    }
    field.removeAttribute('aria-invalid');
  };

  const messageFor = (field) => {
    const v = field.validity;
    const rawLabel = field.labels[0] ? field.labels[0].textContent : 'Kenttä';
    const label = rawLabel.replace('*', '').trim();

    if (v.valueMissing) {
      return `${label} on pakollinen.`;
    }
    if (v.typeMismatch) {
      return 'Kirjoita toimiva sähköpostiosoite (esim. nimi@esimerkki.fi).';
    }
    if (v.patternMismatch) {
      return 'Käytä vain numeroita, välilyöntejä ja +-merkkiä (7–20 merkkiä).';
    }
    if (v.rangeOverflow) {
      return 'Syntymäaika ei voi olla tulevaisuudessa.';
    }
    return 'Tarkista kentän arvo.';
  };


  const saveDraft = () => {
    const draft = {};
    for (const field of signupForm.querySelectorAll('input, select, textarea')) {
      if (!field.name) continue;
      draft[field.name] = field.type === 'checkbox' ? field.checked : field.value;
    }
    localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
  };

  const loadDraft = () => {
    const raw = localStorage.getItem(DRAFT_KEY);
    if (!raw) return;
    try {
      const saved = JSON.parse(raw);
      for (const [name, value] of Object.entries(saved)) {
        const field = signupForm.elements[name];
        if (!field) continue;
        if (field.type === 'checkbox') {
          field.checked = Boolean(value);
        } else {
          field.value = value;
        }
      }
    } catch {
      localStorage.removeItem(DRAFT_KEY);
    }
  };

  const handleFieldUpdate = (event) => {
    const field = event.target;
    if (field === birthdateField) {
      updateGuardianRequirement();
    }
    if (field.getAttribute('aria-invalid') === 'true' && field.validity.valid) {
      clearError(field);
    }
    saveDraft();
  };

  signupForm.addEventListener('input', handleFieldUpdate);
  signupForm.addEventListener('change', handleFieldUpdate);

  signupForm.addEventListener('submit', (event) => {
    event.preventDefault();
    updateGuardianRequirement();

    const fields = signupForm.querySelectorAll('input, select, textarea');
    let firstInvalid = null;

    for (const field of fields) {
      if (field.validity.valid) {
        clearError(field);
      } else {
        showError(field, messageFor(field));
        firstInvalid ??= field;
      }
    }

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(signupForm));
    const englishNote = data.englishTheory ? ' (englanninkielinen teoriakurssi)' : '';

    if (formStatus) {
      formStatus.textContent = `Kiitos, ${data.name}! Ilmoittautumispyyntösi kurssille ${data.course}${englishNote} on valmis. Vahvistamme paikan vielä puhelimitse numerosta ${data.phone}.`;
    }

    signupForm.reset();
    updateGuardianRequirement();
    localStorage.removeItem(DRAFT_KEY);
  });

  loadDraft();
  updateGuardianRequirement();
}
const REVIEWS_FILTER_KEY = 'ajokaista-reviews-top-only';
const reviewsSection = document.querySelector('#reviews');
const reviewsList = document.querySelector('#reviews-list');
const reviewsStatus = document.querySelector('#reviews-status');
const reviewsTopOnly = document.querySelector('#reviews-top-only');

if (reviewsSection && reviewsList) {
  const loadTopOnlySetting = () => {
    try {
      return localStorage.getItem(REVIEWS_FILTER_KEY) === 'true';
    } catch {
      return false;
    }
  };

  const saveTopOnlySetting = (enabled) => {
    try {
      localStorage.setItem(REVIEWS_FILTER_KEY, String(enabled));
    } catch {
      // Ei kaadeta sivua, jos tallennus estyy
    }
  };

  const setReviewsStatus = (text, isError = false) => {
    if (!reviewsStatus) return;
    reviewsStatus.textContent = text;
    reviewsStatus.classList.toggle('status-error', isError);
  };

  const formatStars = (rating) => {
    const count = Math.max(0, Math.min(5, Math.round(Number(rating) || 0)));
    return `${'★'.repeat(count)}${'☆'.repeat(5 - count)} (${count}/5)`;
  };

  const createReviewArticle = (review) => {
    const article = document.createElement('article');
    article.dataset.id = String(review.id ?? '');
    article.dataset.rating = String(review.rating ?? '');

    const ratingEl = document.createElement('p');
    ratingEl.className = 'review-rating';
    const count = Math.max(0, Math.min(5, Math.round(Number(review.rating) || 0)));
    const starsSpan = document.createElement('span');
    starsSpan.setAttribute('aria-hidden', 'true');
    starsSpan.textContent = `${'★'.repeat(count)}${'☆'.repeat(5 - count)} `;
    const scoreSpan = document.createElement('span');
    scoreSpan.textContent = `(${count}/5)`;
    ratingEl.append(starsSpan, scoreSpan);
    article.append(ratingEl);


    const textEl = document.createElement('p');
    textEl.className = 'review-text';
    textEl.textContent = review.text ?? '';
    article.append(textEl);

    const authorEl = document.createElement('p');
    authorEl.className = 'review-author';
    const hasName = typeof review.name === 'string' && review.name.trim() !== '';
    authorEl.textContent = hasName ? review.name : 'Anonyymi';
    article.append(authorEl);

    return article;
  };

  const applyReviewsFilter = () => {
    const topOnly = Boolean(reviewsTopOnly && reviewsTopOnly.checked);
    const cards = reviewsList.querySelectorAll('article');
    if (cards.length === 0) return;

    let visibleCount = 0;
    for (const card of cards) {
      const rating = Number(card.dataset.rating);
      const shouldHide = topOnly && !(rating >= 4);
      card.hidden = shouldHide;
      if (!shouldHide) {
        visibleCount += 1;
      }
    }

    if (visibleCount === 0) {
      setReviewsStatus('Valitulla suodattimella ei löytynyt arvosteluja.');
    } else {
      setReviewsStatus('');
    }
  };

  if (reviewsTopOnly) {
    reviewsTopOnly.checked = loadTopOnlySetting();
    reviewsTopOnly.addEventListener('change', () => {
      saveTopOnlySetting(reviewsTopOnly.checked);
      applyReviewsFilter();
    });
  }

  async function loadReviews() {
    reviewsList.setAttribute('aria-busy', 'true');
    setReviewsStatus('Ladataan arvosteluja…');

    try {
      const url = new URL(`${API_BASE}/reviews`);
      url.searchParams.set('customer', CUSTOMER_ID);
      url.searchParams.set('lang', 'fi');

      const data = await getWithRetry(url.href, (seconds) => {
        setReviewsStatus(`Palvelin on kiireinen. Yritetään uudelleen ${seconds} s kuluttua…`);
      });

      const items = Array.isArray(data)
        ? data
        : (Array.isArray(data.items) ? data.items : []);

      reviewsList.textContent = '';

      if (items.length === 0) {
        setReviewsStatus('Ei vielä asiakasarvosteluja.');
        return;
      }

      for (const review of items) {
        reviewsList.append(createReviewArticle(review));
      }

      applyReviewsFilter();
    } catch {
      reviewsList.textContent = '';
      setReviewsStatus('Arvosteluja ei saatu ladattua juuri nyt. Muu sivusto toimii normaalisti.', true);
    } finally {
      reviewsList.removeAttribute('aria-busy');
    }
  }

  loadReviews();
}
const courseSelect = document.querySelector('#course');

if (courseSelect) {
  async function loadCourseOptions() {
    try {
      const allItems = [];
      let cursor = null;

      while (true) {
        const url = new URL(`${API_BASE}/items`);
        url.searchParams.set('customer', CUSTOMER_ID);
        url.searchParams.set('lang', 'fi');
        if (cursor) {
          url.searchParams.set('cursor', cursor);
        }

        const page = await getWithRetry(url.href);
        if (Array.isArray(page.items)) {
          allItems.push(...page.items);
        }
        if (!page.next) break;
        cursor = page.next;
      }

      if (allItems.length === 0) return;

      const previousValue = courseSelect.value;
      courseSelect.textContent = '';

      const placeholder = document.createElement('option');
      placeholder.value = '';
      placeholder.textContent = 'Valitse kurssi';
      courseSelect.append(placeholder);

      for (const course of allItems) {
        const isFull = course.seats_left === 0;
        const labelBase = `${course.name ?? 'Kurssi'} (${formatDate(course.start)})`;
        const option = document.createElement('option');
        option.value = labelBase;
        option.textContent = isFull ? `${labelBase} – Täynnä` : labelBase;
        if (isFull) {
          option.disabled = true;
        }
        courseSelect.append(option);
      }

      const matching = [...courseSelect.options].find(
        (opt) => opt.value === previousValue && !opt.disabled
      );
      if (matching) {
        courseSelect.value = previousValue;
      }
    } catch {
      // Virhetilanteessa pidetään HTML:n staattiset kurssivaihtoehdot
    }
  }

  loadCourseOptions();
}
