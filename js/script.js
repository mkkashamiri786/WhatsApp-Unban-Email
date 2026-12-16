(() => {
  "use strict";
  const $ = id => document.getElementById(id);
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let recipients = [];
  let screenshotFiles = [null, null, null, null];

  fetch("social/social-links.html").then(r => {
    if (!r.ok) throw new Error("Social links not found");
    return r.text();
  }).then(html => { $("socialLinksContainer").innerHTML = html; })
    .catch(() => { $("socialLinksContainer").textContent = "Social links load nahi huay."; });

  const recipientsReady = fetch("emails/email-addresses.txt").then(r => {
    if (!r.ok) throw new Error("Email address list not found");
    return r.text();
  }).then(text => {
    recipients = [...new Set(text.split(/\r?\n/).map(x => x.trim())
      .filter(x => x && !x.startsWith("#") && emailPattern.test(x)))];
    const recipientList = $("recipientList");
    if (recipientList) recipientList.textContent = recipients.length ? recipients.join(", ") : "No recipient emails configured.";
    return recipients;
  }).catch(err => {
    $("recipientList").textContent = "Email list load nahi hui. emails/email-addresses.txt check karein.";
    console.error(err);
    return [];
  });

  // Theme and navigation
  const htmlEl = document.documentElement, themeToggle = $("themeToggle");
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
  const sideDrawer = $("sideDrawer"), drawerOverlay = $("drawerOverlay");
  const openMenu = () => { sideDrawer.classList.add("active"); drawerOverlay.classList.add("active"); };
  const closeMenu = () => { sideDrawer.classList.remove("active"); drawerOverlay.classList.remove("active"); };
  $("menuToggle").addEventListener("click", openMenu);
  // Allow the user to set a personal photo in the circular header avatar.
  const profilePhotoInput = $("profilePhotoInput"), profilePhotoPreview = $("profilePhotoPreview");
  try {
    const savedPhoto = localStorage.getItem("wa_support_profile_photo");
    if (savedPhoto) profilePhotoPreview.src = savedPhoto;
  } catch (_) {}
  profilePhotoInput.addEventListener("change", () => {
    const file = profilePhotoInput.files && profilePhotoInput.files[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      profilePhotoPreview.src = reader.result;
      try { localStorage.setItem("wa_support_profile_photo", reader.result); } catch (_) {}
    };
    reader.readAsDataURL(file);
  });
  $("closeDrawer").addEventListener("click", closeMenu);
  drawerOverlay.addEventListener("click", closeMenu);
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });

  // Country and calling code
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
  countries.forEach(([name]) => {
    const option = document.createElement("option");
    option.value = name; option.textContent = name; $("country").appendChild(option);
  });
  $("country").value = "Pakistan";
  function getCountry() { return countries.find(c => c[0] === $("country").value) || countries[0]; }
  function updateCountryCode() { $("countryCode").textContent = getCountry()[1].replace("+", ""); }
  updateCountryCode();
  $("country").addEventListener("change", updateCountryCode);

  // Screenshot picker
  const fileInput = $("multiProofInput");
  $("selectProofs").addEventListener("click", () => fileInput.click());
  document.querySelectorAll(".upload-box").forEach(box => box.addEventListener("click", () => fileInput.click()));
  fileInput.addEventListener("change", function () {
    const files = Array.from(this.files).filter(f => f.type.startsWith("image/"));
    let slot = 0;
    for (const file of files) {
      while (slot < 4 && screenshotFiles[slot]) slot++;
      if (slot >= 4) break;
      screenshotFiles[slot++] = file;
    }
    renderPreviews(); this.value = "";
    if (files.length > 4) alert("Maximum 4 screenshots allowed. Extra files ignored.");
  });
  function renderPreviews() {
    screenshotFiles.forEach((file, i) => {
      const img = $("preview" + i), placeholder = $("placeholder" + i), remove = $("remove" + i);
      if (img.dataset.objectUrl) URL.revokeObjectURL(img.dataset.objectUrl);
      if (file) {
        const url = URL.createObjectURL(file); img.src = url; img.dataset.objectUrl = url;
        img.style.display = "block"; placeholder.style.display = "none"; remove.style.display = "flex";
      } else {
        img.removeAttribute("src"); delete img.dataset.objectUrl;
        img.style.display = "none"; placeholder.style.display = "block"; remove.style.display = "none";
      }
    });
  }
  screenshotFiles.forEach((_, i) => $("remove" + i).addEventListener("click", e => {
    e.stopPropagation(); screenshotFiles[i] = null; renderPreviews();
  }));

  // Auto / Manual tabs
  function setMode(mode) {
    const auto = mode === "auto";
    $("autoModePanel").hidden = !auto;
    $("manualModePanel").hidden = auto;
    $("autoModeTab").classList.toggle("active", auto);
    $("manualModeTab").classList.toggle("active", !auto);
  }
  $("autoModeTab").addEventListener("click", () => setMode("auto"));
  $("manualModeTab").addEventListener("click", () => setMode("manual"));

  function getFormData() {
    const country = getCountry();
    const phone = $("phone").value.trim();
    return {
      name: $("name").value.trim(),
      email: $("email").value.trim(),
      country: country[0],
      number: `${country[1]} ${phone}`.trim(),
      details: $("issue") ? $("issue").value : "No additional details provided."
    };
  }
  function applyTemplate() {
    const template = window.EMAIL_TEMPLATES[$("emailTemplate").value];
    if (!template) return;
    const data = getFormData();
    const fill = value => value.replace(/\{(name|email|number|country|details)\}/g,
      (_, key) => data[key] || "");
    $("templateDescription").textContent = template.description;
    $("autoSubject").value = fill(template.subject);
    $("autoBody").value = fill(template.body);
  }
  const templates = window.EMAIL_TEMPLATES || {};
  Object.entries(templates).forEach(([key, template]) => {
    const option = document.createElement("option");
    option.value = key; option.textContent = template.name;
    $("emailTemplate").appendChild(option);
  });
  $("emailTemplate").addEventListener("change", applyTemplate);
  ["name","email","phone","country","issue"].forEach(id => $(id).addEventListener("input", () => {
    if ($("autoModePanel").hidden === false) applyTemplate();
  }));
  $("country").addEventListener("change", applyTemplate);
  applyTemplate();

  function parseRecipients(raw) {
    return [...new Set(raw.split(/[,\n;]/).map(x => x.trim()).filter(x => emailPattern.test(x)))];
  }
  function openMail(to, subject, body, useGmail) {
    const list = parseRecipients(to);
    if (!list.length) { alert("Kam az kam ek valid recipient email add karein."); return; }
    const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (useGmail) {
      window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(list.join(","))}&${query}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${list.join(",")}?${query}`;
    }
    if (screenshotFiles.some(Boolean)) {
      alert("Email compose open ho rahi hai. Screenshots email mein manually attach kar dein, kyun ke mailto/Gmail compose local files ko automatically attach nahi kar sakte.");
    }
  }

  $("autoSendButton").addEventListener("click", async () => {
    await recipientsReady;
    if (!$("appealForm").checkValidity()) { $("appealForm").reportValidity(); return; }
    if (!$("confirm").checked) { $("confirm").focus(); alert("Pehle details ki accuracy confirm karein."); return; }
    openMail(recipients.join(","), $("autoSubject").value, $("autoBody").value, false);
  });
  $("autoGmailButton").addEventListener("click", async () => {
    await recipientsReady;
    if (!$("appealForm").checkValidity()) { $("appealForm").reportValidity(); return; }
    if (!$("confirm").checked) { $("confirm").focus(); alert("Pehle details ki accuracy confirm karein."); return; }
    openMail(recipients.join(","), $("autoSubject").value, $("autoBody").value, true);
  });
  function sendManualAppeal(useGmail) {
    const problem = $("details").value.trim();
    if (!problem) { $("details").focus(); alert("Pehle Explain Your Problem mein apna masla likhein."); return; }
    const data = getFormData();
    const message = `Hello WhatsApp Support Team,

I am requesting a review of my WhatsApp account.

Name: ${data.name}
Email: ${data.email}
WhatsApp Number: ${data.number}

My problem:
${problem}

Please review my account and let me know the appropriate steps. I can provide any required verification.

Thank you,
${data.name}`;
    openMail(recipients.join(","), "WhatsApp Account Support Request", message, useGmail);
  }
  $("manualSendButton").addEventListener("click", async () => {
    await recipientsReady;
    if (!$("appealForm").checkValidity()) { $("appealForm").reportValidity(); return; }
    sendManualAppeal(false);
  });
  $("manualGmailButton").addEventListener("click", async () => {
    await recipientsReady;
    if (!$("appealForm").checkValidity()) { $("appealForm").reportValidity(); return; }
    sendManualAppeal(true);
  });
})();
