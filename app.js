const products = [
  { name: "انگشتر خط نور", category: "انگشتر", image: "image/products/RING (1).jpg" },
  { name: "انگشتر هلال", category: "انگشتر", image: "RING (2).jpg" },
  { name: "انگشتر مینیمال", category: "انگشتر", image: "RING (3).jpg" },
  { name: "انگشتر آوید", category: "انگشتر", image: "RING (4).jpg" },
  { name: "انگشتر نقش", category: "انگشتر", image: "RING (5).jpg" },
  { name: "گردنبند آفتاب", category: "گردنبند", image: "" },
  { name: "گردنبند ماه", category: "گردنبند", image: "necklace-02.jpg" },
  { name: "گردنبند دایره", category: "گردنبند", image: "necklace-03.jpg" },
  { name: "گردنبند روژ", category: "گردنبند", image: "necklace-04.jpg" },
  { name: "گردنبند ساده", category: "گردنبند", image: "necklace-05.jpg" },
  { name: "دستبند باران", category: "دستبند", image: "bracelet-01.jpg" },
  { name: "دستبند زنجیری", category: "دستبند", image: "bracelet-02.jpg" },
  { name: "دستبند پیچ", category: "دستبند", image: "bracelet-03.jpg" },
  { name: "دستبند آتنا", category: "دستبند", image: "bracelet-04.jpg" },
  { name: "دستبند ظریف", category: "دستبند", image: "bracelet-05.jpg" },
  { name: "گوشواره برگ", category: "گوشواره", image: "earring-01.jpg" },
  { name: "گوشواره مروارید", category: "گوشواره", image: "earring-02.jpg" },
  { name: "گوشواره حلقه‌ای", category: "گوشواره", image: "earring-03.jpg" },
  { name: "گوشواره مهتاب", category: "گوشواره", image: "earring-04.jpg" },
  { name: "گوشواره مینیمال", category: "گوشواره", image: "earring-05.jpg" }
];

const descriptions = [
  "انتخابی ظریف برای استایل‌های روزمره و خاص.",
  "طراحی چشم‌نواز؛ مناسب هدیه و استفاده‌ی روزانه.",
  "جزئیاتی ساده که به‌راحتی با انتخاب‌های دیگر هماهنگ می‌شود.",
  "یک پیشنهاد درخشان برای اضافه‌کردن جلوه‌ای متفاوت به استایل شما.",
  "فرمی دلنشین برای کسانی که طراحی‌های مینیمال را می‌پسندند."
];

const goldFacts = [
  "عیار، نسبت طلای خالص را در یک آلیاژ نشان می‌دهد.",
  "طلای خالص نرم است؛ برای همین در ساخت زیورآلات معمولاً با فلزهای دیگر آلیاژ می‌شود.",
  "رنگ طلا می‌تواند با توجه به فلزهای ترکیب‌شده در آلیاژ متفاوت باشد.",
  "نگهداری جداگانه‌ی زیورآلات می‌تواند از خط‌وخش آن‌ها کم کند.",
  "پاک‌کردن زیورآلات با پارچه‌ی نرم، راهی ساده برای مراقبت روزمره است.",
  "طلا در فرهنگ‌های گوناگون، نمادی از زیبایی و ارزش بوده است."
];

const grid = document.querySelector("#product-grid");
const searchInput = document.querySelector("#search-input");
const emptyMessage = document.querySelector("#empty-message");
let activeCategory = "همه";

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("fa");

  const filteredProducts = products.filter((product) => {
    const categoryMatches =
      activeCategory === "همه" || product.category === activeCategory;
    const searchMatches =
      `${product.name} ${product.category}`.toLocaleLowerCase("fa").includes(query);

    return categoryMatches && searchMatches;
  });

  grid.innerHTML = filteredProducts.map((product) => `
    <article class="product-card">
      <div class="product-image">
        <img
          src="images/products/${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'">
        <span class="product-category">${product.category}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${randomItem(descriptions)}</p>
        <a class="product-link"
           href="https://www.instagram.com/mashahirgold/"
           target="_blank" rel="noopener noreferrer">برای جزئیات پیام دهید ↗</a>
      </div>
    </article>
  `).join("");

  emptyMessage.hidden = filteredProducts.length > 0;
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

document.querySelector("#gold-fact").textContent = randomItem(goldFacts);

function updatePersianClock() {
  const now = new Date();
  const date = new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric"
  }).format(now);

  const time = new Intl.DateTimeFormat("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  }).format(now);

  document.querySelector("#persian-clock").textContent = `${date} · ${time}`;
}

renderProducts();
updatePersianClock();
setInterval(updatePersianClock, 1000);
