(() => {
  "use strict";
  // Load editable social accounts from the separate social folder.
  fetch("social/social-links.html")
    .then(response => {
      if (!response.ok) throw new Error("Social links file not found");
      return response.text();
    })
    .then(markup => { $("socialLinksContainer").innerHTML = markup; })
    .catch(() => {
      $("socialLinksContainer").innerHTML =
        '<div class="drawer-section"><h4>Social Media Accounts</h4><p class="social-loading">Could not load social/social-links.html</p></div>';
    });



  const $ = id => document.getElementById(id);
  const themeToggle = $("themeToggle");
  const htmlEl = document.documentElement;

  // Theme preference
  let savedTheme = "dark";
  try { savedTheme = localStorage.getItem("wa_support_theme") || "dark"; } catch (_) {}
  htmlEl.setAttribute("data-theme", savedTheme);
  themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";
  themeToggle.addEventListener("click", () => {
    const next = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", next);
    try { localStorage.setItem("wa_support_theme", next); } catch (_) {}
    themeToggle.textContent = next === "dark" ? "☀️" : "🌙";
  });

  // Drawer
  const sideDrawer = $("sideDrawer"), drawerOverlay = $("drawerOverlay");
  const openMenu = () => { sideDrawer.classList.add("active"); drawerOverlay.classList.add("active"); };
  const closeMenu = () => { sideDrawer.classList.remove("active"); drawerOverlay.classList.remove("active"); };
  $("menuToggle").addEventListener("click", openMenu);
  $("closeDrawer").addEventListener("click", closeMenu);
  drawerOverlay.addEventListener("click", closeMenu);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  // Country list
  const countries = [
    ["Pakistan","+92"],["India","+91"],["United States","+1"],["United Kingdom","+44"],
    ["Italy","+39"],["Saudi Arabia","+966"],["United Arab Emirates","+971"],["Afghanistan","+93"],
    ["Bangladesh","+880"],["Australia","+61"],["Canada","+1"],["Germany","+49"],
    ["France","+33"],["Turkey","+90"],["Malaysia","+60"],["Indonesia","+62"],
    ["Nigeria","+234"],["South Africa","+27"],["China","+86"],["Japan","+81"],
    ["Nepal","+977"],["Sri Lanka","+94"],["Qatar","+974"],["Kuwait","+965"],
    ["Oman","+968"],["Bahrain","+973"],["Egypt","+20"],["Spain","+34"],
    ["Netherlands","+31"],["Sweden","+46"],["Switzerland","+41"],["New Zealand","+64"],
    ["Brazil","+55"],["Mexico","+52"],["Russia","+7"],["Ukraine","+380"],
    ["Kenya","+254"],["Ghana","+233"],["Philippines","+63"],["Singapore","+65"],["Thailand","+66"]
  ];
  const countrySelect = $("country"), countrySearch = $("countrySearch"), countryList = $("countryList");
  countries.forEach(([name, code]) => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = `${name} (${code})`;
    countrySelect.appendChild(option);
    const searchOption = document.createElement("option");
    searchOption.value = `${name} (${code})`;
    countryList.appendChild(searchOption);
  });
  countrySelect.value = "Pakistan";
  countrySearch.value = "Pakistan (+92)";
  countrySearch.addEventListener("input", () => {
    const query = countrySearch.value.toLowerCase().trim();
    const found = countries.find(([name, code]) =>
      name.toLowerCase() === query || code === query ||
      `${name} (${code})`.toLowerCase() === query
    );
    if (found) countrySelect.value = found[0];
  });
  countrySelect.addEventListener("change", () => {
    const found = countries.find(item => item[0] === countrySelect.value);
    if (found) countrySearch.value = `${found[0]} (${found[1]})`;
  });

  // Screenshot upload and previews
  let screenshotFiles = [null, null, null, null];
  const fileInput = $("multiProofInput");
  $("selectProofs").addEventListener("click", () => fileInput.click());
  document.querySelectorAll(".upload-box").forEach(box => {
    box.addEventListener("click", () => fileInput.click());
  });
  fileInput.addEventListener("change", function () {
    const files = Array.from(this.files).filter(file => file.type.startsWith("image/"));
    if (!files.length) return;
    let nextSlot = 0;
    for (const file of files) {
      while (nextSlot < 4 && screenshotFiles[nextSlot] !== null) nextSlot++;
      if (nextSlot >= 4) break;
      screenshotFiles[nextSlot] = file;
      nextSlot++;
    }
    renderPreviews();
    this.value = "";
    if (files.length > 4) alert("Maximum 4 screenshots allowed. Extra files were ignored.");
  });

  function renderPreviews() {
    screenshotFiles.forEach((file, index) => {
      const preview = $("preview" + index);
      const placeholder = $("placeholder" + index);
      const removeButton = $("remove" + index);
      if (preview.dataset.objectUrl) URL.revokeObjectURL(preview.dataset.objectUrl);
      if (file) {
        const objectUrl = URL.createObjectURL(file);
        preview.src = objectUrl;
        preview.dataset.objectUrl = objectUrl;
        preview.style.display = "block";
        placeholder.style.display = "none";
        removeButton.style.display = "flex";
      } else {
        preview.removeAttribute("src");
        delete preview.dataset.objectUrl;
        preview.style.display = "none";
        placeholder.style.display = "block";
        removeButton.style.display = "none";
      }
    });
  }

  screenshotFiles.forEach((_, index) => {
    $("remove" + index).addEventListener("click", event => {
      event.stopPropagation();
      screenshotFiles[index] = null;
      renderPreviews();
    });
  });

  function buildEmailContent() {
    const name = $("name").value.trim();
    const email = $("email").value.trim();
    const phone = $("phone").value.trim();
    const issue = $("issue").value;
    const details = $("details").value.trim();
    const selected = countries.find(item => item[0] === countrySelect.value);
    const fullNumber = `${selected[1]} ${phone}`;
    const uploadedList = screenshotFiles
      .map((file, index) => file ? `Screenshot ${index + 1}: ${file.name}` : null)
      .filter(Boolean);
    const attachmentText = uploadedList.length
      ? `Selected Evidence (${uploadedList.length} screenshots):\\n- ${uploadedList.join("\\n- ")}`
      : "Selected Evidence: No screenshots selected";
    const subject = `Request for Review of My WhatsApp Account - ${fullNumber}`;
    const body = `Hello WhatsApp Support Team,

I am requesting a review of my WhatsApp account.

Full Name: ${name}
Sender Email: ${email}
Country: ${selected[0]}
WhatsApp Number: ${fullNumber}

Issue:
${issue}

Additional Details:
${details || "No additional details provided."}

${attachmentText}

Please review my account and let me know if access can be restored. I will follow WhatsApp's Terms of Service.

Thank you for your assistance.

Regards,
${name}`;
    return { subject, body };
  }

  const recipients = "support@support.whatsapp.com,facebook.android@fb.com";
  $("appealForm").addEventListener("submit", async event => {
    event.preventDefault();
    const { subject, body } = buildEmailContent();
    const files = screenshotFiles.filter(Boolean);
    if (files.length && navigator.canShare && navigator.canShare({ files })) {
      try {
        await navigator.share({
          title: subject,
          text: `To: ${recipients}\\nSubject: ${subject}\\n\\n${body}`,
          files
        });
        return;
      } catch (error) {
        if (error.name === "AbortError") return;
      }
    }
    const mailto = `mailto:${recipients}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    if (files.length) {
      alert("Aapke email app mein text open ho gaya hai. Agar screenshots attach nahi huay to unhein manually attach kar dein.");
    }
  });

  $("gmailButton").addEventListener("click", () => {
    const form = $("appealForm");
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const { subject, body } = buildEmailContent();
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(recipients)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(gmailUrl, "_blank", "noopener");
    if (screenshotFiles.some(Boolean)) {
      alert("Gmail web compose mein screenshots automatically attach nahi hote. Send karne se pehle unhein manually attach kar dein.");
    }
  });
})();
