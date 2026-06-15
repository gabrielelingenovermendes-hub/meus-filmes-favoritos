/* ===================================================
   FilmesBox — JavaScript Principal
   Descendentes 1 — Disney Channel
=================================================== */

// ─── DADOS DOS FILMES RELACIONADOS ────────────────
const relatedMovies = [
  {
    title: "Descendentes 2",
    year: "2017",
    duration: "1h 52min",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTUxNDYxMTg2NF5BMl5BanBnXkFtZTgwNTM4NDQzMjI@._V1_SX300.jpg",
    embedId: "Sxp-oXBJBpI",
    views: "18M visualizações"
  },
  {
    title: "Descendentes 3",
    year: "2019",
    duration: "1h 47min",
    thumb: "https://m.media-amazon.com/images/M/MV5BNzc2MzIzMzU4MV5BMl5BanBnXkFtZTgwMTI4NjY3NzM@._V1_SX300.jpg",
    embedId: "Yh9JKJmZkCU",
    views: "21M visualizações"
  },
  {
    title: "Descendentes: O Surgimento",
    year: "2024",
    duration: "1h 37min",
    thumb: "https://m.media-amazon.com/images/M/MV5BZjYzNjI2ZTctMjI1YS00YTY1LWJlMGItMzJkNzFiMWZiMjZhXkEyXkFqcGc@._V1_SX300.jpg",
    embedId: "DaHJZkVNpFs",
    views: "9M visualizações"
  },
  {
    title: "Descendentes: Mundo Perverso",
    year: "2015",
    duration: "Série Animada",
    thumb: "https://m.media-amazon.com/images/M/MV5BMTkwNTUzNDM5NF5BMl5BanBnXkFtZTgwMTU3NzgxNjE@._V1_SX300.jpg",
    embedId: "lSiUGx2RW6w",
    views: "5M visualizações"
  }
];

// ─── COMENTÁRIOS INICIAIS ──────────────────────────
const initialComments = [
  {
    author: "Isabela M.",
    time: "há 2 dias",
    text: "Esse filme é incrível! Assisto toda vez que aparece e nunca enjoo. A Mal é minha personagem favorita com certeza! 💜",
    likes: 142,
    avatar: "I",
    color: "#7b2d8b"
  },
  {
    author: "Rafael S.",
    time: "há 5 dias",
    text: "Kenny Ortega é genial. A coreografia das músicas é impecável, especialmente na cena de 'Rotten to the Core'. Obra-prima do Disney Channel.",
    likes: 89,
    avatar: "R",
    color: "#1565c0"
  },
  {
    author: "Ana Clara",
    time: "há 1 semana",
    text: "Cresci assistindo esse filme e até hoje ele me emociona. A mensagem de que podemos escolher quem queremos ser é muito poderosa. ❤️",
    likes: 215,
    avatar: "A",
    color: "#c62828"
  }
];

// ─── ESTADO DA APLICAÇÃO ──────────────────────────
let liked = false;
let likeCount = 4800;
let subscribed = false;
let descExpanded = false;
let commentCount = initialComments.length;

// ─── UTILITÁRIOS ──────────────────────────────────
function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2800);
}

function formatNumber(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000) return (n / 1000).toFixed(1) + "K";
  return n.toString();
}

// ─── SIDEBAR TOGGLE ───────────────────────────────
const hamburgerBtn = document.getElementById("hamburgerBtn");
const sidebar      = document.getElementById("sidebar");
const mainContent  = document.getElementById("mainContent");

hamburgerBtn.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
  mainContent.classList.toggle("expanded");
});

// ─── BOTÃO LIKE ───────────────────────────────────
const likeBtn   = document.getElementById("likeBtn");
const likeCountEl = document.getElementById("likeCount");

likeBtn.addEventListener("click", () => {
  liked = !liked;
  likeCount += liked ? 1 : -1;
  likeCountEl.textContent = formatNumber(likeCount);
  likeBtn.classList.toggle("active", liked);
  showToast(liked ? "Você curtiu este filme! 👍" : "Curtida removida.");
});

// ─── BOTÃO DISLIKE ────────────────────────────────
document.getElementById("dislikeBtn").addEventListener("click", () => {
  if (liked) {
    liked = false;
    likeCount--;
    likeCountEl.textContent = formatNumber(likeCount);
    likeBtn.classList.remove("active");
  }
  showToast("Obrigado pelo seu feedback.");
});

// ─── BOTÃO COMPARTILHAR ───────────────────────────
document.getElementById("shareBtn").addEventListener("click", () => {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href)
      .then(() => showToast("Link copiado para a área de transferência! 🔗"))
      .catch(() => showToast("Compartilhe: " + window.location.href));
  } else {
    showToast("Compartilhe este link com seus amigos! 🔗");
  }
});

// ─── BOTÃO SALVAR ─────────────────────────────────
const saveBtn = document.getElementById("saveBtn");
let saved = false;
saveBtn.addEventListener("click", () => {
  saved = !saved;
  saveBtn.style.background = saved ? "var(--surface2)" : "";
  saveBtn.style.borderColor = saved ? "var(--accent)" : "";
  showToast(saved ? "Adicionado à sua lista! 🔖" : "Removido da sua lista.");
});

// ─── BOTÃO INSCREVER-SE ───────────────────────────
const subscribeBtn = document.getElementById("subscribeBtn");
subscribeBtn.addEventListener("click", () => {
  subscribed = !subscribed;
  subscribeBtn.textContent = subscribed ? "✔ Inscrito" : "Inscrever-se";
  subscribeBtn.classList.toggle("subscribed", subscribed);
  showToast(subscribed
    ? "Inscrito em Disney Channel Brasil! 🔔"
    : "Inscrição cancelada."
  );
});

// ─── DESCRIÇÃO TOGGLE ─────────────────────────────
const descText   = document.getElementById("descText");
const descToggle = document.getElementById("descToggle");

descToggle.addEventListener("click", () => {
  descExpanded = !descExpanded;
  descText.classList.toggle("expanded", descExpanded);
  descToggle.textContent = descExpanded ? "Mostrar menos ▲" : "Mostrar mais ▼";
});

// ─── FILMES RELACIONADOS ──────────────────────────
function buildRelatedCards() {
  const list = document.getElementById("relatedList");
  list.innerHTML = "";

  relatedMovies.forEach(movie => {
    const card = document.createElement("a");
    card.className = "related-card";
    card.href = "#";
    card.setAttribute("data-embed", movie.embedId);
    card.setAttribute("data-title", movie.title);

    card.innerHTML = `
      <div class="related-thumb">
        <img src="${movie.thumb}" alt="${movie.title}" loading="lazy"
             onerror="this.style.display='none'"/>
        <div class="play-overlay">
          <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        </div>
      </div>
      <div class="related-info">
        <h3>${movie.title}</h3>
        <span>Disney Channel • ${movie.year}</span>
        <span>${movie.duration}</span>
        <span>${movie.views}</span>
      </div>
    `;

    card.addEventListener("click", (e) => {
      e.preventDefault();
      const embedId = card.getAttribute("data-embed");
      const title   = card.getAttribute("data-title");
      const player  = document.getElementById("moviePlayer");
      player.src = `https://www.youtube.com/embed/${embedId}?rel=0&modestbranding=1&autoplay=1`;
      document.querySelector(".movie-title").childNodes[0].textContent = title + " ";
      window.scrollTo({ top: 0, behavior: "smooth" });
      showToast(`▶ Reproduzindo: ${title}`);
    });

    list.appendChild(card);
  });
}

buildRelatedCards();

// ─── COMENTÁRIOS ──────────────────────────────────
function buildComments() {
  const list = document.getElementById("commentsList");
  list.innerHTML = "";

  initialComments.forEach(c => {
    list.appendChild(createCommentEl(c));
  });
}

function createCommentEl({ author, time, text, likes, avatar, color }) {
  const item = document.createElement("div");
  item.className = "comment-item";

  item.innerHTML = `
    <div class="avatar avatar--sm" style="background: linear-gradient(135deg, ${color}, #333);">${avatar}</div>
    <div class="comment-body">
      <span class="comment-author">${author}</span>
      <span class="comment-time">${time}</span>
      <p class="comment-text">${text}</p>
      <div class="comment-reactions">
        <button class="reaction-btn like-reaction">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/>
          </svg>
          <span>${likes}</span>
        </button>
        <button class="reaction-btn">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/>
          </svg>
        </button>
        <button class="reaction-btn" style="font-size:13px; color: var(--text-muted);">Responder</button>
      </div>
    </div>
  `;

  // Like no comentário
  const likeReaction = item.querySelector(".like-reaction");
  const likeSpan = likeReaction.querySelector("span");
  let commentLiked = false;
  let commentLikes = likes;

  likeReaction.addEventListener("click", () => {
    commentLiked = !commentLiked;
    commentLikes += commentLiked ? 1 : -1;
    likeSpan.textContent = commentLikes;
    likeReaction.style.color = commentLiked ? "var(--accent)" : "";
  });

  return item;
}

buildComments();

// ─── NOVO COMENTÁRIO ──────────────────────────────
const commentInput   = document.getElementById("commentInput");
const commentActions = document.getElementById("commentActions");
const cancelComment  = document.getElementById("cancelComment");
const submitComment  = document.getElementById("submitComment");
const commentCountEl = document.getElementById("commentCount");

commentInput.addEventListener("focus", () => {
  commentActions.style.display = "flex";
});

cancelComment.addEventListener("click", () => {
  commentInput.value = "";
  commentActions.style.display = "none";
  commentInput.blur();
});

submitComment.addEventListener("click", () => {
  const text = commentInput.value.trim();
  if (!text) return;

  const newComment = {
    author: "Você",
    time: "agora mesmo",
    text: text,
    likes: 0,
    avatar: "V",
    color: "#2e7d32"
  };

  const list = document.getElementById("commentsList");
  list.prepend(createCommentEl(newComment));

  commentCount++;
  commentCountEl.textContent = commentCount;
  commentInput.value = "";
  commentActions.style.display = "none";
  showToast("Comentário publicado! 💬");
});

// ─── BARRA DE PESQUISA ────────────────────────────
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && searchInput.value.trim()) {
    showToast(`🔍 Pesquisando: "${searchInput.value.trim()}"`);
  }
});

// ─── DESTAQUE VISUAL AO CARREGAR ──────────────────
window.addEventListener("load", () => {
  const playerBox = document.querySelector(".player-box");
  playerBox.style.opacity = "0";
  playerBox.style.transform = "translateY(16px)";
  playerBox.style.transition = "opacity 0.5s ease, transform 0.5s ease";
  setTimeout(() => {
    playerBox.style.opacity = "1";
    playerBox.style.transform = "translateY(0)";
  }, 100);
});
