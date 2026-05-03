const books = [
  {title:"Pride and Prejudice",author:"Jane Austen",cat:"Fiction",link:"https://www.gutenberg.org/ebooks/1342"},
  {title:"The Great Gatsby",author:"F. Scott Fitzgerald",cat:"Fiction",link:"https://www.gutenberg.org/ebooks/64317"},
  {title:"Alice in Wonderland",author:"Lewis Carroll",cat:"Fiction",link:"https://www.gutenberg.org/ebooks/11"},

  {title:"Sherlock Holmes",author:"Arthur Conan Doyle",cat:"Mystery",link:"https://www.gutenberg.org/ebooks/1661"},
  {title:"Hound of Baskervilles",author:"Arthur Conan Doyle",cat:"Mystery",link:"https://www.gutenberg.org/ebooks/2852"},

  {title:"The Time Machine",author:"H.G. Wells",cat:"Sci-Fi",link:"https://www.gutenberg.org/ebooks/35"},
  {title:"War of the Worlds",author:"H.G. Wells",cat:"Sci-Fi",link:"https://www.gutenberg.org/ebooks/36"},

  {title:"Peter Pan",author:"J.M. Barrie",cat:"Fantasy",link:"https://www.gutenberg.org/ebooks/16"},
  {title:"Wizard of Oz",author:"L. Frank Baum",cat:"Fantasy",link:"https://www.gutenberg.org/ebooks/55"},

  {title:"Think and Grow Rich",author:"Napoleon Hill",cat:"Business",link:"https://archive.org/details/think-and-grow-rich_202012"},

  {title:"The Story of My Life",author:"Helen Keller",cat:"Biography",link:"https://www.gutenberg.org/ebooks/2397"},

  {title:"The Art of War",author:"Sun Tzu",cat:"Technology",link:"https://www.gutenberg.org/ebooks/132"},

  {title:"Jane Eyre",author:"Charlotte Brontë",cat:"Romance",link:"https://www.gutenberg.org/ebooks/1260"}
];

const hero = document.getElementById("hero");
const app = document.getElementById("app");
const exploreBtn = document.getElementById("exploreBtn");

const booksDiv = document.getElementById("books");
const search = document.getElementById("search");
const filters = document.getElementById("filters");

/* HERO TRANSITION */
exploreBtn.onclick = () => {
  hero.style.display = "none";
  app.classList.remove("hidden");
  render();
};

/* FILTERS */
const cats = ["All", ...new Set(books.map(b=>b.cat))];

cats.forEach(c=>{
  const btn = document.createElement("button");
  btn.innerText = c;
  btn.className = "filter-btn";

  btn.onclick = () => {
    document.querySelectorAll(".filter-btn").forEach(b=>b.classList.remove("active"));
    btn.classList.add("active");
    render();
  };

  filters.appendChild(btn);
});

/* RENDER */
function render(){
  const text = search.value.toLowerCase();
  const active = document.querySelector(".active")?.innerText || "All";

  booksDiv.innerHTML = "";

  books
  .filter(b =>
    (active === "All" || b.cat === active) &&
    (b.title.toLowerCase().includes(text))
  )
  .forEach(b => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <h3>${b.title}</h3>
      <p>${b.author}</p>
      <small>${b.cat}</small>
      <button class="read-btn">Read Book</button>
    `;

    card.querySelector("button").onclick = () => {
      window.open(b.link, "_blank");
    };

    booksDiv.appendChild(card);
  });
}

search.addEventListener("input", render);