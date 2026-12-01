const PRODUCTS = [
    { id: 1, name: "Classic Teddy Bear", price: 499, category: "Soft Toys", image: "https://images.unsplash.com/photo-1559454403-b8fb88521f11?auto=format&fit=crop&w=700&q=85", desc: "A soft and cuddly companion." },
    { id: 2, name: "Surprise Gift Box", price: 799, category: "Birthday", image: "https://images.unsplash.com/photo-1513201099705-a9746e1e201f?auto=format&fit=crop&w=700&q=85", desc: "A thoughtful box for a special day." },
    { id: 3, name: "Fresh Flower Bouquet", price: 599, category: "Flowers", image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=700&q=85", desc: "Bright flowers to make someone smile." },
   {
  id: 4,
  name: "Chocolate Hamper",
  price: 699,
  category: "Hampers",
  image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85",
  desc: "A sweet collection for celebrations."
},
    { id: 5, name: "Celebration Cake", price: 899, category: "Birthday", image: "https://images.unsplash.com/photo-1464349153735-7db50ed83c84?auto=format&fit=crop&w=700&q=85", desc: "Make birthdays even sweeter." },
    { id: 6, name: "Love Gift Box", price: 999, category: "Anniversary", image: "https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&w=700&q=85", desc: "A lovely way to celebrate together." },
    { id: 7, name: "Rose Bouquet", price: 449, category: "Flowers", image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?auto=format&fit=crop&w=700&q=85", desc: "Classic roses for every occasion." },
    { id: 8, name: "Memory Keepsake", price: 1199, category: "Anniversary", image: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=700&q=85", desc: "A keepsake for a beautiful memory." },
    { id: 9, name: "Birthday Balloon Bouquet", price: 1299, category: "Birthday", image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=700&q=85", desc: "A colourful surprise to brighten their birthday." },
    { id: 10, name: "Garden Rose Bouquet", price: 799, category: "Flowers", image: "https://images.unsplash.com/photo-1526045478516-99145907023c?auto=format&fit=crop&w=700&q=85", desc: "Fresh blooms to send a little love." },
    { id: 11, name: "Celebration Cupcake Box", price: 549, category: "Birthday", image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=700&q=85", desc: "A sweet treat for sharing and celebrating." },
    { id: 12, name: "Premium Gift Hamper", price: 1499, category: "Hampers", image: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=85", desc: "A beautifully wrapped collection of little surprises." },
    { id: 13, name: "Scented Candle Set", price: 899, category: "Anniversary", image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=85", desc: "Create a cosy atmosphere for a special evening." },
    { id: 14, name: "Ceramic Gift Mug", price: 399, category: "Birthday", image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=85", desc: "A cheerful everyday reminder of someone special." },
    { id: 15, name: "Plush Toy Surprise", price: 699, category: "Soft Toys", image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=85", desc: "A soft and cuddly surprise for all ages." }
];
const STARTER_REVIEWS = [
    { name: "Priya", rating: 5, text: "Beautiful gift ideas and a lovely shopping experience." },
    { name: "Riya", rating: 5, text: "I found a thoughtful birthday gift with ease." },
    { name: "Ananya", rating: 5, text: "Lovely products for special occasions." },
    { name: "Neha", rating: 5, text: "Wonderful personalised gifts. Highly recommended!" },
    { name: "Anjali", rating: 5, text: "Beautiful products and lovely experience." },
    { name: "Kavya", rating: 5, text: "Really loved the gift quality and packaging." },
    { name: "Meera", rating: 5, text: "Excellent gift collection and beautiful packaging!" }
];
const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback } catch { return fallback } };
const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const getCart = () => read("giftoraCart", []);
const getWishlist = () => read("giftoraWishlist", []);
function getCurrentUser() {
    const user = read("giftoraUser", null);
    return user && typeof user.name === "string" && user.name.trim() &&
        typeof user.email === "string" && user.email.trim() ? user : null;
}
function getAuthReturnPath() {
    const returnPath = new URLSearchParams(location.search).get("return");
    return ["products.html", "cart.html", "checkout.html"].includes(returnPath) ? returnPath : "index.html";
}
function getLoginUrl(returnPath, productId) {
    const params = new URLSearchParams({ return: returnPath });
    if (productId) params.set("add", String(productId));
    return `login.html?${params.toString()}`;
}
function continueAfterAuthentication() {
    const params = new URLSearchParams(location.search);
    const productId = Number(params.get("add"));
    if (Number.isInteger(productId) && PRODUCTS.some(product => product.id === productId)) {
        addToCart(productId, false);
    }
    location.href = getAuthReturnPath();
}
function updateAuthLinks() {
    const returnPath = getAuthReturnPath();
    const productId = Number(new URLSearchParams(location.search).get("add"));
    document.querySelectorAll("[data-auth-link]").forEach(link => {
        const href = link.getAttribute("href").split("?")[0];
        const params = new URLSearchParams();
        if (returnPath !== "index.html") params.set("return", returnPath);
        if (Number.isInteger(productId) && PRODUCTS.some(product => product.id === productId)) {
            params.set("add", String(productId));
        }
        link.href = params.toString() ? `${href}?${params.toString()}` : href;
    });
}
function updateHeader() {
    const user = getCurrentUser(), cart = user ? getCart() : [], wish = getWishlist();
    const cc = document.querySelectorAll("[data-cart-count]"), wc = document.querySelectorAll("[data-wish-count]");
    cc.forEach(e => e.textContent = cart.reduce((n, x) => n + x.quantity, 0));
    wc.forEach(e => e.textContent = wish.length);
    document.querySelectorAll("[data-user-label]").forEach(e => {
        e.textContent = user ? `Hi, ${user.name}` : "My Account";
        const navActions = e.closest(".nav-actions");
        if (!navActions) return;
        let logoutButton = navActions.querySelector("[data-logout]");
        if (!logoutButton) {
            logoutButton = document.createElement("button");
            logoutButton.type = "button";
            logoutButton.className = "btn outline";
            logoutButton.dataset.logout = "";
            logoutButton.textContent = "Log out";
            logoutButton.addEventListener("click", logout);
            navActions.append(logoutButton);
        }
        logoutButton.style.display = user ? "inline-block" : "none";
    });
}
function addToCart(id, notify = true) {
    const product = PRODUCTS.find(item => item.id === id);
    if (!product) return;
    if (!getCurrentUser()) {
        location.href = getLoginUrl("products.html", id);
        return;
    }
    const cart = getCart(), item = cart.find(entry => entry.id === id);
    if (item) item.quantity++;
    else cart.push({ ...product, quantity: 1 });
    write("giftoraCart", cart);
    updateHeader();
    if (notify) alert(`${product.name} added to your cart.`);
}
function changeQuantity(id, delta) {
    if (!getCurrentUser()) return;
    let cart = getCart(), item = cart.find(x => x.id === id);
    if (!item) return;
    item.quantity += delta;
    cart = cart.filter(x => x.quantity > 0);
    write("giftoraCart", cart);
    renderCart();
    updateHeader();
}
function toggleWishlist(id) { let list = getWishlist(), p = PRODUCTS.find(x => x.id === id); if (!p) return; list = list.some(x => x.id === id) ? list.filter(x => x.id !== id) : [...list, p]; write("giftoraWishlist", list); renderProducts(); renderWishlist(); updateHeader() }
function productCard(p) { const saved = getWishlist().some(x => x.id === p.id), signedIn = getCurrentUser(); return `<article class="card product-card"><img src="${p.image}" alt="${p.name}" loading="lazy"><h3>${p.name}</h3><p class="muted">${p.category}</p><p class="price">₹${p.price.toLocaleString("en-IN")}</p><p class="muted">${p.desc}</p><div class="product-actions"><button onclick="addToCart(${p.id})">${signedIn ? "Add to Cart" : "Log in to add"}</button><button class="light" onclick="toggleWishlist(${p.id})">${saved ? "♥ Saved" : "♡ Wishlist"}</button></div></article>` }
function renderProducts() {
    const host = document.querySelector("#product-list"); if (!host) return;
    const q = (document.querySelector("#product-search")?.value || "").toLowerCase(), cat = document.querySelector("#category-filter")?.value || "All", sort = document.querySelector("#sort-filter")?.value || "default";
    let list = PRODUCTS.filter(p => (p.name + " " + p.category).toLowerCase().includes(q) && (cat === "All" || p.category === cat));
    if (sort === "low") list.sort((a, b) => a.price - b.price); if (sort === "high") list.sort((a, b) => b.price - a.price);
    host.innerHTML = list.length ? list.map(productCard).join("") : `<div class="empty">No products found. Please try another search.</div>`;
}
function renderCart() {
    const host = document.querySelector("#cart-list"); if (!host) return; const cart = getCart();
    const summary = document.querySelector(".summary");
    if (!getCurrentUser()) {
        if (summary) summary.hidden = true;
        host.innerHTML = '<div class="empty"><div class="emoji">🔒</div><h3>Sign in to view your cart</h3><p>Log in or create an account to see and manage your gifts.</p><br><a class="btn" href="login.html?return=cart.html">Log in</a> <a class="btn outline" href="signup.html?return=cart.html">Create account</a></div>';
        return;
    }
    if (summary) summary.hidden = false;
    if (!cart.length) { host.innerHTML = '<div class="empty"><div class="emoji">🛍️</div><h3>Your cart is empty</h3><p>Find something special for someone you love.</p><br><a class="btn" href="products.html">Explore Gifts</a></div>' }
    else host.innerHTML = cart.map(x => `<div class="cart-item"><img src="${x.image}" alt="${x.name}"><div><strong>${x.name}</strong><p class="muted">₹${x.price.toLocaleString("en-IN")} each</p><div class="qty"><button aria-label="Decrease quantity" onclick="changeQuantity(${x.id},-1)">−</button><strong>${x.quantity}</strong><button aria-label="Increase quantity" onclick="changeQuantity(${x.id},1)">+</button></div></div><strong>₹${(x.price * x.quantity).toLocaleString("en-IN")}</strong></div>`).join("");
    const subtotal = cart.reduce((n, x) => n + x.price * x.quantity, 0), shipping = subtotal ? 0 : 0, total = subtotal + shipping;
    const sub = document.querySelector("#subtotal"), ship = document.querySelector("#shipping"), grand = document.querySelector("#grand-total");
    if (sub) sub.textContent = "₹" + subtotal.toLocaleString("en-IN"); if (ship) ship.textContent = subtotal === 0 ? "₹0" : "FREE"; if (grand) grand.textContent = "₹" + total.toLocaleString("en-IN");
}
function renderWishlist() { const host = document.querySelector("#wishlist-list"); if (!host) return; const list = getWishlist(); host.innerHTML = list.length ? list.map(p => `<article class="card product-card"><img src="${p.image}" alt="${p.name}"><h3>${p.name}</h3><p class="price">₹${p.price.toLocaleString("en-IN")}</p><div class="product-actions"><button onclick="addToCart(${p.id})">Add to Cart</button><button class="light" onclick="toggleWishlist(${p.id})">Remove from Wishlist</button></div></article>`).join("") : '<div class="empty"><div class="emoji">♡</div><h3>Your wishlist is empty</h3><a class="btn" href="products.html">Browse Gifts</a></div>' }
function escapeHTML(value) { return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]) }
function getCustomerReviews() {
    const reviews = read("giftoraReviews", []);
    return Array.isArray(reviews) ? reviews.filter(review =>
        review && typeof review.name === "string" && review.name.trim() &&
        typeof review.text === "string" && review.text.trim() &&
        Number.isInteger(review.rating) && review.rating >= 1 && review.rating <= 5
    ) : [];
}
function renderReviews() {
    const host = document.querySelector("#review-list");
    if (!host) return;
    const submitted = getCustomerReviews();
    const reviews = [...submitted, ...STARTER_REVIEWS];
    const average = reviews.reduce((total, review) => total + review.rating, 0) / reviews.length;
    const rounded = Math.round(average);
    const averageNode = document.querySelector("#review-average");
    const starsNode = document.querySelector("#review-average-stars");
    const countNode = document.querySelector("#review-count");
    if (averageNode) averageNode.textContent = average.toFixed(1);
    if (starsNode) {
        starsNode.textContent = "★".repeat(rounded) + "☆".repeat(5 - rounded);
        starsNode.setAttribute("aria-label", `${average.toFixed(1)} out of 5 stars`);
    }
    if (countNode) countNode.textContent = reviews.length;
    host.innerHTML = reviews.map(review => `<article class="card review-card">
        <p class="review-stars" aria-label="${review.rating} out of 5 stars">${"★".repeat(review.rating)}${"☆".repeat(5 - review.rating)}</p>
        <p class="review-text">${escapeHTML(review.text)}</p>
        <strong>${escapeHTML(review.name)}</strong>
        ${review.date ? `<p class="muted review-date">${escapeHTML(review.date)}</p>` : ""}
    </article>`).join("");
}
function submitReview(e) {
    e.preventDefault();
    const form = e.target;
    const message = document.querySelector("#review-message");
    const name = form.elements.name.value.trim();
    const text = form.elements.review.value.trim();
    const rating = Number(form.elements.rating.value);
    if (!name || !text || !Number.isInteger(rating) || rating < 1 || rating > 5) {
        message.textContent = "Enter your name, select a star rating, and write a review.";
        return;
    }
    const reviews = getCustomerReviews();
    reviews.unshift({ name, text, rating, date: new Date().toLocaleDateString() });
    try {
        write("giftoraReviews", reviews);
    } catch {
        message.textContent = "Your review could not be saved in this browser. Please try again.";
        return;
    }
    form.reset();
    message.textContent = "Thank you! Your review has been added on this browser.";
    renderReviews();
}
function getAccounts(message) {
    try {
        const stored = localStorage.getItem("giftoraAccounts");
        const accounts = stored ? JSON.parse(stored) : {};
        if (!accounts || typeof accounts !== "object" || Array.isArray(accounts)) {
            throw new TypeError("Invalid account data");
        }
        return accounts;
    } catch {
        message.textContent = "Account storage is unavailable or invalid in this browser. Check browser storage settings and try again.";
        return null;
    }
}
function registerAccount(e) {
    e.preventDefault();
    const name = document.querySelector("#name").value.trim();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const pass = document.querySelector("#password").value;
    const confirm = document.querySelector("#confirm-password").value;
    const message = document.querySelector("#form-message");
    if (pass.length < 8) {
        message.textContent = "Use a password with at least 8 characters.";
        return;
    }
    if (pass !== confirm) {
        message.textContent = "Passwords do not match.";
        return;
    }
    const accounts = getAccounts(message);
    if (!accounts) return;
    if (accounts[email]) {
        message.textContent = "An account with this email already exists. Please log in.";
        return;
    }
    accounts[email] = { name, password: pass };
    try {
        write("giftoraAccounts", accounts);
    } catch {
        message.textContent = "Your account could not be saved in this browser. Check browser storage settings and try again.";
        return;
    }
    try {
        write("giftoraUser", { name, email });
    } catch {
        message.textContent = "Your account was created, but automatic sign-in failed. Please log in.";
        return;
    }
    continueAfterAuthentication();
}
function loginAccount(e) {
    e.preventDefault();
    const email = document.querySelector("#email").value.trim().toLowerCase();
    const pass = document.querySelector("#password").value;
    const message = document.querySelector("#form-message");
    const accounts = getAccounts(message);
    if (!accounts) return;
    const account = accounts[email];
    if (!account || account.password !== pass) {
        message.textContent = "Email or password is incorrect.";
        return;
    }
    try {
        write("giftoraUser", { name: account.name, email });
    } catch {
        message.textContent = "You could not be signed in because browser storage is unavailable. Check your browser settings and try again.";
        return;
    }
    continueAfterAuthentication();
}
function logout() {
    try {
        localStorage.removeItem("giftoraUser");
    } catch {
        alert("You could not be signed out because browser storage is unavailable. Check your browser settings and try again.");
        return;
    }
    location.href = "index.html";
}
function protectCheckout() {
    const form = document.querySelector("#checkout-form");
    if (!form || getCurrentUser()) return;
    form.innerHTML = '<div class="empty"><div class="emoji">🔒</div><h3>Sign in to continue to checkout</h3><p>Please log in or create an account before entering delivery details.</p><br><a class="btn" href="login.html?return=checkout.html">Log in</a> <a class="btn outline" href="signup.html?return=checkout.html">Create account</a></div>';
}
function submitOrder(e) { e.preventDefault(); const user = getCurrentUser(); if (!user) { location.href = getLoginUrl("checkout.html"); return } if (!getCart().length) { alert("Your cart is empty."); return } const form = e.target, order = { id: "GT" + Date.now(), customer: user.name, email: user.email, address: form.address.value, city: form.city.value, pincode: form.pincode.value, payment: form.payment.value, items: getCart(), createdAt: new Date().toISOString() }; let orders = read("giftoraOrders", []); orders.push(order); write("giftoraOrders", orders); write("giftoraCart", []); alert("Your order details have been saved. Thank you for shopping with Giftora!"); location.href = "index.html" }
document.addEventListener("DOMContentLoaded", () => { updateHeader(); updateAuthLinks(); renderProducts(); renderCart(); renderWishlist(); renderReviews(); protectCheckout(); const reviewForm = document.querySelector("#review-form"); if (reviewForm) reviewForm.addEventListener("submit", submitReview); const reg = document.querySelector("#register-form"); if (reg) reg.addEventListener("submit", registerAccount); const login = document.querySelector("#login-form"); if (login) login.addEventListener("submit", loginAccount); const search = document.querySelector("#product-search"); if (search) search.addEventListener("input", renderProducts);["category-filter", "sort-filter"].forEach(id => document.querySelector("#" + id)?.addEventListener("change", renderProducts)); const order = document.querySelector("#checkout-form"); if (order) order.addEventListener("submit", submitOrder) });
