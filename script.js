(() => {
  'use strict';

  

  const STORAGE = {
    log: 'reelnotes.log',
    watchlist: 'reelnotes.watchlist',
    custom: 'reelnotes.films'
  };

  const GENRES = [
    'Action', 'Animation', 'Comedy', 'Crime', 'Drama', 'Fantasy',
    'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller'
  ];

  const VIEWS = ['films', 'diary', 'watchlist'];

  const BASE_FILMS = [
    { id: 'parasite', title: 'Parasite', year: 2019, director: 'Bong Joon-ho', runtime: 132, genres: ['Thriller', 'Drama'], hue: 150,
      poster: 'https://upload.wikimedia.org/wikipedia/en/5/53/Parasite_%282019_film%29.png',
      synopsis: 'A poor family schemes its way into the lives of a wealthy household, and the arrangement slowly slips out of everyone\'s control.' },
    { id: 'spirited-away', title: 'Spirited Away', year: 2001, director: 'Hayao Miyazaki', runtime: 125, genres: ['Animation', 'Fantasy'], hue: 190,
      poster: 'https://upload.wikimedia.org/wikipedia/en/d/db/Spirited_Away_Japanese_poster.png',
      synopsis: 'A girl wanders into a world of spirits and has to work in a bathhouse to free her parents and find the way home.' },
    { id: 'the-godfather', title: 'The Godfather', year: 1972, director: 'Francis Ford Coppola', runtime: 175, genres: ['Crime', 'Drama'], hue: 25,
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
      synopsis: 'The aging head of a crime family hands his empire to the one son who never wanted it.' },
    { id: 'lost-in-translation', title: 'Lost in Translation', year: 2003, director: 'Sofia Coppola', runtime: 102, genres: ['Drama', 'Romance'], hue: 320,
      poster: 'https://upload.wikimedia.org/wikipedia/en/4/4c/Lost_in_Translation_poster.jpg',
      synopsis: 'Two sleepless strangers meet in a Tokyo hotel and form a friendship neither expected.' },
    { id: 'fury-road', title: 'Mad Max: Fury Road', year: 2015, director: 'George Miller', runtime: 120, genres: ['Action', 'Sci-Fi'], hue: 18,
      poster: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg',
      synopsis: 'A rebel driver flees across a desert wasteland with a group of escapees, and a warlord gives chase.' },
    { id: 'moonlight', title: 'Moonlight', year: 2016, director: 'Barry Jenkins', runtime: 111, genres: ['Drama'], hue: 235,
      poster: 'https://upload.wikimedia.org/wikipedia/en/8/84/Moonlight_%282016_film%29.png',
      synopsis: 'A young man\'s life is told in three chapters as he searches for who he is and who he is allowed to be.' },
    { id: 'blade-runner-2049', title: 'Blade Runner 2049', year: 2017, director: 'Denis Villeneuve', runtime: 164, genres: ['Sci-Fi', 'Mystery'], hue: 30,
      poster: 'https://upload.wikimedia.org/wikipedia/en/9/9b/Blade_Runner_2049_poster.png',
      synopsis: 'A new replicant hunter uncovers a long-buried secret that could upend what is left of society.' },
    { id: 'amelie', title: 'Amelie', year: 2001, director: 'Jean-Pierre Jeunet', runtime: 122, genres: ['Romance', 'Comedy'], hue: 8,
      poster: 'https://upload.wikimedia.org/wikipedia/en/5/53/Amelie_poster.jpg',
      synopsis: 'A shy waitress in Paris quietly rearranges the lives around her, then has to take a risk of her own.' },
    { id: 'pulp-fiction', title: 'Pulp Fiction', year: 1994, director: 'Quentin Tarantino', runtime: 154, genres: ['Crime', 'Thriller'], hue: 48,
      poster: 'https://upload.wikimedia.org/wikipedia/en/3/3b/Pulp_Fiction_%281994%29_poster.jpg',
      synopsis: 'Hitmen, a boxer, and a pair of small-time robbers cross paths in several tangled stories set in Los Angeles.' },
    { id: 'whiplash', title: 'Whiplash', year: 2014, director: 'Damien Chazelle', runtime: 107, genres: ['Drama'], hue: 40,
      poster: 'https://upload.wikimedia.org/wikipedia/en/0/01/Whiplash_poster.jpg',
      synopsis: 'An ambitious young drummer pushes himself to the edge under a ruthless conservatory teacher.' },
    { id: 'grand-budapest-hotel', title: 'The Grand Budapest Hotel', year: 2014, director: 'Wes Anderson', runtime: 99, genres: ['Comedy', 'Crime'], hue: 340,
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/The_Grand_Budapest_Hotel.png',
      synopsis: 'A legendary concierge and his lobby boy get caught up in a theft, a stolen painting, and a family fortune.' },
    { id: 'alien', title: 'Alien', year: 1979, director: 'Ridley Scott', runtime: 117, genres: ['Horror', 'Sci-Fi'], hue: 130,
      poster: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Alien_movie_poster.jpg',
      synopsis: 'The crew of a commercial spaceship answers a distress call and brings something deadly on board.' },
    { id: 'portrait-lady-on-fire', title: 'Portrait of a Lady on Fire', year: 2019, director: 'Celine Sciamma', runtime: 122, genres: ['Romance', 'Drama'], hue: 15,
      poster: 'https://upload.wikimedia.org/wikipedia/en/c/cb/Portrait_of_a_Lady_on_Fire.jpg',
      synopsis: 'A painter on a remote island is hired to secretly paint a reluctant bride, and the two grow close.' },
    { id: 'spider-verse', title: 'Spider-Man: Into the Spider-Verse', year: 2018, director: 'Bob Persichetti, Peter Ramsey, Rodney Rothman', runtime: 117, genres: ['Animation', 'Action'], hue: 280,
      poster: 'https://upload.wikimedia.org/wikipedia/en/f/fa/Spider-Man_Into_the_Spider-Verse_poster.png',
      synopsis: 'A teenager in Brooklyn becomes Spider-Man and meets others who wear the mask in other worlds.' },
    { id: 'get-out', title: 'Get Out', year: 2017, director: 'Jordan Peele', runtime: 104, genres: ['Horror', 'Thriller'], hue: 100,
      poster: 'https://upload.wikimedia.org/wikipedia/en/a/a3/Get_Out_poster.png',
      synopsis: 'A young man visits his girlfriend\'s family estate for the weekend and slowly realizes something is wrong.' },
    { id: 'in-the-mood-for-love', title: 'In the Mood for Love', year: 2000, director: 'Wong Kar-wai', runtime: 98, genres: ['Romance', 'Drama'], hue: 355,
      poster: 'https://upload.wikimedia.org/wikipedia/en/4/45/In_the_Mood_for_Love_movie.jpg',
      synopsis: 'Two neighbors in 1960s Hong Kong discover that their spouses are having an affair, and grow close themselves.' },
    { id: 'everything-everywhere', title: 'Everything Everywhere All at Once', year: 2022, director: 'Daniel Kwan, Daniel Scheinert', runtime: 139, genres: ['Sci-Fi', 'Comedy'], hue: 300,
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/1e/Everything_Everywhere_All_at_Once.jpg',
      synopsis: 'An overwhelmed laundromat owner is pulled into the multiverse and has to reconnect with her family to save it.' },
    { id: 'seven-samurai', title: 'Seven Samurai', year: 1954, director: 'Akira Kurosawa', runtime: 207, genres: ['Action', 'Drama'], hue: 60,
      poster: 'https://upload.wikimedia.org/wikipedia/en/c/c8/Seven_Samurai_Poster.png',
      synopsis: 'A village hires seven masterless warriors to protect its harvest from a band of bandits.' },
    { id: 'her', title: 'Her', year: 2013, director: 'Spike Jonze', runtime: 126, genres: ['Sci-Fi', 'Romance'], hue: 12,
      poster: 'https://upload.wikimedia.org/wikipedia/en/4/44/Her2013Poster.jpg',
      synopsis: 'A lonely writer falls in love with the artificial intelligence that runs his computer.' },
    { id: 'pans-labyrinth', title: 'Pan\'s Labyrinth', year: 2006, director: 'Guillermo del Toro', runtime: 118, genres: ['Fantasy', 'Drama'], hue: 165,
      poster: 'https://upload.wikimedia.org/wikipedia/en/6/67/Pan%27s_Labyrinth.jpg',
      synopsis: 'In Spain in 1944, a girl escapes into a fairy-tale world while a cruel captain hunts rebels nearby.' },
    { id: 'past-lives', title: 'Past Lives', year: 2023, director: 'Celine Song', runtime: 106, genres: ['Romance', 'Drama'], hue: 215,
      poster: 'https://upload.wikimedia.org/wikipedia/pt/e/ed/Past_Lives_poster.png',
      synopsis: 'Two childhood friends reconnect decades after one of them emigrates and wonder what might have been.' },
    { id: 'knives-out', title: 'Knives Out', year: 2019, director: 'Rian Johnson', runtime: 130, genres: ['Mystery', 'Comedy'], hue: 90,
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/1f/Knives_Out_poster.jpeg',
      synopsis: 'A detective investigates the death of a famous novelist after a tense family gathering.' },
    { id: 'city-of-god', title: 'City of God', year: 2002, director: 'Fernando Meirelles', runtime: 130, genres: ['Crime', 'Drama'], hue: 45,
      poster: 'https://upload.wikimedia.org/wikipedia/en/1/10/CidadedeDeus.jpg',
      synopsis: 'Two boys grow up in a Rio de Janeiro slum and take opposite paths as crime takes over the neighborhood.' },
    { id: 'arrival', title: 'Arrival', year: 2016, director: 'Denis Villeneuve', runtime: 116, genres: ['Sci-Fi', 'Drama'], hue: 200,
      poster: 'https://upload.wikimedia.org/wikipedia/en/d/df/Arrival%2C_Movie_Poster.jpg',
      synopsis: 'A linguist is recruited to find a way to communicate with visitors who have landed on Earth.' }
  ];

  

  const state = {
    custom: load(STORAGE.custom, []),
    log: load(STORAGE.log, []),
    watchlist: load(STORAGE.watchlist, []),
    query: '',
    genre: 'all',
    sort: 'title'
  };

  function load(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      
    }
  }

  const allFilms = () => BASE_FILMS.concat(state.custom);
  const filmById = (id) => allFilms().find((film) => film.id === id);
  const entriesFor = (filmId) => sortedLog().filter((entry) => entry.filmId === filmId);
  const latestEntry = (filmId) => entriesFor(filmId)[0] || null;

  function sortedLog() {
    return [...state.log].sort(
      (a, b) => b.date.localeCompare(a.date) || b.created - a.created
    );
  }

  

  const $ = (selector) => document.querySelector(selector);

  
  function h(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (value === null || value === undefined || value === false) continue;
      if (key === 'class') node.className = value;
      else if (key === 'text') node.textContent = value;
      else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
      else node.setAttribute(key, value === true ? '' : value);
    }
    for (const child of children.flat()) {
      if (child === null || child === undefined || child === false) continue;
      node.append(child);
    }
    return node;
  }

  function hash(text) {
    let n = 0;
    for (let i = 0; i < text.length; i++) {
      n = (n * 31 + text.charCodeAt(i)) >>> 0;
    }
    return n;
  }

  function todayISO() {
    return new Date().toLocaleDateString('en-CA');
  }

  function parseDate(iso) {
    return new Date(iso + 'T00:00:00');
  }

  function formatDate(iso) {
    return parseDate(iso).toLocaleDateString(undefined, {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  function formatRating(value) {
    return value ? `${value} out of 5` : 'Not rated';
  }

  let toastTimer;
  function toast(message) {
    const node = $('#toast');
    node.textContent = message;
    node.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => node.classList.remove('show'), 2600);
  }

  

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const STAR_PATH = 'M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z';

  function starSvg() {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', STAR_PATH);
    svg.append(path);
    return svg;
  }

  function makeStar() {
    const fill = h('span', { class: 'star-fill' }, starSvg());
    const root = h('span', { class: 'star' }, h('span', { class: 'star-base' }, starSvg()), fill);
    return { root, fill };
  }

  function paintStars(stars, value) {
    stars.forEach((star, index) => {
      const amount = Math.max(0, Math.min(1, value - index));
      star.fill.style.width = `${amount * 100}%`;
    });
  }

  function starsDisplay(value, size) {
    const stars = [];
    const wrap = h('span', {
      class: 'stars' + (size ? ' ' + size : ''),
      role: 'img',
      'aria-label': `${value} out of 5 stars`
    });
    for (let i = 0; i < 5; i++) {
      const star = makeStar();
      stars.push(star);
      wrap.append(star.root);
    }
    paintStars(stars, value);
    return wrap;
  }

  
  function ratingInput(onChange) {
    let value = 0;
    const stars = [];
    const label = h('span', { class: 'rating-label', text: formatRating(0) });
    const wrap = h('div', { class: 'rating-input', role: 'group', 'aria-label': 'Your rating' });

    function set(next) {
      value = value === next ? 0 : next;
      paintStars(stars, value);
      label.textContent = formatRating(value);
      onChange(value);
    }

    for (let i = 1; i <= 5; i++) {
      const star = makeStar();
      stars.push(star);
      const left = h('button', {
        type: 'button', class: 'half half-left', 'aria-label': `${i - 0.5} stars`,
        onclick: () => set(i - 0.5),
        onmouseenter: () => paintStars(stars, i - 0.5)
      });
      const right = h('button', {
        type: 'button', class: 'half half-right', 'aria-label': `${i} ${i === 1 ? 'star' : 'stars'}`,
        onclick: () => set(i),
        onmouseenter: () => paintStars(stars, i)
      });
      star.root.append(left, right);
      wrap.append(star.root);
    }

    wrap.addEventListener('mouseleave', () => paintStars(stars, value));

    return { node: h('div', { class: 'rating-row' }, wrap, label) };
  }

  

  function poster(film, small) {
    const classes = `poster p${hash(film.id) % 4}${small ? ' small' : ''}${film.poster ? ' has-image' : ''}`;
    const node = h(
      'div',
      { class: classes, 'aria-hidden': small ? 'true' : null }
    );
    node.style.setProperty('--h', film.hue);

    if (film.poster) {
      const img = h('img', {
        class: 'poster-img',
        src: film.poster,
        alt: '',
        loading: 'lazy',
        decoding: 'async'
      });
      img.addEventListener('error', () => {
        node.classList.remove('has-image');
        img.remove();
      });
      node.append(img);
    }

    if (!small) {
      node.append(
        h('span', { class: 'poster-title', text: film.title }),
        h('span', { class: 'poster-year', text: String(film.year) })
      );
    }
    return node;
  }

  

  function filmCard(film) {
    const entry = latestEntry(film.id);
    const meta = h(
      'span',
      { class: 'card-meta' },
      h('span', { class: 'card-title', text: film.title }),
      h('span', { class: 'card-year', text: String(film.year) })
    );

    if (entry && entry.rating) meta.append(starsDisplay(entry.rating, 'sm'));
    else if (entry) meta.append(h('span', { class: 'tag', text: 'Watched' }));
    else if (state.watchlist.includes(film.id)) meta.append(h('span', { class: 'tag', text: 'On watchlist' }));

    return h('button', {
      type: 'button', class: 'film-card', onclick: () => openFilm(film.id)
    }, poster(film), meta);
  }

  function renderFilms() {
    const query = state.query.trim().toLowerCase();

    const list = allFilms().filter((film) => {
      const genreOk = state.genre === 'all' || film.genres.includes(state.genre);
      const textOk = !query
        || film.title.toLowerCase().includes(query)
        || film.director.toLowerCase().includes(query);
      return genreOk && textOk;
    });

    const myRating = (film) => (latestEntry(film.id) || {}).rating || 0;

    list.sort((a, b) => {
      if (state.sort === 'newest') return b.year - a.year || a.title.localeCompare(b.title);
      if (state.sort === 'oldest') return a.year - b.year || a.title.localeCompare(b.title);
      if (state.sort === 'rated') return myRating(b) - myRating(a) || a.title.localeCompare(b.title);
      return a.title.localeCompare(b.title);
    });

    $('#films-grid').replaceChildren(...list.map(filmCard));
    $('#films-empty').hidden = list.length > 0;

    const total = allFilms().length;
    $('#films-count').textContent = list.length === total
      ? `${total} films`
      : `${list.length} of ${total} films`;
  }

  function renderWatchlist() {
    const list = state.watchlist.map(filmById).filter(Boolean);
    $('#watchlist-grid').replaceChildren(...list.map(filmCard));
    $('#watchlist-empty').hidden = list.length > 0;
    $('#watchlist-count').textContent = list.length
      ? `${list.length} ${list.length === 1 ? 'film' : 'films'} to watch`
      : '';
  }

  

  function diarySummary(entries) {
    if (!entries.length) return '';

    const filmIds = new Set(entries.map((entry) => entry.filmId));
    const rated = entries.filter((entry) => entry.rating > 0);
    let text = `You have logged ${filmIds.size} ${filmIds.size === 1 ? 'film' : 'films'}`;

    if (rated.length) {
      const average = rated.reduce((sum, entry) => sum + entry.rating, 0) / rated.length;
      text += `, averaging ${average.toFixed(1)} out of 5`;
    }
    text += '.';

    const counts = {};
    entries.forEach((entry) => {
      const film = filmById(entry.filmId);
      if (film) counts[film.genres[0]] = (counts[film.genres[0]] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0];
    if (top && filmIds.size >= 3) text += ` ${top[0]} is what you watch most.`;

    return text;
  }

  function diaryRow(entry) {
    const film = filmById(entry.filmId);
    const date = parseDate(entry.date);

    const sub = h('div', { class: 'entry-sub' });
    if (entry.rating) sub.append(starsDisplay(entry.rating));
    if (entry.rewatch) sub.append(h('span', { class: 'tag', text: 'Rewatch' }));

    return h(
      'article',
      { class: 'entry' },
      h('div', { class: 'entry-date' },
        h('span', { class: 'weekday', text: date.toLocaleDateString(undefined, { weekday: 'short' }) }),
        h('span', { class: 'day', text: String(date.getDate()) })
      ),
      h('button', {
        type: 'button', class: 'entry-poster', 'aria-label': `Open ${film.title}`,
        onclick: () => openFilm(film.id)
      }, poster(film, true)),
      h('div', { class: 'entry-body' },
        h('h3', { class: 'entry-title' }, film.title, h('span', { class: 'entry-year', text: ' ' + film.year })),
        sub,
        entry.review ? h('p', { class: 'entry-review', text: entry.review }) : null
      ),
      h('button', {
        type: 'button', class: 'link-btn', text: 'Delete',
        onclick: () => removeEntry(entry.id)
      })
    );
  }

  function renderDiary() {
    const entries = sortedLog().filter((entry) => filmById(entry.filmId));
    const list = $('#diary-list');
    list.replaceChildren();

    $('#diary-summary').textContent = diarySummary(entries);
    $('#diary-empty').hidden = entries.length > 0;

    let currentMonth = '';
    entries.forEach((entry) => {
      const month = entry.date.slice(0, 7);
      if (month !== currentMonth) {
        currentMonth = month;
        list.append(h('h2', {
          class: 'month',
          text: parseDate(entry.date).toLocaleDateString(undefined, { month: 'long', year: 'numeric' })
        }));
      }
      list.append(diaryRow(entry));
    });
  }

  function removeEntry(id) {
    if (!confirm('Delete this diary entry?')) return;
    state.log = state.log.filter((entry) => entry.id !== id);
    save(STORAGE.log, state.log);
    render();
    toast('Entry deleted.');
  }

  

  const filmDialog = $('#film-dialog');

  function openFilm(id) {
    const film = filmById(id);
    if (!film) return;
    filmDialog.replaceChildren(buildFilmPanel(film));
    filmDialog.showModal();
    filmDialog.scrollTop = 0;
  }

  function buildFilmPanel(film) {
    const past = entriesFor(film.id);
    let rating = 0;

    const ratingControl = ratingInput((value) => { rating = value; });

    const dateField = h('input', {
      type: 'date', id: 'log-date', value: todayISO(), max: todayISO(), required: true
    });
    const reviewField = h('textarea', {
      id: 'log-review', rows: '4', maxlength: '1500', placeholder: 'What did you think?'
    });
    const rewatchField = h('input', { type: 'checkbox', id: 'log-rewatch' });
    rewatchField.checked = past.length > 0;

    const watchButton = h('button', { type: 'button', class: 'btn btn-outline' });
    const syncWatchButton = () => {
      watchButton.textContent = state.watchlist.includes(film.id)
        ? 'Remove from watchlist'
        : 'Add to watchlist';
    };
    syncWatchButton();
    watchButton.addEventListener('click', () => {
      if (state.watchlist.includes(film.id)) {
        state.watchlist = state.watchlist.filter((id) => id !== film.id);
        toast('Removed from your watchlist.');
      } else {
        state.watchlist.push(film.id);
        toast('Added to your watchlist.');
      }
      save(STORAGE.watchlist, state.watchlist);
      syncWatchButton();
    });

    const form = h(
      'form',
      { class: 'log-form', novalidate: true },
      h('h3', { text: past.length ? 'Log it again' : 'Log this film' }),
      h('div', { class: 'log-fields' },
        h('div', { class: 'field' }, h('label', { for: 'log-date', text: 'Date watched' }), dateField),
        h('label', { class: 'check', for: 'log-rewatch' }, rewatchField, 'I have seen it before')
      ),
      h('div', { class: 'field' }, h('span', { class: 'rating-heading muted', text: 'Rating' }), ratingControl.node),
      h('div', { class: 'field' }, h('label', { for: 'log-review', text: 'Review' }), reviewField),
      h('div', { class: 'actions' },
        h('button', { type: 'submit', class: 'btn btn-primary', text: 'Save to diary' }),
        watchButton
      )
    );

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const date = dateField.value || todayISO();
      state.log.push({
        id: 'e-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        filmId: film.id,
        date: date > todayISO() ? todayISO() : date,
        rating,
        review: reviewField.value.trim(),
        rewatch: rewatchField.checked,
        created: Date.now()
      });
      state.watchlist = state.watchlist.filter((id) => id !== film.id);
      save(STORAGE.log, state.log);
      save(STORAGE.watchlist, state.watchlist);
      filmDialog.close();
      toast(`${film.title} saved to your diary.`);
    });

    const facts = [String(film.year)];
    if (film.director) facts.push(`directed by ${film.director}`);
    if (film.runtime) facts.push(`${film.runtime} min`);

    const panel = h(
      'div',
      { class: 'film-panel' },
      h('button', {
        type: 'button', class: 'dialog-close', text: 'Close',
        onclick: () => filmDialog.close()
      }),
      h('div', { class: 'film-side' }, poster(film)),
      h('div', { class: 'film-main' },
        h('h2', { text: film.title }),
        h('p', { class: 'film-facts', text: facts.join(', ') }),
        h('div', { class: 'genre-list' }, film.genres.map((genre) => h('span', { class: 'tag', text: genre }))),
        film.synopsis ? h('p', { class: 'synopsis', text: film.synopsis }) : null,
        form,
        past.length ? pastEntries(past) : null,
        film.custom ? h('div', { class: 'actions' },
          h('button', {
            type: 'button', class: 'link-btn', text: 'Remove this film from the list',
            onclick: () => removeCustomFilm(film)
          })
        ) : null
      )
    );

    return panel;
  }

  function pastEntries(entries) {
    return h(
      'div',
      { class: 'past-entries' },
      h('h3', { text: 'Your entries' }),
      h('ul', {}, entries.map((entry) => h(
        'li',
        {},
        h('div', { class: 'past-head' },
          h('span', { text: formatDate(entry.date) }),
          entry.rating ? starsDisplay(entry.rating) : null,
          entry.rewatch ? h('span', { class: 'tag', text: 'Rewatch' }) : null
        ),
        entry.review ? h('p', { text: entry.review }) : null
      )))
    );
  }

  function removeCustomFilm(film) {
    if (!confirm(`Remove "${film.title}" and its diary entries?`)) return;
    state.custom = state.custom.filter((item) => item.id !== film.id);
    state.log = state.log.filter((entry) => entry.filmId !== film.id);
    state.watchlist = state.watchlist.filter((id) => id !== film.id);
    save(STORAGE.custom, state.custom);
    save(STORAGE.log, state.log);
    save(STORAGE.watchlist, state.watchlist);
    filmDialog.close();
    toast('Film removed.');
  }

  filmDialog.addEventListener('click', (event) => {
    if (event.target === filmDialog) filmDialog.close();
  });
  filmDialog.addEventListener('close', () => render());

  

  const addDialog = $('#add-dialog');
  const addForm = $('#add-form');
  const addError = $('#add-error');

  function openAdd() {
    addForm.reset();
    addError.textContent = '';
    addDialog.showModal();
    $('#add-title').focus();
  }

  addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(addForm);
    const title = String(data.get('title')).trim();
    const year = Number(data.get('year'));
    const maxYear = new Date().getFullYear() + 3;

    if (!title) {
      addError.textContent = 'Enter a title.';
      return;
    }
    if (!Number.isInteger(year) || year < 1888 || year > maxYear) {
      addError.textContent = `Enter a release year between 1888 and ${maxYear}.`;
      return;
    }
    const duplicate = allFilms().some(
      (film) => film.title.toLowerCase() === title.toLowerCase() && film.year === year
    );
    if (duplicate) {
      addError.textContent = 'That film is already in the list.';
      return;
    }

    const runtime = Number(data.get('runtime'));
    const film = {
      id: 'c-' + Date.now(),
      custom: true,
      title,
      year,
      director: String(data.get('director')).trim(),
      runtime: runtime > 0 ? runtime : 0,
      genres: [String(data.get('genre'))],
      hue: hash(title) % 360,
      synopsis: String(data.get('synopsis')).trim()
    };

    state.custom.push(film);
    save(STORAGE.custom, state.custom);
    addDialog.close();

    state.query = '';
    state.genre = 'all';
    $('#search').value = '';
    $('#genre').value = 'all';
    location.hash = 'films';
    render();
    toast(`${title} added.`);
  });

  $('#add-cancel').addEventListener('click', () => addDialog.close());
  addDialog.addEventListener('click', (event) => {
    if (event.target === addDialog) addDialog.close();
  });
  $('#open-add').addEventListener('click', openAdd);
  document.querySelectorAll('[data-open-add]').forEach((button) => {
    button.addEventListener('click', openAdd);
  });

  

  function setupFilters() {
    const genreSelect = $('#genre');
    genreSelect.append(h('option', { value: 'all', text: 'All genres' }));
    GENRES.forEach((genre) => genreSelect.append(h('option', { value: genre, text: genre })));

    const addGenre = $('#add-genre');
    GENRES.forEach((genre) => addGenre.append(h('option', { value: genre, text: genre })));
    addGenre.value = 'Drama';

    $('#search').addEventListener('input', (event) => {
      state.query = event.target.value;
      renderFilms();
    });
    genreSelect.addEventListener('change', (event) => {
      state.genre = event.target.value;
      renderFilms();
    });
    $('#sort').addEventListener('change', (event) => {
      state.sort = event.target.value;
      renderFilms();
    });
  }

  

  function currentView() {
    const name = location.hash.slice(1);
    return VIEWS.includes(name) ? name : 'films';
  }

  function render() {
    const view = currentView();

    VIEWS.forEach((name) => {
      $('#view-' + name).hidden = name !== view;
    });
    document.querySelectorAll('.nav a').forEach((link) => {
      if (link.dataset.view === view) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });

    if (view === 'films') renderFilms();
    if (view === 'diary') renderDiary();
    if (view === 'watchlist') renderWatchlist();
  }

  window.addEventListener('hashchange', () => {
    render();
    window.scrollTo(0, 0);
  });

  

  setupFilters();
  render();
})();
