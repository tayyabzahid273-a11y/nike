/* Tayyab's Store — cart + WhatsApp checkout (Phase 2).
   Loaded with defer on index.html, collection.html and lookbook.html.
   All UI is injected from JS after the page parses, so Framer's hydration and
   data-framer-* attributes are never touched. */
(function () {
  "use strict";

  /* guard against a second copy of this script */
  if (window.__tayyabsCartLoaded || document.getElementById("tayyabs-cart-root")) return;
  window.__tayyabsCartLoaded = true;

  var STORAGE_KEY = "tayyabs-cart-v1";
  var WHATSAPP_NUMBER = "923143422692";
  var ORDERS_API = "https://tayyabs-store-orders.tayyabzahid273.workers.dev/api/orders";
  var ORDER_SAVE_TIMEOUT_MS = 8000;

  /* Prices come from here (never from the page), so they cannot drift. */
  var CATALOG = [
    { name: "Air Jordan 12 Retro", price: 149, category: "Footwear" },
    { name: "Tatum 5 Orbit",       price: 149, category: "Footwear" },
    { name: "Luka 5",              price: 149, category: "Footwear" },
    { name: "Tshirt",              price: 199, category: "Tops" },
    { name: "Sweatshirt",          price: 199, category: "Tops" },
    { name: "Sweatshirt Plus",     price: 199, category: "Tops" },
    { name: "Hoodie",              price: 199, category: "Outerwear" },
    { name: "Hoodie Black",        price: 199, category: "Outerwear" }
  ];

  var FOOTWEAR_SIZES = ["UK 7", "UK 8", "UK 9", "UK 10", "UK 11"];
  var APPAREL_SIZES = ["S", "M", "L", "XL"];

  var BY_NAME = {};
  CATALOG.forEach(function (p) { BY_NAME[norm(p.name)] = p; });

  var reduceMotion = false;
  try { reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

  var items = load();
  var els = {};
  var isOpen = false;
  var lastFocus = null;
  var toastTimer = 0;

  /* ------------------------------------------------------------------ utils */

  function norm(s) {
    return String(s == null ? "" : s).replace(/\s+/g, " ").trim().toLowerCase();
  }

  function money(n) {
    return "$" + (Math.round(n * 100) / 100).toFixed(2);
  }

  function sizesFor(product) {
    return product.category === "Footwear" ? FOOTWEAR_SIZES : APPAREL_SIZES;
  }

  function defaultSize(product) {
    return product.category === "Footwear" ? "UK 9" : "M";
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "class") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function totalQty() {
    return items.reduce(function (n, it) { return n + it.qty; }, 0);
  }

  function subtotal() {
    return items.reduce(function (n, it) { return n + it.price * it.qty; }, 0);
  }

  function findItem(name, size) {
    for (var i = 0; i < items.length; i++) {
      if (items[i].name === name && items[i].size === size) return items[i];
    }
    return null;
  }

  /* --------------------------------------------------------------- storage */

  function load() {
    var out = [];
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return out;
      var data = JSON.parse(raw);
      var list = data && Array.isArray(data.items) ? data.items : [];
      list.forEach(function (it) {
        if (!it) return;
        var product = BY_NAME[norm(it.name)];
        if (!product) return;
        var size = typeof it.size === "string" ? it.size.trim() : "";
        if (sizesFor(product).indexOf(size) === -1) return;
        var qty = parseInt(it.qty, 10);
        qty = isNaN(qty) ? 1 : Math.max(1, Math.min(99, qty));
        var image = typeof it.image === "string" && /^(https?:\/\/|\/|assets\/)/.test(it.image) ? it.image : "";
        var existing = null;
        for (var i = 0; i < out.length; i++) {
          if (out[i].name === product.name && out[i].size === size) existing = out[i];
        }
        if (existing) existing.qty = Math.min(99, existing.qty + qty);
        else out.push({ name: product.name, price: product.price, category: product.category, size: size, qty: qty, image: image });
      });
    } catch (e) { return []; }
    return out;
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ v: 1, updated: Date.now(), items: items }));
    } catch (e) { /* private mode / quota — the cart still works on this page */ }
  }

  /* ------------------------------------------------------------ cart logic */

  function addItem(product, size, image) {
    var item = findItem(product.name, size);
    if (item) {
      item.qty = Math.min(99, item.qty + 1);
      if (!item.image && image) item.image = image;
    } else {
      items.push({
        name: product.name,
        price: product.price,
        category: product.category,
        size: size,
        qty: 1,
        image: image || ""
      });
    }
    save();
    render();
    pulseFab();
  }

  function changeQty(name, size, delta) {
    var item = findItem(name, size);
    if (!item) return;
    item.qty = Math.max(1, Math.min(99, item.qty + delta));
    save();
    render();
  }

  function removeItem(name, size) {
    items = items.filter(function (it) { return !(it.name === name && it.size === size); });
    save();
    render();
    toast("Removed " + name + " (" + size + ").");
  }

  /* ------------------------------------------------------------------ shell */

  function buildShell() {
    var root = el("div", { id: "tayyabs-cart-root", class: "tw-root" });

    root.innerHTML =
      '<button type="button" class="tw-fab" id="tw-fab" aria-label="Open cart" aria-haspopup="dialog" aria-expanded="false">' +
        '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
          '<path d="M6 8h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>' +
        '<span class="tw-fab-count" id="tw-fab-count" aria-hidden="true">0</span>' +
      '</button>' +
      '<div class="tw-overlay" id="tw-overlay" hidden></div>' +
      '<aside class="tw-drawer" id="tw-drawer" role="dialog" aria-modal="true" aria-label="Shopping cart" aria-hidden="true" inert>' +
        '<header class="tw-head">' +
          '<h2 class="tw-title">Your cart <span class="tw-title-count" id="tw-title-count"></span></h2>' +
          '<button type="button" class="tw-x" id="tw-close" aria-label="Close cart">' +
            '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19"/></svg>' +
          '</button>' +
        '</header>' +
        '<div class="tw-scroll" id="tw-scroll">' +
          '<p class="tw-empty" id="tw-empty">' +
            '<b>Your cart is empty.</b>' +
            '<span>Pick a size on any product and add it to the cart.</span>' +
            '<a class="tw-empty-link" href="collection.html">Browse the collection</a>' +
          '</p>' +
          '<ul class="tw-items" id="tw-items" aria-label="Cart items"></ul>' +
          '<div class="tw-sum" id="tw-sum" hidden>' +
            '<div class="tw-sum-row"><span>Subtotal</span><b id="tw-subtotal">$0.00</b></div>' +
            '<p class="tw-sum-note">Shipping and payment are arranged on WhatsApp.</p>' +
          '</div>' +
          '<form class="tw-form" id="tw-form" novalidate hidden>' +
            '<h3 class="tw-form-title">Checkout</h3>' +
            '<p class="tw-form-hint">Fill this in and we will open WhatsApp with your order.</p>' +
            '<div class="tw-field">' +
              '<label for="tw-name">Name</label>' +
              '<input id="tw-name" name="name" type="text" autocomplete="name" placeholder="Your full name" aria-describedby="tw-err-name">' +
              '<p class="tw-err" id="tw-err-name" role="alert"></p>' +
            '</div>' +
            '<div class="tw-field">' +
              '<label for="tw-phone">Phone</label>' +
              '<input id="tw-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="03xx xxxxxxx" aria-describedby="tw-err-phone">' +
              '<p class="tw-err" id="tw-err-phone" role="alert"></p>' +
            '</div>' +
            '<div class="tw-field">' +
              '<label for="tw-city">City</label>' +
              '<input id="tw-city" name="city" type="text" autocomplete="address-level2" placeholder="Karachi" aria-describedby="tw-err-city">' +
              '<p class="tw-err" id="tw-err-city" role="alert"></p>' +
            '</div>' +
            '<div class="tw-field">' +
              '<label for="tw-address">Address</label>' +
              '<textarea id="tw-address" name="address" rows="2" autocomplete="street-address" placeholder="House, street, area" aria-describedby="tw-err-address"></textarea>' +
              '<p class="tw-err" id="tw-err-address" role="alert"></p>' +
            '</div>' +
            '<div class="tw-field">' +
              '<label for="tw-notes">Notes <span class="tw-opt">(optional)</span></label>' +
              '<textarea id="tw-notes" name="notes" rows="2" placeholder="Anything we should know?"></textarea>' +
            '</div>' +
            '<button type="submit" class="tw-order" id="tw-order">Order Now</button>' +
            '<p class="tw-safe">Opens WhatsApp with your itemised order — no payment here.</p>' +
          '</form>' +
        '</div>' +
      '</aside>' +
      '<div class="tw-toast" id="tw-toast" role="status" aria-live="polite" hidden>' +
        '<span class="tw-toast-text" id="tw-toast-text"></span>' +
        '<button type="button" class="tw-toast-view" id="tw-toast-view">View Cart</button>' +
      '</div>';

    document.body.appendChild(root);

    els.root = root;
    els.fab = root.querySelector("#tw-fab");
    els.badge = root.querySelector("#tw-fab-count");
    els.overlay = root.querySelector("#tw-overlay");
    els.drawer = root.querySelector("#tw-drawer");
    els.close = root.querySelector("#tw-close");
    els.scroll = root.querySelector("#tw-scroll");
    els.empty = root.querySelector("#tw-empty");
    els.list = root.querySelector("#tw-items");
    els.sum = root.querySelector("#tw-sum");
    els.subtotal = root.querySelector("#tw-subtotal");
    els.titleCount = root.querySelector("#tw-title-count");
    els.form = root.querySelector("#tw-form");
    els.toast = root.querySelector("#tw-toast");
    els.toastText = root.querySelector("#tw-toast-text");
    els.toastView = root.querySelector("#tw-toast-view");
    els.order = root.querySelector("#tw-order");

    els.fab.addEventListener("click", function () { openDrawer(); });
    els.close.addEventListener("click", function () { closeDrawer(); });
    els.overlay.addEventListener("click", function () { closeDrawer(); });
    els.toastView.addEventListener("click", function () {
      hideToast();
      openDrawer();
    });
    els.form.addEventListener("submit", onSubmit);
    els.form.addEventListener("input", function (e) {
      var field = e.target && e.target.id ? e.target.id.replace(/^tw-/, "") : "";
      if (field) setError(field, "");
    });
  }

  /* --------------------------------------------------------------- rendering */

  function render() {
    if (!els.root) return;

    var qty = totalQty();
    var total = subtotal();

    els.badge.textContent = String(qty);
    els.badge.hidden = qty === 0;
    els.fab.classList.toggle("tw-has", qty > 0);
    els.fab.setAttribute("aria-label", qty === 0 ? "Open cart" : "Open cart, " + qty + (qty === 1 ? " item" : " items"));
    els.titleCount.textContent = qty === 0 ? "" : "(" + qty + ")";

    /* sync the header "Open styling bag" badge with the real cart count */
    document.querySelectorAll("[data-cart-count]").forEach(function (badge) {
      badge.textContent = String(qty);
    });

    els.list.textContent = "";
    items.forEach(function (item) {
      els.list.appendChild(itemNode(item));
    });

    var empty = items.length === 0;
    els.empty.hidden = !empty;
    els.list.hidden = empty;
    els.sum.hidden = empty;
    els.form.hidden = empty;
    els.subtotal.textContent = money(total);
  }

  function itemNode(item) {
    var label = item.name + " size " + item.size;

    var thumb = item.image
      ? el("img", { class: "tw-thumb", src: item.image, alt: "", width: "68", height: "85", loading: "lazy", decoding: "async" })
      : el("span", { class: "tw-thumb tw-thumb-empty", "aria-hidden": "true" });

    var dec = el("button", { type: "button", class: "tw-step", "data-act": "dec", "aria-label": "Decrease quantity of " + label, text: "\u2212" });
    var num = el("span", { class: "tw-qty-num", "aria-live": "polite", text: String(item.qty) });
    var inc = el("button", { type: "button", class: "tw-step", "data-act": "inc", "aria-label": "Increase quantity of " + label, text: "+" });
    var rm = el("button", { type: "button", class: "tw-rm", "data-act": "rm", "aria-label": "Remove " + label + " from cart", text: "Remove" });

    var qtyRow = el("div", { class: "tw-qty" }, [dec, num, inc, rm]);

    var meta = el("div", { class: "tw-meta" }, [
      el("p", { class: "tw-name", text: item.name }),
      el("p", { class: "tw-sub", text: "Size " + item.size + " \u00b7 " + money(item.price) + " each" }),
      qtyRow
    ]);

    var line = el("p", { class: "tw-line", text: money(item.price * item.qty) });

    var li = el("li", { class: "tw-item", "data-key": item.name + "::" + item.size }, [thumb, meta, line]);

    li.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("button[data-act]") : null;
      if (!btn) return;
      e.preventDefault();
      e.stopPropagation();
      var act = btn.getAttribute("data-act");
      if (act === "inc") changeQty(item.name, item.size, 1);
      else if (act === "dec") changeQty(item.name, item.size, -1);
      else if (act === "rm") removeItem(item.name, item.size);
    });

    return li;
  }

  function pulseFab() {
    if (!els.fab || reduceMotion) return;
    els.fab.classList.remove("tw-pulse");
    void els.fab.offsetWidth;
    els.fab.classList.add("tw-pulse");
  }

  /* ------------------------------------------------------------ drawer / a11y */

  function openDrawer(opts) {
    opts = opts || {};
    hideToast();
    render();
    if (isOpen && !opts.checkout) return;
    if (!isOpen) lastFocus = document.activeElement;
    isOpen = true;
    els.root.classList.add("tw-on");
    els.drawer.setAttribute("aria-hidden", "false");
    els.drawer.removeAttribute("inert");
    els.overlay.hidden = false;
    els.fab.setAttribute("aria-expanded", "true");
    document.body.classList.add("tw-locked");

    requestAnimationFrame(function () {
      if (opts.checkout && !els.form.hidden) {
        els.scroll.scrollTop = els.scroll.scrollHeight;
        els.form.scrollIntoView({ block: "start", behavior: reduceMotion ? "auto" : "smooth" });
        var first = els.form.querySelector("input, textarea");
        if (first) first.focus({ preventScroll: true });
      } else {
        els.close.focus({ preventScroll: true });
      }
    });
  }

  function closeDrawer() {
    if (!isOpen) return;
    isOpen = false;
    els.root.classList.remove("tw-on");
    els.drawer.setAttribute("aria-hidden", "true");
    els.drawer.setAttribute("inert", "");
    els.overlay.hidden = true;
    els.fab.setAttribute("aria-expanded", "false");
    document.body.classList.remove("tw-locked");
    if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === "function") {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
  }

  function onKeydown(e) {
    if (!isOpen) return;
    if (e.key === "Escape" || e.key === "Esc") {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key !== "Tab") return;
    var focusables = els.drawer.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /* ------------------------------------------------------------------- toast */

  function toast(message) {
    if (!els.toast) return;
    els.toastText.textContent = message;
    els.toast.hidden = false;
    els.toast.classList.add("tw-toast-in");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 5000);
  }

  function hideToast() {
    clearTimeout(toastTimer);
    if (!els.toast) return;
    els.toast.classList.remove("tw-toast-in");
    els.toast.hidden = true;
  }



  /* ---------------------------------------------------------------- checkout */

  var FIELDS = ["name", "phone", "city", "address"];

  function fieldEl(name) { return document.getElementById("tw-" + name); }
  function errorEl(name) { return document.getElementById("tw-err-" + name); }

  function setError(name, message) {
    var input = fieldEl(name);
    var out = errorEl(name);
    if (out) out.textContent = message || "";
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function readForm() {
    return {
      name: (fieldEl("name").value || "").trim(),
      phone: (fieldEl("phone").value || "").trim(),
      city: (fieldEl("city").value || "").trim(),
      address: (fieldEl("address").value || "").trim(),
      notes: (fieldEl("notes").value || "").trim()
    };
  }

  function validate(data) {
    var errors = {};
    if (data.name.length < 2) errors.name = "Enter your full name.";
    var digits = data.phone.replace(/\D/g, "");
    if (digits.length < 10) errors.phone = "Enter a phone number with at least 10 digits.";
    if (data.city.length < 2) errors.city = "Enter your city.";
    if (data.address.length < 6) errors.address = "Enter your full delivery address.";
    return errors;
  }

  function buildMessage(data, orderId) {
    var lines = orderId ? ["Order " + orderId, ""] : ["Hello Tayyab's Store! I would like to place an order.", ""];
    items.forEach(function (item, i) {
      lines.push((i + 1) + ". " + item.name);
      lines.push("   Size: " + item.size + " | Qty: " + item.qty + " | Line total: " + money(item.price * item.qty));
    });
    lines.push("");
    lines.push("Grand total: " + money(subtotal()));
    lines.push("");
    lines.push("Customer details");
    lines.push("Name: " + data.name);
    lines.push("Phone: " + data.phone);
    lines.push("City: " + data.city);
    lines.push("Address: " + data.address);
    if (data.notes) lines.push("Notes: " + data.notes);
    return lines.join("\n");
  }

  function onSubmit(e) {
    e.preventDefault();
    if (!items.length) {
      toast("Your cart is empty. Add a product first.");
      return;
    }

    var data = readForm();
    var errors = validate(data);
    FIELDS.forEach(function (name) { setError(name, errors[name] || ""); });

    var firstBad = FIELDS.filter(function (n) { return errors[n]; })[0];
    if (firstBad) {
      var input = fieldEl(firstBad);
      if (input) {
        input.focus({ preventScroll: true });
        input.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
      }
      return;
    }

    var btn = els.order;
    btn.setAttribute("disabled", "");
    btn.textContent = "Saving order\u2026";

    /* open a blank tab FIRST so popup blockers allow navigation later */
    var waTab = null;
    try { waTab = window.open("", "_blank"); } catch (err) { waTab = null; }

    var body = {
      name: data.name,
      phone: data.phone,
      city: data.city,
      address: data.address,
      notes: data.notes,
      items: items.map(function (it) {
        return { name: it.name, size: it.size, qty: it.qty, price: it.price };
      }),
      total: subtotal()
    };

    var controller = new AbortController();
    var timer = setTimeout(function () { controller.abort(); }, ORDER_SAVE_TIMEOUT_MS);

    function navigateWhatsApp(orderId) {
      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(buildMessage(data, orderId || null));
      if (waTab) {
        try { waTab.location.href = url; waTab.focus(); } catch (err) { waTab = null; }
      }
      if (!waTab) {
        try { window.open(url, "_blank"); } catch (err2) { location.href = url; }
      }
    }

    function finish(saved, orderId) {
      clearTimeout(timer);
      btn.removeAttribute("disabled");
      btn.textContent = "Order Now";

      navigateWhatsApp(saved ? orderId : null);

      if (saved) {
        items = []; save(); render();
        toast("Order saved");
      } else {
        toast("Could not save to server \u2014 opening WhatsApp.");
      }
    }

    fetch(ORDERS_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal
    })
    .then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
      return res.json();
    })
    .then(function (res) {
      var orderId = res && res.order && res.order.id ? res.order.id : null;
      finish(!!orderId, orderId);
    })
    .catch(function (err) {
      finish(false, null);
    });
  }

  /* ------------------------------------------------------- product card UI */

  function productFromCard(card) {
    var nameNode = card.querySelector("b, h3");
    if (!nameNode) return null;
    return BY_NAME[norm(nameNode.textContent)] || null;
  }

  function cardImage(card) {
    var img = card.querySelector("img");
    return img ? (img.getAttribute("src") || "") : "";
  }

  function enhanceCard(card) {
    if (card.getAttribute("data-tw-card") === "1") return;
    var product = productFromCard(card);
    if (!product) return;
    card.setAttribute("data-tw-card", "1");

    /* the cards were placeholder links — stop them jumping to "#" */
    if (card.tagName === "A") {
      card.removeAttribute("href");
      card.removeAttribute("target");
      card.removeAttribute("rel");
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", product.name + ", " + money(product.price));
    }

    /* keep the price line styled now that it is no longer the last child */
    var priceNode = null;
    for (var i = card.children.length - 1; i >= 0; i--) {
      var child = card.children[i];
      if ((child.tagName === "SPAN" || child.tagName === "P") && child.textContent.indexOf("$") !== -1) {
        priceNode = child;
        break;
      }
    }
    if (priceNode) priceNode.classList.add("tw-price");

    var select = el("select", { class: "tw-size", "aria-label": "Size for " + product.name });
    sizesFor(product).forEach(function (size) {
      var opt = el("option", { value: size, text: size });
      if (size === defaultSize(product)) opt.selected = true;
      select.appendChild(opt);
    });

    var addBtn = el("button", {
      type: "button",
      class: "tw-add",
      "aria-label": "Add " + product.name + " to cart",
      text: "Add to Cart"
    });
    var buyBtn = el("button", {
      type: "button",
      class: "tw-buynow",
      "aria-label": "Buy " + product.name + " now",
      text: "Buy Now"
    });

    var ui = el("div", { class: "tw-buy" }, [
      el("div", { class: "tw-size-wrap" }, [select]),
      el("div", { class: "tw-actions" }, [addBtn, buyBtn])
    ]);

    var image = cardImage(card);

    addBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      addItem(product, select.value, image);
      toast("Added to cart: " + product.name + " (" + select.value + ")");
    });

    buyBtn.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      addItem(product, select.value, image);
      openDrawer({ checkout: true });
    });

    /* belt and braces: a click on the card body must never navigate */
    card.addEventListener("click", function (e) {
      if (card.tagName === "A" && !card.hasAttribute("href")) e.preventDefault();
    });

    card.appendChild(ui);
  }

  function enhanceCards() {
    var cards = document.querySelectorAll(".hx-card, .card");
    for (var i = 0; i < cards.length; i++) enhanceCard(cards[i]);
  }

  /* -------------------------------------------------------------------- init */

  function init() {
    buildShell();
    render();
    enhanceCards();
    document.addEventListener("keydown", onKeydown);
    /* Framer can settle late; pick up any card added after us (no-op if none). */
    window.addEventListener("load", enhanceCards);

    /* Header "Open styling bag" button: open the same cart drawer and keep its
       badge in sync with the real cart count (render() updates [data-cart-count]). */
    var headerBag = document.getElementById("open-bag");
    if (headerBag) {
      headerBag.onclick = function (e) {
        e.preventDefault();
        e.stopPropagation();
        var dialog = document.getElementById("bag-dialog");
        if (dialog && typeof dialog.close === "function") dialog.close();
        openDrawer();
      };
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.TayyabsCart = {
    open: function () { openDrawer(); },
    close: closeDrawer,
    add: function (name, size) {
      var product = BY_NAME[norm(name)];
      if (!product) return false;
      var sizes = sizesFor(product);
      addItem(product, sizes.indexOf(size) === -1 ? defaultSize(product) : size, "");
      return true;
    },
    items: function () { return items.slice(); },
    clear: function () { items = []; save(); render(); }
  };
})();
