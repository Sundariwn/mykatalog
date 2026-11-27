(() => {
  "use strict";

  const products = [
    {id:"viscose",name:"Pashmina Viscose",origin:"BAHAN VISCOSE · DAILY COLLECTION",type:"Viscose",weight:"1 pcs",price:45000,notes:"Lembut, ringan, dan memiliki jatuh kain yang nyaman untuk gaya sehari-hari.",image:"https://lozy.id/cdn/shop/files/id-11134207-7ra0p-mbh0zuyl7l52be.jpg?v=1751083474",tag:"SOFT & COMFY",colors:"Almond · Mocca · Black · Sage"},
    {id:"ceruty",name:"Pashmina Ceruty Babydoll",origin:"BAHAN CERUTY · FLOWY COLLECTION",type:"Ceruty",weight:"1 pcs",price:35000,notes:"Tekstur khas dengan tampilan flowy dan ringan untuk kesan anggun.",image:"https://down-id.img.susercontent.com/file/id-11134207-8224t-mgrtiqie96obeb",tag:"LIGHT & FLOWY",colors:"Latte · Milo · Mauve · Black"}
  ];

  const state = {filter:"Semua",query:"",cart:new Map()};
  const $ = (selector) => document.querySelector(selector);
  const grid = $("#productGrid");
  const money = (value) => new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(value);
  let toastTimer;

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
  }

  function renderProducts() {
    grid.replaceChildren();
    const visible = products.filter((product) => {
      const matchesType = state.filter === "Semua" || product.type === state.filter;
      const query = state.query.trim().toLocaleLowerCase("id-ID");
      const matchesQuery = !query || [product.name,product.origin,product.type,product.notes].some((value) => value.toLocaleLowerCase("id-ID").includes(query));
      return matchesType && matchesQuery;
    });

    visible.forEach((product) => {
      const card = document.createElement("article");
      card.className = "product-card";
      const imageWrap = document.createElement("div");
      imageWrap.className = "product-image";
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = `Model mengenakan ${product.name}`;
      image.loading = "lazy";
      image.referrerPolicy = "no-referrer";
      imageWrap.append(image);
      const tag = document.createElement("span");
      tag.className = "product-tag";
      tag.textContent = product.tag;
      imageWrap.append(tag);

      const info = document.createElement("div");
      info.className = "product-info";
      const origin = document.createElement("span");
      origin.className = "product-origin";
      origin.textContent = product.origin;
      const name = document.createElement("h3");
      name.textContent = product.name;
      const notes = document.createElement("p");
      notes.className = "product-notes";
      notes.textContent = product.notes;
      const bottom = document.createElement("div");
      bottom.className = "product-bottom";
      const price = document.createElement("span");
      price.className = "price";
      price.textContent = money(product.price);
      const weight = document.createElement("small");
      weight.textContent = ` / ${product.weight}`;
      price.append(weight);
      const colors = document.createElement("p");
      colors.className = "product-colors";
      colors.textContent = `Warna: ${product.colors}`;
      info.append(colors);
      const add = document.createElement("button");
      add.className = "add-btn";
      add.type = "button";
      add.textContent = state.cart.has(product.id) ? `Ditambahkan (${state.cart.get(product.id)})` : "+ Tambah";
      add.setAttribute("aria-label",`Tambah ${product.name} ke pesanan`);
      add.addEventListener("click",() => addToCart(product.id));
      bottom.append(price,add);
      info.append(origin,name,notes,colors,bottom);
      card.append(imageWrap,info);
      grid.append(card);
    });
    $("#emptyState").hidden = visible.length !== 0;
  }

  function addToCart(id) {
    const current = state.cart.get(id) || 0;
    state.cart.set(id,Math.min(current + 1,99));
    updateCart();
    renderProducts();
    showToast("Pashmina ditambahkan ke pesanan.");
  }

  function updateCart() {
    let count = 0;
    let total = 0;
    state.cart.forEach((qty,id) => {
      const product = products.find((item) => item.id === id);
      if (product) { count += qty; total += qty * product.price; }
    });
    $("#cartCount").textContent = String(count);
    $("#cartTotal").textContent = money(total);
    $("#cartDock").hidden = count === 0;
  }

  function cartItems() {
    return products.filter((product) => state.cart.has(product.id));
  }

  function renderSummary() {
    const summary = $("#orderSummary");
    summary.replaceChildren();
    const items = cartItems();
    items.forEach((product) => {
      const row = document.createElement("div");
      row.className = "summary-row";
      const label = document.createElement("span");
      label.textContent = `${product.name} × ${state.cart.get(product.id)}`;
      const value = document.createElement("strong");
      value.textContent = money(product.price * state.cart.get(product.id));
      row.append(label,value);
      summary.append(row);
    });
    const total = items.reduce((sum,product) => sum + product.price * state.cart.get(product.id),0);
    const totalRow = document.createElement("div");
    totalRow.className = "summary-row summary-total";
    const totalLabel = document.createElement("span");
    totalLabel.textContent = "Total sementara";
    const totalValue = document.createElement("strong");
    totalValue.textContent = money(total);
    totalRow.append(totalLabel,totalValue);
    summary.append(totalRow);
  }

  function openCheckout() {
    if (state.cart.size === 0) {
      showToast("Pilih pashmina terlebih dahulu dari katalog.");
      $("#produk").scrollIntoView({behavior:"smooth"});
      return;
    }
    renderSummary();
    $("#sellerPhone").value = localStorage.getItem("pashminaAtelierSellerPhone") || "";
    $("#checkoutModal").hidden = false;
    document.body.classList.add("modal-open");
    $("#buyerName").focus();
  }

  function closeCheckout() {
    $("#checkoutModal").hidden = true;
    document.body.classList.remove("modal-open");
  }

  function sendWhatsAppOrder() {
    const name = $("#buyerName").value.trim();
    const phone = $("#sellerPhone").value.replace(/\D/g,"");
    if (name.length < 2 || name.length > 60) {
      showToast("Nama pemesan harus diisi (2–60 karakter).");
      $("#buyerName").focus();
      return;
    }
    if (!/^62\d{8,13}$/.test(phone)) {
      showToast("Nomor toko harus diawali 62 dan berisi 10–15 digit.");
      $("#sellerPhone").focus();
      return;
    }
    if (state.cart.size === 0) {
      closeCheckout();
      showToast("Keranjang masih kosong.");
      return;
    }
    localStorage.setItem("pashminaAtelierSellerPhone",phone);
    const lines = cartItems().map((product) => `- ${product.name} (${product.weight}) x${state.cart.get(product.id)} = ${money(product.price * state.cart.get(product.id))}`);
    const total = cartItems().reduce((sum,product) => sum + product.price * state.cart.get(product.id),0);
    const message = [
      "Halo Pashmina Atelier, saya ingin memesan:",
      "",
      ...lines,
      "",
      `Total sementara: ${money(total)}`,
      `Nama: ${name}`,
      "",
      "Mohon info ketersediaan stok dan ongkos kirim. Terima kasih."
    ].join("\n");
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    const opened = window.open(url,"_blank","noopener,noreferrer");
    if (!opened) {
      showToast("Pop-up diblokir. Izinkan pop-up untuk membuka WhatsApp.");
      return;
    }
    closeCheckout();
  }

  $("#searchInput").addEventListener("input",(event) => {
    state.query = event.target.value;
    renderProducts();
  });
  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click",() => {
      state.filter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => item.classList.toggle("active",item === button));
      renderProducts();
    });
  });
  document.querySelectorAll("[data-open-checkout]").forEach((button) => button.addEventListener("click",openCheckout));
  $("#closeModal").addEventListener("click",closeCheckout);
  $("#checkoutModal").addEventListener("click",(event) => {
    if (event.target === $("#checkoutModal")) closeCheckout();
  });
  $("#sendOrder").addEventListener("click",sendWhatsAppOrder);
  $("#menuToggle").addEventListener("click",() => {
    const open = $("#navLinks").classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded",String(open));
    $("#menuToggle").textContent = open ? "×" : "☰";
  });
  $("#navLinks").querySelectorAll("a").forEach((link) => link.addEventListener("click",() => {
    $("#navLinks").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded","false");
    $("#menuToggle").textContent = "☰";
  }));
  document.addEventListener("keydown",(event) => {
    if (event.key === "Escape" && !$("#checkoutModal").hidden) closeCheckout();
  });
  $("#year").textContent = String(new Date().getFullYear());
  renderProducts();
  updateCart();
})();