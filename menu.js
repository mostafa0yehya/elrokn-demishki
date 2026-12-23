// Edit names and prices here. Prices are in EGP, copied from the printed menu.
const MEATS = ["فراخ", "لحم", "ميكس"];
const SIZES = ["وسط", "كبير", "فرنساوي", "إكسترا"];

// Item: [name, price, note, photo]. Note and photo are optional; use "" to skip a note.
// With options, price is a list in the same order.
const MENU = [
  {
    id: "shawarma-sandwiches",
    title: "ساندوتشات الشاورما",
    sizes: SIZES,
    items: [
      [
        "شاورما فراخ",
        [75, 100, 130, 130],
        "",
        "./images/shawarma-sandwiches-1.webp",
      ],
      [
        "شاورما لحم",
        [90, 120, 150, 150],
        "",
        "./images/shawarma-sandwiches-2.webp",
      ],
      [
        "شاورما ميكس",
        [90, 120, 150, 150],
        "",
        "./images/shawarma-sandwiches-3.webp",
      ],
      [
        "إضافة موتزريلا أو بطاطس",
        20,
        "",
        "./images/shawarma-sandwiches-4.webp",
      ],
    ],
  },
  {
    id: "shawarma-meals",
    title: "وجبات الشاورما",
    note: "مع بطاطس وكول سلو ومخلل وثومية",
    choose: MEATS,
    items: [
      [
        "عربي 7 قطع",
        [150, 160, 160],
        "",
        "./images/shawarma-meals-1.webp",
      ],
      [
        "عربي 12 قطعة",
        [220, 250, 235],
        "",
        "./images/shawarma-meals-2.webp",
      ],
      [
        "بوكس شاورما 14 قطعة",
        [250, 270, 260],
        "",
        "./images/shawarma-meals-3.webp",
      ],
      [
        "بوكس شاورما 21 قطعة",
        [350, 380, 360],
        "",
        "./images/shawarma-meals-4.webp",
      ],
      [
        "بوكس شاورما 28 قطعة",
        [460, 530, 480],
        "",
        "./images/shawarma-meals-5.webp",
      ],
      [
        "بوكس شاورما 35 قطعة",
        [550, 615, 600],
        "",
        "./images/shawarma-meals-6.webp",
      ],
      [
        "فتة شاورما",
        [150, 160, 155],
        "ثومية ومخلل",
        "./images/shawarma-meals-7.webp",
      ],
      [
        "فتة شاورما ميني",
        [115, 125, 120],
        "ثومية ومخلل",
        "./images/shawarma-meals-8.webp",
      ],
      [
        "طبق شاورما",
        [225, 270, 250],
        "",
        "./images/shawarma-meals-9.webp",
      ],
      [
        "نصف كيلو شاورما",
        [500, 600, 550],
        "",
        "./images/shawarma-meals-10.webp",
      ],
    ],
  },
  {
    id: "grilled",
    title: "دجاج مكنة",
    note: "مع أرز وبطاطس ومخلل وثومية وعيش",
    items: [
      ["نصف دجاجة على المكنة", 250, "", "./images/grilled-1.webp"],
      ["ربع دجاجة على المكنة ورك", 165, "", "./images/grilled-2.webp"],
      ["ربع دجاجة على المكنة صدر", 190, "", "./images/grilled-3.webp"],
      ["دبل ورك", 225, "", "./images/grilled-4.webp"],
      [
        "فرخة سادة",
        400,
        "مع مخلل وثومية وعيش بس",
        "./images/grilled-5.webp",
      ],
      [
        "نصف فرخة سادة",
        200,
        "مع مخلل وثومية وعيش بس",
        "./images/grilled-6.webp",
      ],
    ],
  },
  {
    id: "broasted",
    title: "دجاج بروستد",
    note: "مع أرز وبطاطس وكول سلو ومخلل وثومية وثومية سبايسي وعيش",
    items: [
      ["نصف دجاجة 4 قطع بروستد", 250, "", "./images/broasted-1.webp"],
      ["وجبة 3 دبوس", 225, "", "./images/broasted-2.webp"],
      ["وجبة 2 قطعة صدر", 200, "", "./images/broasted-3.webp"],
      ["وجبة 2 قطعة ورك", 175, "", "./images/broasted-4.webp"],
      ["وجبة دبل ورك 4 قطع", 240, "", "./images/broasted-5.webp"],
    ],
  },
  {
    id: "mix",
    title: "وجبات الميكس",
    note: "مع أرز وبطاطس وعيش وثومية ومخلل",
    items: [
      [
        "وجبة الأكيل",
        225,
        "قطعتين بروستد + قطعة كريسبي",
        "./images/mix-1.webp",
      ],
      [
        "وجبة الملوك",
        235,
        "قطعتين بروستد + 5 قطع شاورما فراخ",
        "./images/mix-2.webp",
      ],
      [
        "وجبة السلطان",
        225,
        "ربع فرخة ورك + قطعة كريسبي",
        "./images/mix-3.webp",
      ],
      [
        "وجبة المزجانجي",
        235,
        "ربع فرخة ورك + 5 قطع شاورما",
        "./images/mix-4.webp",
      ],
    ],
  },
  {
    id: "western-sandwiches",
    title: "ساندوتشات الغربي",
    items: [
      ["كريسبي", 110, "", "./images/western-sandwiches-1.webp"],
      ["شيش طاووق", 110, "", "./images/western-sandwiches-2.webp"],
      ["اسكالوب", 110, "", "./images/western-sandwiches-3.webp"],
      ["زنجر", 110, "", "./images/western-sandwiches-4.webp"],
      ["فاهيتا", 110, "", "./images/western-sandwiches-5.webp"],
      ["مكسيكي", 110, "", "./images/western-sandwiches-6.webp"],
      [
        "بطاطس بالعيش السوري",
        50,
        "",
        "./images/western-sandwiches-7.webp",
      ],
      ["بطاطس موتزريلا", 65, "", "./images/western-sandwiches-8.webp"],
      ["بطاطس فرنساوي", 65, "", "./images/western-sandwiches-9.webp"],
    ],
  },
  {
    id: "western-meals",
    title: "وجبات الغربي",
    note: "مع بطاطس وأرز وكول سلو ومخلل وثومية وعيش",
    items: [
      ["وجبة فرانشيسكو", 220, "", "./images/western-meals-1.webp"],
      ["وجبة كريسبي بانيه", 220, "", "./images/western-meals-2.webp"],
      ["وجبة اسكالوب بانيه", 220, "", "./images/western-meals-3.webp"],
      ["وجبة مكسيكي دجاج", 220, "", "./images/western-meals-4.webp"],
      ["وجبة فاهيتا دجاج", 220, "", "./images/western-meals-5.webp"],
      ["زنجر 2 قطعة", 165, "", "./images/western-meals-6.webp"],
      ["زنجر 3 قطع", 190, "", "./images/western-meals-7.webp"],
      ["زنجر 4 قطع", 220, "", "./images/western-meals-8.webp"],
      ["كريسبي 2 قطعة", 170, "", "./images/western-meals-9.webp"],
      ["كريسبي 3 قطع", 190, "", "./images/western-meals-10.webp"],
      ["اسكالوب 2 قطعة", 165, "", "./images/western-meals-11.webp"],
      ["اسكالوب 3 قطع", 190, "", "./images/western-meals-12.webp"],
    ],
  },
  {
    id: "fatta",
    title: "فتة غربي",
    items: [
      ["فتة كريسبي", 150, "", "./images/fatta-1.webp"],
      ["فتة فاهيتا", 150, "", "./images/fatta-2.webp"],
      ["فتة مكسيكي", 150, "", "./images/fatta-3.webp"],
      ["فتة اسكالوب", 150, "", "./images/fatta-4.webp"],
      ["فتة شيش طاووق", 150, "", "./images/fatta-5.webp"],
      ["فتة ميني شيش", 115, "", "./images/fatta-6.webp"],
      ["فتة ميني كريسبي", 115, "", "./images/fatta-7.webp"],
      ["فتة ميني فاهيتا", 115, "", "./images/fatta-8.webp"],
      ["فتة ميني مكسيكي", 115, "", "./images/fatta-9.webp"],
    ],
  },
  {
    id: "sides",
    title: "المقبلات",
    items: [
      ["فنجان ثومية", 10, "", "./images/sides-1.webp"],
      ["علبة ثومية", 25, "", "./images/sides-2.webp"],
      ["علبة ثومية سبايسي", 25, "", "./images/sides-3.webp"],
      ["علبة كول سلو", 35, "", "./images/sides-4.webp"],
      ["علبة بطاطس", 50, "", "./images/sides-5.webp"],
      ["طبق رز", 35, "", "./images/sides-6.webp"],
      ["طبق مخلل", 10, "", "./images/sides-7.webp"],
      ["رغيف عيش سوري", 5, "", "./images/sides-8.webp"],
      ["طبق عيش محمص", 15, "", "./images/sides-9.webp"],
    ],
  },
];

{
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [
    ...root.querySelectorAll(selector),
  ];
  const money = (n) => `${n} جنيه`;

  const order = new Map(); // "section/item/option" or "offer/number" -> quantity
  const picked = {}; // section or item id -> chosen option index

  // Offer cards join the same cart: name and price are read from the card itself
  const offers = $$(".offer-card").map((card) => ({
    button: $(".offer-card__button", card),
    title: $("h3", card).textContent.trim(),
    option: "",
    price: parseFloat($(".offer-card__price strong", card).textContent),
  }));

  const parse = (key) => {
    const [sectionId, i, option] = key.split("/");
    if (sectionId === "offer") return offers[i];
    const section = MENU.find((s) => s.id === sectionId);
    const [name, price] = section.items[i];
    const options = section.sizes || section.choose;
    return Array.isArray(price)
      ? { title: name, option: options[option], price: price[option] }
      : { title: name, option: "", price };
  };

  const qty = (key = "") => `
    <div class="menu-qty" data-key="${key}">
      <button type="button" data-step="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16" /></svg><span>أضف</span></button>
      <output></output>
      <button type="button" data-step="-1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16" /></svg></button>
    </div>`;

  const options = (group, labels, prices) =>
    labels
      .map(
        (label, i) =>
          `<button type="button" data-pick="${group}" data-option="${i}" aria-pressed="${i === 0}">${label}${prices ? `<span>${prices[i]}</span>` : ""}</button>`,
      )
      .join("");

  const itemRow = (section, [name, price, note, photo], i) => {
    const id = `${section.id}/${i}`;
    const sized = section.sizes && Array.isArray(price);
    return `
      <li class="menu-item${sized ? " menu-item--sized" : ""}${photo ? " menu-item--photo" : ""}" data-item="${id}">
        ${photo ? `<img src="${photo}" alt="" width="400" height="300" loading="lazy" />` : ""}
        <div class="menu-item__text">
          <h4>${name}</h4>
          ${note ? `<p>${note}</p>` : ""}
          <div class="menu-price"></div>
        </div>
        ${sized ? `<div class="menu-options" role="group" aria-label="حجم ${name}">${options(id, section.sizes, price)}</div>` : ""}
        ${qty()}
      </li>`;
  };

  $("#menuTabs").innerHTML = MENU.map(
    (s) => `<a href="#${s.id}">${s.title}</a>`,
  ).join("");
  $("#menuBody").innerHTML = MENU.map(
    (s) => `
      <section class="menu-section" id="${s.id}">
        <div class="menu-section__head">
          <div><h3>${s.title}</h3>${s.note ? `<p>${s.note}</p>` : ""}</div>
          ${s.image ? `<img src="${s.image}" alt="" width="92" height="92" />` : ""}
        </div>
        ${s.choose ? `<div class="menu-options menu-options--section" role="group" aria-label="نوع ${s.title}">${options(s.id, s.choose)}</div>` : ""}
        <ul class="menu-list${s.sizes ? " menu-list--sized" : ""}">${s.items.map((item, i) => itemRow(s, item, i)).join("")}</ul>
      </section>`,
  ).join("");

  // Show the right price, quantity and key on every row
  const refresh = () => {
    for (const row of $$("[data-item]")) {
      const id = row.dataset.item;
      const option = picked[id] ?? picked[id.split("/")[0]] ?? 0;
      const key = `${id}/${option}`;
      $(".menu-qty", row).dataset.key = key;
      $(".menu-price", row).textContent = money(parse(key).price);
    }
    for (const box of $$(".menu-qty")) {
      const { title, option } = parse(box.dataset.key);
      const count = order.get(box.dataset.key) || 0;
      box.classList.toggle("is-on", count > 0);
      $("output", box).textContent = count;
      $('[data-step="1"]', box).ariaLabel = `أضف ${title} ${option}`;
      $('[data-step="-1"]', box).ariaLabel = `قلّل ${title} ${option}`;
    }
    let count = 0;
    let total = 0;
    for (const [key, n] of order) {
      count += n;
      total += n * parse(key).price;
    }
    setCartCount(count); // from script.js
    offers.forEach((offer, i) => {
      const n = order.get(`offer/${i}`);
      offer.button.textContent = n ? `+ أضف (${n})` : "+ أضف";
    });
    $("#menuBar").hidden = count === 0;
    $("#menuBarCount").textContent = `شوف السلة (${count})`;
    $("#menuBarTotal").textContent = $("#cartTotal").textContent = money(total);
  };

  const drawSheet = () => {
    $("#cartList").innerHTML =
      [...order.keys()]
        .map((key) => {
          const { title, option, price } = parse(key);
          return `
            <li class="menu-item">
              <div class="menu-item__text"><h4>${title}${option ? ` - ${option}` : ""}</h4><div class="menu-price">${money(price)}</div></div>
              ${qty(key)}
            </li>`;
        })
        .join("") ||
      `<li class="menu-sheet__empty">لسه ما أضفتش حاجة. دوس أضف على أي صنف.</li>`;
  };

  const sheet = $("#cart");
  const openSheet = (event) => {
    event.preventDefault();
    drawSheet();
    refresh();
    sheet.showModal();
  };
  $("#menuBar").addEventListener("click", openSheet);
  $(".cart-btn").addEventListener("click", openSheet);
  $("#cartClose").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (event) => {
    if (event.target === sheet) sheet.close();
  });

  offers.forEach((offer, i) => {
    offer.button.addEventListener("click", () => {
      const key = `offer/${i}`;
      order.set(key, (order.get(key) || 0) + 1);
      refresh();
    });
  });

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".menu button");
    if (!button) return;

    if (button.dataset.pick) {
      picked[button.dataset.pick] = Number(button.dataset.option);
      for (const b of button.parentElement.children)
        b.ariaPressed = String(b === button);
      refresh();
    }

    if (button.dataset.step) {
      const box = button.parentElement;
      const key = box.dataset.key;
      const count = (order.get(key) || 0) + Number(button.dataset.step);
      if (count > 0) order.set(key, count);
      else order.delete(key);
      if (count === 0 && sheet.open) {
        drawSheet();
        $("#cartClose").focus();
      }
      refresh();
      if (count === 0 && !sheet.open) $('[data-step="1"]', box).focus();
    }
  });

  // Highlight the category on screen and keep its tab in view
  const tabs = $("#menuTabs");
  let current = null;
  const spy = () => {
    const line = tabs.getBoundingClientRect().bottom + 60;
    const sections = $$(".menu-section");
    const active =
      sections.findLast((s) => s.getBoundingClientRect().top <= line) ||
      sections[0];
    if (active.id === current) return;
    current = active.id;
    for (const tab of tabs.children) {
      const on = tab.hash === `#${current}`;
      tab.toggleAttribute("aria-current", on);
      if (on) {
        const t = tab.getBoundingClientRect();
        const box = tabs.getBoundingClientRect();
        tabs.scrollBy({
          left: t.left + t.width / 2 - (box.left + box.width / 2),
        });
      }
    }
  };
  addEventListener("scroll", spy, { passive: true });

  refresh();
  spy();
}
