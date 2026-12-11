/**
 * Script: SmartSimmer Tab Navigation & Interactive Features
 * Author: Conrad Tran (Student ID: 101411055)
 */

(function () {
  const DISHES = [
    {
      id: "chicken-sandwich",
      title: "Crispy Chicken Sandwich",
      time: 10,
      cost: 5.5,
      popularRank: 1,
      vegan: false,
      allergens: ["wheat", "egg"],
      diets: ["halal"],
      image:
        "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=600&q=80",
      summary: "10 mins • $5.50 • Student Favorite",
      ingredients: [
        "1 crispy chicken breast fillet",
        "1 toasted brioche bun",
        "2 tbsp shredded coleslaw mix",
        "1 tbsp sauce & 3 pickle slices"
      ],
      steps: [
        "Cook the chicken fillet for 7 minutes until golden and hot.",
        "Toast the bun lightly for 1 minute.",
        "Assemble with sauce, pickles, chicken, and slaw."
      ]
    },
    {
      id: "chickpea-stirfry",
      title: "10-Min Garlic Chickpea Bowl",
      time: 8,
      cost: 3.25,
      popularRank: 2,
      vegan: true,
      allergens: ["soy"],
      diets: ["halal", "kosher", "hindu", "buddhist"],
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      summary: "8 mins • $3.25 • Vegan & Budget Pick",
      ingredients: [
        "1 cup canned chickpeas, drained",
        "1 cup spinach & diced bell pepper",
        "1 tbsp soy sauce, garlic powder & olive oil",
        "1 cup quick-cook rice"
      ],
      steps: [
        "Sauté chickpeas and peppers in oil for 5 minutes.",
        "Stir in garlic powder and soy sauce.",
        "Fold in spinach until wilted and serve over rice."
      ]
    },
    {
      id: "veggie-avocado-wrap",
      title: "Mediterranean Avocado Wrap",
      time: 6,
      cost: 4.0,
      popularRank: 3,
      vegan: true,
      allergens: ["wheat"],
      diets: ["halal", "kosher", "hindu", "buddhist"],
      image:
        "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=600&q=80",
      summary: "6 mins • $4.00 • Quick Dorm Meal",
      ingredients: [
        "1 large whole-wheat tortilla",
        "1/2 ripe avocado & lemon juice",
        "Cucumber ribbons, tomatoes & hummus"
      ],
      steps: [
        "Spread hummus and mashed avocado on the tortilla.",
        "Add cucumber and tomatoes across the center.",
        "Roll tightly, slice in half, and serve."
      ]
    },
    {
      id: "egg-fried-rice",
      title: "Quick Scallion Egg Fried Rice",
      time: 9,
      cost: 2.9,
      popularRank: 4,
      vegan: false,
      allergens: ["egg", "soy"],
      diets: ["halal", "kosher", "buddhist"],
      image:
        "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
      summary: "9 mins • $2.90 • Lowest Cost",
      ingredients: [
        "2 large eggs, beaten",
        "1.5 cups cooked rice",
        "Chopped green onions & frozen peas",
        "1 tbsp soy sauce & sesame oil"
      ],
      steps: [
        "Scramble eggs in a hot oiled pan for 1 minute.",
        "Add rice, peas, and soy sauce; stir-fry 5 minutes.",
        "Top with green onions and sesame oil."
      ]
    },
    {
      id: "salmon-rice-bowl",
      title: "Spicy Teriyaki Salmon Bowl",
      time: 10,
      cost: 6.75,
      popularRank: 5,
      vegan: false,
      allergens: ["fish", "soy"],
      diets: ["halal", "kosher"],
      image:
        "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
      summary: "10 mins • $6.75 • High Protein",
      ingredients: [
        "1 salmon fillet",
        "1 tbsp teriyaki glaze",
        "1 cup steamed rice & sliced cucumber"
      ],
      steps: [
        "Brush salmon with glaze and cook 4 minutes per side.",
        "Serve over warm rice with cucumber slices."
      ]
    }
  ];

  const GROCERY_DEALS = [
    {
      id: "carleton-store",
      store: "Carleton Store",
      offer: "Save $10 on eating Buffet",
      distance: 0.4,
      x: 242,
      y: 162
    },
    {
      id: "glebe-market",
      store: "Glebe Fresh Market",
      offer: "Save $4 on Milk & Whole Wheat Bread",
      distance: 1.5,
      x: 270,
      y: 108
    },
    {
      id: "billings-bridge",
      store: "Billings Bridge Grocery",
      offer: "Save $7 on Chicken Breast Family Pack",
      distance: 1.8,
      x: 295,
      y: 238
    },
    {
      id: "bank-street",
      store: "Bank Street Produce Co-op",
      offer: "Save $5 on Fresh Veggie & Berry Bundle",
      distance: 3.4,
      x: 345,
      y: 145
    },
    {
      id: "rideau-superstore",
      store: "Rideau Value Superstore",
      offer: "Save $12 when spending $50 on Pantry Staples",
      distance: 4.6,
      x: 375,
      y: 78
    }
  ];

  const savedDishIds = new Set(["chicken-sandwich"]);
  let showOnlySaved = false;
  let currentRadiusKm = 1.0;

  // Cent-based Money Tracker state for accurate decimal math
  let budgetLimitCents = 25000;   // $250.00
  let groceriesSpentCents = 9800; // $98.00
  let diningSpentCents = 4450;    // $44.50

  function formatCents(cents) {
    return "$" + (cents / 100).toFixed(2);
  }

  function showPage(pageName) {
    if (!pageName) return;
    const views = document.querySelectorAll(".page-view");
    const target =
      document.getElementById("view-" + pageName) || document.getElementById("view-404");

    views.forEach((v) => v.classList.remove("active"));
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-link").forEach((link) => {
      link.classList.toggle("active-nav", link.getAttribute("data-page") === pageName);
    });

    const menu = document.getElementById("groceryDropdownMenu");
    const btn = document.getElementById("groceryDropdownBtn");
    if (menu) menu.classList.remove("open");
    if (btn) btn.setAttribute("aria-expanded", "false");

    if (pageName === "dishes") renderDishes();
    if (pageName === "grocery") renderDeals();
    if (pageName === "money-tracker") updateMoneyTrackerUI();
  }

  function renderDishes(searchQuery = "") {
    const grid = document.getElementById("dishGrid");
    if (!grid) return;

    const emptyMsg = document.getElementById("noDishesMessage");
    const sortSelect = document.getElementById("dishSortSelect");
    const savedCount = document.getElementById("savedCount");
    const savedIcon = document.getElementById("savedHeartIcon");
    const savedBtn = document.getElementById("toggleSavedBtn");

    const veganCb = document.querySelector(".dish-filter[value='vegan']");
    const veganOnly = Boolean(veganCb && veganCb.checked);
    const excludedAllergies = Array.from(
      document.querySelectorAll(".allergy-filter:checked")
    ).map((el) => el.value);
    const requiredDiets = Array.from(
      document.querySelectorAll(".diet-filter:checked")
    ).map((el) => el.value);

    const list = DISHES.filter((dish) => {
      if (veganOnly && !dish.vegan) return false;
      if (excludedAllergies.some((a) => dish.allergens.includes(a))) return false;
      if (requiredDiets.some((d) => !dish.diets.includes(d))) return false;
      if (showOnlySaved && !savedDishIds.has(dish.id)) return false;
      if (searchQuery && !dish.title.toLowerCase().includes(searchQuery)) return false;
      return true;
    });

    const sortVal = sortSelect ? sortSelect.value : "popular";
    if (sortVal === "fastest") list.sort((a, b) => a.time - b.time);
    else if (sortVal === "lowest-cost") list.sort((a, b) => a.cost - b.cost);
    else list.sort((a, b) => a.popularRank - b.popularRank);

    if (savedCount) savedCount.textContent = String(savedDishIds.size);
    if (savedIcon) savedIcon.textContent = showOnlySaved ? "♥" : "♡";
    if (savedBtn) savedBtn.setAttribute("aria-pressed", String(showOnlySaved));
    if (emptyMsg) emptyMsg.hidden = list.length > 0;

    grid.innerHTML = "";
    list.forEach((dish) => {
      const isSaved = savedDishIds.has(dish.id);
      const card = document.createElement("article");
      card.className = "dish-card";
      card.setAttribute("role", "listitem");
      card.innerHTML = `
        <button type="button" class="dish-card-img-btn" data-open-dish="${dish.id}" aria-label="Open ${dish.title}">
          <img src="${dish.image}" alt="${dish.title}" class="dish-card-img" />
        </button>
        <div class="dish-card-body">
          <button type="button" class="dish-card-title-btn" data-open-dish="${dish.id}">
            ${dish.title}
          </button>
          <p class="dish-card-sub">${dish.summary}</p>
          <div class="dish-card-actions">
            <button type="button" class="heart-toggle-btn ${isSaved ? "saved" : ""}" data-toggle-save="${dish.id}">
              ${isSaved ? "♥ Saved" : "♡ Save"}
            </button>
          </div>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function openDishDetail(dishId) {
    const dish = DISHES.find((d) => d.id === dishId);
    if (!dish) return;

    const heroImg = document.getElementById("detailHeroImg");
    const secImg = document.getElementById("detailSecondaryImg");
    const titleEl = document.getElementById("detailDishTitle");
    const metaEl = document.getElementById("detailDishMeta");
    const ingEl = document.getElementById("detailIngredientsList");
    const stepsEl = document.getElementById("detailStepsList");
    const saveBtn = document.getElementById("detailSaveBtn");

    if (heroImg) {
      heroImg.src = dish.image;
      heroImg.alt = dish.title;
    }
    if (secImg) {
      secImg.src = dish.image;
      secImg.alt = dish.title;
    }
    if (titleEl) titleEl.textContent = dish.title;
    if (metaEl) metaEl.textContent = dish.summary;
    if (ingEl) ingEl.innerHTML = dish.ingredients.map((x) => "<li>" + x + "</li>").join("");
    if (stepsEl) stepsEl.innerHTML = dish.steps.map((x) => "<li>" + x + "</li>").join("");

    if (saveBtn) {
      saveBtn.textContent = savedDishIds.has(dish.id)
        ? "Saved to Favorites ♥"
        : "Save to Favorites ♡";
      saveBtn.onclick = () => {
        if (savedDishIds.has(dish.id)) savedDishIds.delete(dish.id);
        else savedDishIds.add(dish.id);
        saveBtn.textContent = savedDishIds.has(dish.id)
          ? "Saved to Favorites ♥"
          : "Save to Favorites ♡";
        renderDishes();
      };
    }

    showPage("dish-detail");
  }

  function setRadiusKm(rawValue) {
    const parsed = parseFloat(rawValue);
    if (Number.isFinite(parsed)) {
      currentRadiusKm = Math.min(5, Math.max(0.5, Number(parsed.toFixed(1))));
    }
    renderDeals();
  }

  function renderDeals() {
    const dealsList = document.getElementById("groceryDealsList");
    const pinsGroup = document.getElementById("mapDealPinsGroup");
    const radiusSlider = document.getElementById("radiusSlider");
    const radiusValueText = document.getElementById("radiusValueText");
    const radiusLabel = document.getElementById("dealRadiusLabel");
    const circle = document.getElementById("mapRadiusCircle");

    if (radiusSlider && document.activeElement !== radiusSlider) {
      radiusSlider.value = String(currentRadiusKm);
    }
    if (radiusValueText) radiusValueText.textContent = currentRadiusKm + " km";
    if (radiusLabel) radiusLabel.textContent = currentRadiusKm + "km";

    if (circle) {
      const svgRadius = 65 + currentRadiusKm * 20;
      circle.setAttribute("r", svgRadius.toFixed(1));
      circle.setAttribute("fill", "#4285F4");
      circle.setAttribute("fill-opacity", "0.18");
    }

    const matches = GROCERY_DEALS.filter((d) => d.distance <= currentRadiusKm);

    if (pinsGroup) {
      pinsGroup.innerHTML = matches
        .map(
          (d, index) => `
          <g class="map-deal-pin" data-deal-id="${d.id}">
            <circle cx="${d.x}" cy="${d.y}" r="10" fill="#EA4335" stroke="#FFFFFF" stroke-width="2" />
            <text x="${d.x}" y="${d.y + 4}" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="bold">
              ${index + 1}
            </text>
          </g>
        `
        )
        .join("");
    }

    if (!dealsList) return;

    if (matches.length === 0) {
      dealsList.innerHTML = `<li class="deal-item">No grocery deals within ${currentRadiusKm}km. Slide right to expand!</li>`;
      return;
    }

    dealsList.innerHTML = matches
      .map(
        (d, index) => `
        <li class="deal-item" data-deal-id="${d.id}">
          <strong>${index + 1}. ${d.store}</strong> - ${d.offer.replace(/(\$\d+)/, "<strong>$1</strong>")}<br />
          <span>-${d.distance}km away</span>
        </li>
      `
      )
      .join("");
  }

  function updateMoneyTrackerUI() {
    const totalCents = groceriesSpentCents + diningSpentCents;
    const remainingCents = budgetLimitCents - totalCents;

    const topAmt = document.getElementById("trackerSpentDisplay");
    const botAmt = document.getElementById("trackerLimitDisplay");
    const remText = document.getElementById("trackerRemainingText");
    const totalOut = document.getElementById("breakdownTotal");
    const grocOut = document.getElementById("breakdownGroceries");
    const dineOut = document.getElementById("breakdownDining");
    const budgetInput = document.getElementById("budgetLimitInput");

    if (topAmt) topAmt.textContent = formatCents(totalCents);
    if (botAmt) botAmt.textContent = formatCents(budgetLimitCents);
    if (totalOut) totalOut.textContent = formatCents(totalCents);
    if (grocOut) grocOut.textContent = formatCents(groceriesSpentCents);
    if (dineOut) dineOut.textContent = formatCents(diningSpentCents);

    if (budgetInput && document.activeElement !== budgetInput) {
      budgetInput.value = (budgetLimitCents / 100).toFixed(2);
    }

    if (remText) {
      if (remainingCents >= 0) {
        remText.textContent = formatCents(remainingCents) + " left in budget";
        remText.classList.remove("over-budget");
      } else {
        remText.textContent = formatCents(Math.abs(remainingCents)) + " over budget";
        remText.classList.add("over-budget");
      }
    }
  }

  function initApp() {
    document.addEventListener("click", (e) => {
      const pageEl = e.target.closest("[data-page]");
      if (pageEl) {
        e.preventDefault();
        showPage(pageEl.getAttribute("data-page"));
        return;
      }

      const openDishEl = e.target.closest("[data-open-dish]");
      if (openDishEl) {
        openDishDetail(openDishEl.getAttribute("data-open-dish"));
        return;
      }

      const saveDishEl = e.target.closest("[data-toggle-save]");
      if (saveDishEl) {
        const id = saveDishEl.getAttribute("data-toggle-save");
        if (savedDishIds.has(id)) savedDishIds.delete(id);
        else savedDishIds.add(id);
        renderDishes();
        return;
      }

      const tabBtn = e.target.closest(".profile-tab-btn");
      if (tabBtn) {
        document.querySelectorAll(".profile-tab-btn").forEach((b) => b.classList.remove("active"));
        tabBtn.classList.add("active");
        const targetSub = "subtab-" + tabBtn.getAttribute("data-subtab");
        document.querySelectorAll(".profile-subtab").forEach((panel) => {
          panel.classList.toggle("active", panel.id === targetSub);
        });
        return;
      }

      if (!e.target.closest("#groceryDropdownWrapper")) {
        const menu = document.getElementById("groceryDropdownMenu");
        const btn = document.getElementById("groceryDropdownBtn");
        if (menu) menu.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });

    const dropdownBtn = document.getElementById("groceryDropdownBtn");
    if (dropdownBtn) {
      dropdownBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        const menu = document.getElementById("groceryDropdownMenu");
        if (!menu) return;
        const open = menu.classList.toggle("open");
        dropdownBtn.setAttribute("aria-expanded", String(open));
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const menu = document.getElementById("groceryDropdownMenu");
        const btn = document.getElementById("groceryDropdownBtn");
        if (menu) menu.classList.remove("open");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    });

    const searchForm = document.getElementById("headerSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("siteSearchInput");
        const q = input ? input.value.trim().toLowerCase() : "";
        if (!q) return;
        if (q.includes("deal") || q.includes("grocery") || q.includes("store")) showPage("grocery");
        else if (q.includes("money") || q.includes("budget")) showPage("money-tracker");
        else if (q.includes("404")) showPage("404");
        else {
          showPage("dishes");
          renderDishes(q);
        }
      });
    }

    const backBtn = document.getElementById("backToDishesBtn");
    if (backBtn) backBtn.addEventListener("click", () => showPage("dishes"));

    const resetCb = document.getElementById("filterResetCheckbox");
    if (resetCb) {
      resetCb.addEventListener("change", () => {
        if (!resetCb.checked) return;
        document
          .querySelectorAll(".dish-filter, .allergy-filter, .diet-filter")
          .forEach((cb) => (cb.checked = false));
        showOnlySaved = false;
        setTimeout(() => {
          resetCb.checked = false;
        }, 200);
        renderDishes();
      });
    }

    document
      .querySelectorAll(".dish-filter, .allergy-filter, .diet-filter")
      .forEach((cb) => cb.addEventListener("change", () => renderDishes()));

    const sortSel = document.getElementById("dishSortSelect");
    if (sortSel) sortSel.addEventListener("change", () => renderDishes());

    const savedBtn = document.getElementById("toggleSavedBtn");
    if (savedBtn) {
      savedBtn.addEventListener("click", () => {
        showOnlySaved = !showOnlySaved;
        renderDishes();
      });
    }

    const radiusSlider = document.getElementById("radiusSlider");
    if (radiusSlider) {
      radiusSlider.addEventListener("input", () => setRadiusKm(radiusSlider.value));
    }

    const expandBtn = document.getElementById("expandRadiusBtn");
    if (expandBtn) {
      expandBtn.addEventListener("click", () => {
        if (currentRadiusKm < 2) setRadiusKm(2);
        else if (currentRadiusKm < 5) setRadiusKm(5);
        else setRadiusKm(1);
      });
    }

    const setBudgetForm = document.getElementById("setBudgetForm");
    if (setBudgetForm) {
      setBudgetForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.getElementById("budgetLimitInput");
        const val = input ? parseFloat(input.value) : NaN;
        if (!Number.isFinite(val) || val <= 0) return;

        budgetLimitCents = Math.round(val * 100);
        if (input) input.value = (budgetLimitCents / 100).toFixed(2);
        updateMoneyTrackerUI();
      });
    }

    const expForm = document.getElementById("addExpenseForm");
    if (expForm) {
      expForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const cat = document.getElementById("expenseCategory");
        const amt = document.getElementById("expenseAmount");
        const val = amt ? parseFloat(amt.value) : NaN;
        if (!Number.isFinite(val) || val <= 0) return;

        const cents = Math.round(val * 100);
        if (cat && cat.value === "groceries") groceriesSpentCents += cents;
        else diningSpentCents += cents;

        if (amt) amt.value = "";
        updateMoneyTrackerUI();
      });
    }

    const profForm = document.getElementById("editProfileForm");
    const profStatus = document.getElementById("profileFormStatus");
    if (profForm) {
      profForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const em = document.getElementById("profileEmail");
        const cem = document.getElementById("profileConfirmEmail");
        const pw = document.getElementById("profilePassword");
        const cpw = document.getElementById("profileConfirmPassword");
        [em, cem, pw, cpw].forEach((el) => el && el.classList.remove("input-error"));

        if (!em.value.includes("@") || em.value !== cem.value) {
          em.classList.add("input-error");
          cem.classList.add("input-error");
          if (profStatus) profStatus.textContent = "Please make sure both emails match.";
          return;
        }
        const strongPw = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;
        if (!strongPw.test(pw.value) || pw.value !== cpw.value) {
          pw.classList.add("input-error");
          cpw.classList.add("input-error");
          if (profStatus) {
            profStatus.textContent =
              "Password must match and include 8+ chars, 1 number, and 1 symbol.";
          }
          return;
        }
        if (profStatus) profStatus.textContent = "Profile changes saved successfully!";
      });
    }

    const cancelProf = document.getElementById("cancelProfileBtn");
    if (cancelProf && profForm) {
      cancelProf.addEventListener("click", () => {
        profForm.reset();
        if (profStatus) profStatus.textContent = "Edits discarded.";
      });
    }

    const bmiForm = document.getElementById("bmiForm");
    if (bmiForm) {
      bmiForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const ft = parseFloat(document.getElementById("bmiHeight").value);
        const lbs = parseFloat(document.getElementById("bmiWeight").value);
        const out = document.getElementById("bmiResultOutput");
        if (!ft || !lbs || !out) return;
        const bmi = ((lbs / (ft * 12 * ft * 12)) * 703).toFixed(1);
        const cals = Math.round(lbs * 14.5);
        out.innerHTML = `Estimated BMI: <strong>${bmi}</strong> • Suggested daily target: <strong>${cals.toLocaleString()} kcal</strong>`;
      });
    }

    const fbForm = document.getElementById("feedbackForm");
    const fbBox = document.getElementById("feedbackTextarea");
    const fbStatus = document.getElementById("feedbackStatus");

    const discardFb = document.getElementById("discardFeedbackBtn");
    if (discardFb && fbBox) {
      discardFb.addEventListener("click", () => {
        fbBox.value = "";
        if (fbStatus) fbStatus.textContent = "Draft discarded.";
      });
    }

    if (fbForm && fbBox) {
      fbForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!fbBox.value.trim()) return;
        if (fbStatus) fbStatus.textContent = "Thank you! Your feedback has been submitted.";
        fbBox.value = "";
      });
    }

    renderDishes();
    renderDeals();
    updateMoneyTrackerUI();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initApp);
  } else {
    initApp();
  }
})();