function test() {
  const pat = document.getElementById("regexInput").value;
  const flags = document.getElementById("flagsInput").value;
  const text = document.getElementById("testInput").value;
  const status = document.getElementById("regexStatus");
  const mc = document.getElementById("matchCount");
  const hl = document.getElementById("highlightDisplay");
  const ml = document.getElementById("matchesList");
  const gl = document.getElementById("groupsList");
  const mc2 = document.getElementById("matchesCard");
  
  if (!pat) {
    status.innerHTML = "";
    mc.textContent = "";
    hl.textContent = escHtml(text);
    mc2.style.display = "none";
    return;
  }

  let regex;

  try {
    regex = new RegExp(pat, flags);
    status.innerHTML = '<span class="status valid">Valid regex</span>';
  } catch (e) {
    status.innerHTML = `<span class="status invalid">Error: ${e.message}</span>`;
    hl.textContent = escHtml(text);
    mc.textContent = "";
    mc2.style.display = "none";
    return;
  }

  const matches = [
    ...text.matchAll(
      new RegExp(pat, flags.includes("g") ? flags : flags + "g"),
    ),
  ];

  mc.textContent = `${matches.length} match${matches.length !== 1 ? "es" : ""} found`;

  let highlighted = "",
    last = 0;

  matches.forEach((m) => {
    highlighted += escHtml(text.slice(last, m.index));
    highlighted += `<span class="match-hl" title="Match: ${escHtml(m[0])}">${escHtml(m[0])}</span>`;
    last = m.index + m[0].length;
  });

  highlighted += escHtml(text.slice(last));
  hl.innerHTML = highlighted;

  if (matches.length) {
    mc2.style.display = "block";
    ml.innerHTML = matches
      .slice(0, 20)
      .map(
        (m, i) =>
          `
            <div class="match-item">
                <span class="match-idx">${i + 1}</span>
                <span class="match-val">${escHtml(m[0])}</span>
                <span class="match-pos">@${m.index}</span>
            </div>
          `,
      ).join("");

    const groups = matches.flatMap((m) => m.slice(1).filter(Boolean));
    gl.innerHTML =
      groups
        .slice(0, 20)
        .map((g) => `<span class="group-badge">${escHtml(g)}</span>`)
        .join("") ||
      (matches[0] && matches[0].length > 1
        ? '<span style="font-size:11px;color:var(--muted)">No non-empty capture groups</span>'
        : "");
  } else mc2.style.display = "none";
  doReplace();
}

function doReplace() {
  const pat = document.getElementById("regexInput").value;
  const flags = document.getElementById("flagsInput").value;
  const text = document.getElementById("testInput").value;
  const rep = document.getElementById("replaceInput").value;
  const out = document.getElementById("replaceOutput");

  if (!pat || rep === undefined) {
    out.style.display = "none";
    return;
  }

  try {
    const regex = new RegExp(pat, flags.includes("g") ? flags : flags + "g");
    const result = text.replace(regex, rep);
    out.textContent = result;
    out.style.display = "block";
  } catch (e) {
    out.style.display = "none";
  }
}

function setPreset(pat, flags) {
  document.getElementById("regexInput").value = pat;
  document.getElementById("flagsInput").value = flags;
  test();
}

function escHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
test();
