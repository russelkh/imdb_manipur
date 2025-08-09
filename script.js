// --- Dummy Data ---
const actors = [
    { name: "Oinam Bembem Devi", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Bertha" },
    { name: "Gurumayum Bonny", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Oscar" },
    { name: "Manda Leima", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Roxy" },
    { name: "Kaiku Rajkumar", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Eli" },
    { name: "Abenao Elangbam", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Riley" },
    { name: "Bala Hijam", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Casey" },
    { name: "Gokul Athokpam", img: "https://api.dicebear.com/7.x/open-peeps/svg?seed=Bailey" }
  ];
  
  const movieCasts = [
    ["Oinam Bembem Devi", "Kaiku Rajkumar", "Abenao Elangbam"],
    ["Bala Hijam", "Gurumayum Bonny", "Manda Leima"],
    ["Manda Leima", "Kaiku Rajkumar", "Oinam Bembem Devi"],
    ["Gokul Athokpam", "Bala Hijam", "Riley"],
    ["Abenao Elangbam", "Gurumayum Bonny", "Bailey"]
  ];
  
  const movies = [
    {
      id: 1,
      title: "Phijigee Mani",
      year: 2011,
      poster: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTBm2gSGUOrZthsm2moA-L8DEZ-w67bZmRd_fnvnk4--GGfUDzWnxUq17DQ2ILP3OtwAec8THeeOYULQhojR8lwAI-xG25oP0x3h2GZvG8Npw",
      genres: ["Drama", "Family"],
      rating: 8.7,
      description: "A moving drama about a son's search for his estranged mother amid the rapid changes in Manipur.",
      director: "O. Gautam Singh",
      duration: "130 min",
      cast: movieCasts[0]
    },
    {
      id: 2,
      title: "Eigi Kona",
      year: 2019,
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_Xz8sGTxdjXWp8aaecHcpH0AePHxS7WsPTRc0IxrON9d8D1M000szJl8oBqJSV4qbR2l4SjTLFuykyr_UE6Z1przdjsSY2pFayEdwW7bqbQ",
      genres: ["Sports", "Family"],
      rating: 8.3,
      description: "A young boy's passion for polo and his bond with his pony against the odds.",
      director: "Bobby Wahengbam",
      duration: "118 min",
      cast: movieCasts[1]
    },
    {
      id: 3,
      title: "Olangthagee Wangmadasoo",
      year: 1979,
      poster: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcTiLbWasiLVUAo7YeW5tdmKaRdk_3ggxOtX7pefPt8BqZgrtyWdKqqhwyH2ynYkmDb3i3Src9KRrN52snVZd5KGkrbZictkwwqJiryt0wYB",
      genres: ["Romance", "Classic"],
      rating: 9.1,
      description: "A legendary love story that captured a generation. Its songs and story are still beloved today.",
      director: "Aribam Syam Sharma",
      duration: "142 min",
      cast: movieCasts[2]
    },
    {
      id: 4,
      title: "Loktak Lairembee",
      year: 2016,
      poster: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcQK81FRj8NcLLN3B5Rx05myGv891j8jvqZLbnlU0rGGyKnNnpMAKm7oAI_6dtDFrvlKkH2i_aJT1CRMW7yLyoc5pczeqnPM9qX0YYTE8ghM",
      genres: ["Mystery", "Social"],
      rating: 7.9,
      description: "A suspenseful and poetic tale set on Manipur's floating lake.",
      director: "Haobam Paban Kumar",
      duration: "95 min",
      cast: movieCasts[3]
    },
    {
      id: 5,
      title: "Ishanou",
      year: 1990,
      poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQnfzMmgHp5OCcUlrrOm2iX_gKr1LjH7hS6qXsYaDDmbKHezXWPm3DVT9E0eiPK3WKawi-CmShPYNg0Jw19kBCLo5rUy1pwr0JxnTVb9d4",
      genres: ["Drama", "Musical"],
      rating: 9.2,
      description: "An internationally acclaimed masterpiece about a woman's spiritual awakening in Manipuri culture.",
      director: "Aribam Syam Sharma",
      duration: "120 min",
      cast: movieCasts[4]
    }
  ];
  
  // --- DOM References ---
  const moviesList = document.getElementById("moviesList");
  const searchBar = document.getElementById("searchBar");
  const actorsRow = document.getElementById("actorsRow");
  const commentsList = document.getElementById("commentsList");
  const commentForm = document.getElementById("commentForm");
  const commentInput = document.getElementById("commentInput");
  const sidePreview = document.getElementById("sidePreview");
  const sidePreviewLeft = document.getElementById("sidePreviewLeft");
  const sidePreviewCast = document.getElementById("sidePreviewCast");
  const sidePreviewClose = document.getElementById("sidePreviewClose");
  
  // --- Render Actors ---
  function renderActors(list) {
    actorsRow.innerHTML = "";
    list.forEach(actor => {
      const card = document.createElement("div");
      card.className = "actor-card";
      card.innerHTML = `
        <img src="${actor.img}" alt="${actor.name}" class="actor-img"/>
        <div class="actor-name">${actor.name}</div>
      `;
      actorsRow.appendChild(card);
    });
  }
  
  // --- Render Movies ---
  function renderMovies(list) {
    moviesList.innerHTML = "";
    if (!list.length) {
      moviesList.innerHTML = "<p style='color:#bca450;'>No movies found.</p>";
      return;
    }
    list.forEach(movie => {
      // Create wrapper for safe hover scaling
      const wrapper = document.createElement("div");
      wrapper.className = "movie-card-wrapper";
  
      const card = document.createElement("div");
      card.className = "movie-card";
      card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title} poster" loading="lazy"/>
        <div class="genre-tags">
          ${movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join("")}
        </div>
        <h2>${movie.title}</h2>
        <div class="meta">${movie.year} <span class="rating">${movie.rating}★</span></div>
        <div class="desc">${movie.description.slice(0, 56)}${movie.description.length > 56 ? "..." : ""}</div>
      `;
      card.onclick = () => openSidePreview(movie);
  
      wrapper.appendChild(card);
      moviesList.appendChild(wrapper);
    });
  }
  
  // --- Side Preview ---
  function openSidePreview(movie) {
    sidePreviewLeft.innerHTML = `
      <img src="${movie.poster}" alt="${movie.title} poster" style="border-radius:10px; box-shadow:0 2px 12px #f6c85f33; width:100%; margin-bottom:1rem; background:#f3e3b8;">
      <h2 style="font-size:1.2em; color:#644600; font-weight:700; margin-bottom:0.6em;">${movie.title}</h2>
      <div class="meta" style="color:#a89868; font-size:1em; margin-bottom:0.4em;">
        ${movie.year} <span class="rating" style="margin-left:0.6em;">${movie.rating}★</span>
      </div>
      <div style="color:#bca450;margin-bottom:0.25em;"><b>Director:</b> ${movie.director}</div>
      <div style="color:#bca450;margin-bottom:0.6em;"><b>Duration:</b> ${movie.duration}</div>
      <div class="genre-tags" style="margin-bottom:0.7em;">
        ${movie.genres.map(g => `<span class="genre-tag">${g}</span>`).join("")}
      </div>
      <div style="color:#444;font-size:1.03em; margin-bottom:0.5em;">
        ${movie.description}
      </div>
      <a href="movie-info.html?id=${movie.id}" target="_blank" class="movie-info-btn" style="
        margin-top: 1.2em;
        display: inline-block;
        background: var(--accent, #b18a0b);
        color: #fff;
        font-weight: 600;
        padding: 0.7em 1.4em;
        border-radius: 8px;
        text-decoration: none;
        transition: background 0.15s;
        box-shadow: 0 2px 8px #f6c85f22;
      ">
        More info
      </a>
    `;
  
    sidePreviewCast.innerHTML = "";
    (movie.cast || []).forEach(name => {
      const actor = actors.find(a => a.name === name) || { name, img: `https://api.dicebear.com/7.x/open-peeps/svg?seed=${encodeURIComponent(name)}` };
      const castEl = document.createElement("div");
      castEl.className = "side-cast-member";
      castEl.innerHTML = `
        <img class="side-cast-avatar" src="${actor.img}" alt="${actor.name}">
        <span>${actor.name}</span>
      `;
      sidePreviewCast.appendChild(castEl);
    });
  
    sidePreview.classList.remove('hidden');
  }
  
  // --- Side Preview Close ---
  sidePreviewClose.onclick = () => sidePreview.classList.add('hidden');
  sidePreview.addEventListener('click', (e) => {
    if (e.target === sidePreview) {
      sidePreview.classList.add('hidden');
    }
  });
  document.addEventListener('keydown', function(e) {
    if (!sidePreview.classList.contains('hidden') && (e.key === 'Escape')) {
      sidePreview.classList.add('hidden');
    }
  });
  
  // --- Search ---
  searchBar.addEventListener("input", () => {
    const q = searchBar.value.toLowerCase();
    const filtered = movies.filter(m =>
      m.title.toLowerCase().includes(q) ||
      m.genres.join(" ").toLowerCase().includes(q) ||
      (m.description && m.description.toLowerCase().includes(q)) ||
      (m.director && m.director.toLowerCase().includes(q))
    );
    renderMovies(filtered);
  });
  
  // --- Comments ---
  let comments = [
    { name: "Priyo", text: "Phijigee Mani is a masterpiece! 👏" },
    { name: "Chinglen", text: "Waiting for more Manipuri films to hit the mainstream." },
    { name: "Bala", text: "Absolutely love Bala Hijam's acting!" }
  ];
  function getCommentAvatar(name) {
    const seed = encodeURIComponent(name.trim().toLowerCase());
    return `https://api.dicebear.com/7.x/open-peeps/svg?seed=${seed}&backgroundColor=ffe9b1`;
  }
  function renderComments() {
    commentsList.innerHTML = "";
    comments.forEach(({ name, text }) => {
      const li = document.createElement("li");
      li.className = "comment-entry";
      li.innerHTML = `
        <span class="comment-avatar">
          <img src="${getCommentAvatar(name)}" alt="${name[0]}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" />
        </span>
        <span class="comment-content"><b>${name}:</b> ${text}</span>
      `;
      commentsList.appendChild(li);
    });
  }
  commentForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let val = commentInput.value.trim();
    if (val.length > 0) {
      comments.unshift({ name: "You", text: val });
      commentInput.value = "";
      renderComments();
    }
  });
  
  // --- Initial Render ---
  renderActors(actors);
  renderMovies(movies);
  renderComments();
  