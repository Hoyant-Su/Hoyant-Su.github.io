(function () {
  "use strict";

  const DATA = JSON.parse(document.getElementById("portal-data").textContent);

  const state = {
    validationTab: "backtest",
    liveQuarter: DATA.live.quarters[DATA.live.quarters.length - 1] || "2026-Q4",
    liveQuery: "",
    liveSort: "whitespace_score",
    liveZeroOnly: true,
    liveShowAll: false,
    frontierIdx: 0,
    epoch: 4,
    selectedNodeId: "ALL",
    selectedLiftIdx: null,
    paperQuery: "",
    selectedPaperId: null,
    showSplits: false,
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------------- Future Survey Forecasts (Primary Spotlight) ---------------- */
  function renderForecasts() {
    const container = document.getElementById("forecast-content");
    const allRows = (DATA.live.slices[state.liveQuarter] || []).slice();
    const zeroRows = allRows.filter((r) => r.covering_surveys === 0);
    zeroRows.sort((a, b) => b.whitespace_score - a.whitespace_score);

    const topCards = zeroRows.slice(0, 6).map((r, idx) => {
      const anchors = r.anchor_titles
        .slice(0, 2)
        .map((t) => `<div>&bull; ${esc(t)}</div>`)
        .join("");
      return `<div class="forecast-card">
        <div>
          <div class="forecast-rank">
            <span class="tag tag-sand">0 Existing Surveys</span>
            <span class="num" style="font-weight:700;color:#2e6f62;">#${idx + 1} &middot; WS ${r.whitespace_score.toFixed(1)}</span>
          </div>
          <div class="forecast-title" style="margin-top:8px;">${esc(r.title)}</div>
          <div class="forecast-scope" style="margin-top:5px;">${esc(r.scope)}</div>
        </div>
        <div>
          <div class="forecast-metrics">
            <span><b>${r.size}</b> recent papers</span>
            <span>Accel. <b style="color:#2e6f62;">${r.acceleration.toFixed(2)}&times;</b></span>
          </div>
          <div class="forecast-anchors" style="margin-top:6px;">
            <div style="font-size:11px;font-family:monospace;color:#6b7280;margin-bottom:3px;">KEY ANCHOR PAPERS</div>
            ${anchors}
          </div>
        </div>
      </div>`;
    }).join("");

    const q = state.liveQuery.trim().toLowerCase();
    const filtered = allRows.filter((r) => {
      if (state.liveZeroOnly && r.covering_surveys !== 0) return false;
      if (!q) return true;
      return (
        r.title.toLowerCase().includes(q) ||
        r.auto_label.toLowerCase().includes(q) ||
        r.scope.toLowerCase().includes(q) ||
        r.anchor_titles.some((t) => t.toLowerCase().includes(q))
      );
    });
    filtered.sort((a, b) => (b[state.liveSort] || 0) - (a[state.liveSort] || 0));

    const quarterOpts = DATA.live.quarters
      .map(
        (qt) =>
          `<option value="${esc(qt)}" ${qt === state.liveQuarter ? "selected" : ""}>Forecast Slice: ${esc(qt)}</option>`
      )
      .join("");

    const visibleRows = state.liveShowAll || q ? filtered : filtered.slice(0, 8);
    const bodyRows = visibleRows
      .map((r, idx) => {
        const anchors = r.anchor_titles
          .slice(0, 2)
          .map((t) => `<div style="font-size:12px;color:#4b5563;margin-top:2px;">&bull; ${esc(t)}</div>`)
          .join("");
        const covBadge =
          r.covering_surveys === 0
            ? `<span class="tag tag-sand">0 surveys (White Space)</span>`
            : `<span class="tag">${r.covering_surveys} surveys</span>`;
        return `<tr>
          <td class="num">${idx + 1}</td>
          <td>
            <div style="font-weight:600;color:#111827;">${esc(r.title)}</div>
            <div style="font-size:12.5px;color:#6b7280;margin-top:2px;">${esc(r.scope)}</div>
            ${anchors}
          </td>
          <td class="num">${r.size}</td>
          <td class="num">${r.acceleration.toFixed(2)}&times;</td>
          <td>${covBadge}</td>
          <td class="num"><strong style="color:#2e6f62;">${r.whitespace_score.toFixed(2)}</strong></td>
        </tr>`;
      })
      .join("");

    container.innerHTML = `
      <div class="forecast-grid">${topCards}</div>
      <div class="toolbar">
        <select id="live-quarter-sel" class="select">${quarterOpts}</select>
        <input id="live-search" class="input" type="text" placeholder="Search forecasted survey topics or anchor papers..." value="${esc(state.liveQuery)}" />
        <select id="live-sort-sel" class="select">
          <option value="whitespace_score" ${state.liveSort === "whitespace_score" ? "selected" : ""}>Sort: White-Space Score</option>
          <option value="acceleration" ${state.liveSort === "acceleration" ? "selected" : ""}>Sort: Acceleration</option>
          <option value="size" ${state.liveSort === "size" ? "selected" : ""}>Sort: Cluster Size</option>
        </select>
        <label class="check-pill">
          <input id="live-zero-only" type="checkbox" ${state.liveZeroOnly ? "checked" : ""} />
          <span>Zero-Survey White Space Only (${zeroRows.length})</span>
        </label>
        <span class="tag tag-sage">${filtered.length} shown</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Forecasted Survey Direction &amp; Anchor Papers</th>
              <th>Papers</th>
              <th>Accel.</th>
              <th>Survey Supply</th>
              <th>WS Score</th>
            </tr>
          </thead>
          <tbody>${bodyRows || '<tr><td colspan="6" style="text-align:center;color:#6b7280;">No matching clusters.</td></tr>'}</tbody>
        </table>
      </div>
      ${
        !q && filtered.length > 8
          ? `<div style="margin-top:10px;text-align:center;"><button id="live-toggle-all" class="btn btn-sm" type="button">${
              state.liveShowAll ? "Show top 8 directions" : `Show all ${filtered.length} directions`
            }</button></div>`
          : ""
      }
    `;

    const toggleAllBtn = document.getElementById("live-toggle-all");
    if (toggleAllBtn) {
      toggleAllBtn.addEventListener("click", () => {
        state.liveShowAll = !state.liveShowAll;
        renderForecasts();
      });
    }
    document.getElementById("live-quarter-sel").addEventListener("change", (e) => {
      state.liveQuarter = e.target.value;
      renderForecasts();
    });
    document.getElementById("live-sort-sel").addEventListener("change", (e) => {
      state.liveSort = e.target.value;
      renderForecasts();
    });
    document.getElementById("live-zero-only").addEventListener("change", (e) => {
      state.liveZeroOnly = e.target.checked;
      renderForecasts();
    });
    const inp = document.getElementById("live-search");
    inp.addEventListener("input", (e) => {
      state.liveQuery = e.target.value;
      renderForecasts();
      const next = document.getElementById("live-search");
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    });
  }

  /* ---------------- Historical Validation Section ---------------- */
  function renderValidation() {
    document.querySelectorAll("[data-val-tab]").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.valTab === state.validationTab);
    });
    const container = document.getElementById("validation-content");
    if (state.validationTab === "backtest") {
      renderBacktest(container);
    } else {
      renderCitationAudit(container);
    }
  }

  function renderBacktest(container) {
    const rows = DATA.backtest.waves
      .map(
        (w) => `<tr>
          <td><strong>${esc(w.wave_label)}</strong><div style="font-size:12px;color:#6b7280;">Cluster: ${esc(w.detected_cluster_label)} (n=${w.detected_cluster_size})</div></td>
          <td class="num"><span class="tag tag-sage">${esc(w.detected_at)}</span></td>
          <td class="num">${esc(w.first_landmark_survey)}</td>
          <td class="num">${esc(w.survey_wave_date)}</td>
          <td class="num"><strong style="color:#2e6f62;">+${w.lead_months_vs_first_survey} mo</strong> / +${w.lead_months_vs_wave} mo</td>
          <td class="num">${w.covering_surveys_at_detection}</td>
          <td style="font-size:12.5px;color:#374151;">${esc(w.top_anchor_at_detection)}</td>
        </tr>`
      )
      .join("");

    container.innerHTML = `
      <div class="toolbar">
        <span class="tag tag-sage">Zero-Prior Rolling Backtest: ${DATA.backtest.total_works.toLocaleString()} linked works</span>
        <span class="tag">${DATA.backtest.total_surveys.toLocaleString()} surveys audited</span>
        <span style="font-size:12.5px;color:#6b7280;">Every wave detected before the main survey wave without predefined category labels.</span>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Historical Landmark Wave</th>
              <th>Detected</th>
              <th>1st Survey</th>
              <th>Survey Wave</th>
              <th>Lead (1st / Wave)</th>
              <th>Surveys @ Det.</th>
              <th>Top Anchor at Detection</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderCitationAudit(container) {
    const months = DATA.macro.citation_lag_by_month || [];
    const maxW = 920;
    const h = 240;
    const padL = 52;
    const padR = 24;
    const padT = 22;
    const padB = 42;
    const plotW = maxW - padL - padR;
    const plotH = h - padT - padB;
    const barW = Math.max(18, plotW / Math.max(months.length, 1) - 12);

    const bars = months
      .map((m, i) => {
        const x = padL + i * (plotW / months.length) + 6;
        const pct = (m.zero_cited_frac || 0) * 100;
        const bh = (pct / 100) * plotH;
        const y = padT + plotH - bh;
        return `
          <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="3" fill="#5ba897" opacity="0.86"></rect>
          <text x="${(x + barW / 2).toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#111827">${pct.toFixed(0)}%</text>
          <text x="${(x + barW / 2).toFixed(1)}" y="${(h - 16).toFixed(1)}" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#6b7280">${esc(m.month)}</text>
        `;
      })
      .join("");

    const gridLines = [0, 25, 50, 75, 100]
      .map((v) => {
        const y = padT + plotH - (v / 100) * plotH;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${maxW - padR}" y2="${y.toFixed(1)}" stroke="#e5e7eb" stroke-dasharray="3,3"></line>
          <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="10.5" font-family="monospace" fill="#6b7280">${v}%</text>
        `;
      })
      .join("");

    container.innerHTML = `
      <div class="chart-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <div>
            <strong style="font-size:14.5px;">Zero-Citation Blindness Across ${DATA.macro.total_papers.toLocaleString()} OpenAlex AI Papers (Dec 2025 &ndash; Nov 2026)</strong>
            <div style="font-size:12.5px;color:#6b7280;">Fraction of newly published AI papers with zero recorded citations by publication month, motivating citation-independent bibliographic coupling.</div>
          </div>
          <span class="tag tag-sage">Peak: 76.7% zero-cited at frontier</span>
        </div>
        <svg viewBox="0 0 ${maxW} ${h}" style="width:100%;height:auto;display:block;">
          ${gridLines}
          ${bars}
        </svg>
      </div>
    `;
  }

  /* ---------------- Genealogy Explorer ---------------- */
  function getFrontier() {
    return DATA.frontiers[state.frontierIdx];
  }

  function resolveNodeAtEpoch(frontier, leafId, epoch) {
    let cur = frontier.nodes[leafId];
    while (cur && cur.created_epoch > epoch && cur.parent_id) {
      cur = frontier.nodes[cur.parent_id];
    }
    return cur ? cur.node_id : frontier.root_id;
  }

  function renderGenealogy() {
    const f = getFrontier();
    document.querySelectorAll("[data-frontier-idx]").forEach((btn) => {
      btn.classList.toggle("active", Number(btn.dataset.frontierIdx) === state.frontierIdx);
    });

    const visiblePapers = Object.values(f.papers).filter((p) => p.added_epoch <= state.epoch);
    const nodeCounts = {};
    visiblePapers.forEach((p) => {
      const nid = resolveNodeAtEpoch(f, p.leaf_id, state.epoch);
      nodeCounts[nid] = (nodeCounts[nid] || 0) + 1;
      let cur = f.nodes[nid];
      while (cur && cur.parent_id && cur.parent_id !== f.root_id) {
        nodeCounts[cur.parent_id] = (nodeCounts[cur.parent_id] || 0) + 1;
        cur = f.nodes[cur.parent_id];
      }
    });

    const epMetric =
      (f.metrics_history || []).find((m) => m.epoch === state.epoch) ||
      (f.metrics_history || [])[f.metrics_history.length - 1] ||
      {};

    const activeLeaves = Object.values(f.nodes).filter((n) => {
      if (n.node_id === f.root_id || n.created_epoch > state.epoch) return false;
      const activeChildren = (n.children_ids || []).filter(
        (cid) => f.nodes[cid] && f.nodes[cid].created_epoch <= state.epoch
      );
      return activeChildren.length === 0;
    });

    const splitsAtOrBefore = f.split_events.filter((s) => s.epoch <= state.epoch);
    const accSplits = splitsAtOrBefore.filter((s) => s.accepted).length;
    const rejSplits = splitsAtOrBefore.filter((s) => !s.accepted).length;

    document.getElementById("epoch-label").textContent = `Epoch ${state.epoch} / 4`;
    document.getElementById("epoch-slider").value = String(state.epoch);
    document.getElementById("epoch-kpis").innerHTML = `
      <span>Papers: <b>${visiblePapers.length} / 48</b></span>
      <span>Active Leaves: <b>${activeLeaves.length}</b></span>
      <span>Stability: <b>${Number(epMetric.tree_edit_stability || 1).toFixed(3)}</b></span>
      <span>Verbatim Grounded: <b>${((epMetric.provenance_grounding_rate || 1) * 100).toFixed(1)}%</b></span>
      <span>Gated Splits: <b>${accSplits} accepted / ${rejSplits} rejected</b></span>
    `;

    // Split audit drawer
    const splitBox = document.getElementById("split-audit-box");
    const splitsBtn = document.getElementById("toggle-splits-btn");
    splitsBtn.textContent = state.showSplits
      ? "Hide Gated Split Log"
      : `Inspect Gated Split Log (${splitsAtOrBefore.length})`;
    if (state.showSplits) {
      splitBox.style.display = "block";
      const srows = splitsAtOrBefore
        .map(
          (s) => `<tr>
            <td class="num">E${s.epoch}</td>
            <td>${esc(s.target_name)}</td>
            <td>${s.accepted ? '<span class="tag tag-sage">ACCEPTED</span>' : '<span class="tag">REJECTED</span>'}</td>
            <td class="num">${s.delta_coherence >= 0 ? "+" : ""}${s.delta_coherence.toFixed(4)}</td>
            <td class="num">${s.churn_cost.toFixed(4)}</td>
            <td class="num">${s.objective_gain >= 0 ? "+" : ""}${s.objective_gain.toFixed(4)}</td>
          </tr>`
        )
        .join("");
      splitBox.innerHTML = `<div class="table-wrap" style="margin-bottom:14px;">
        <table>
          <thead><tr><th>Epoch</th><th>Target Branch</th><th>Decision</th><th>&Delta;Coherence</th><th>Churn</th><th>Objective J</th></tr></thead>
          <tbody>${srows || '<tr><td colspan="6" style="color:#6b7280;text-align:center;">No split proposals up to this epoch.</td></tr>'}</tbody>
        </table>
      </div>`;
    } else {
      splitBox.style.display = "none";
    }

    // Cross-branch Retroactive Lifts
    const liftsEl = document.getElementById("retro-lifts-strip");
    liftsEl.innerHTML = f.retro_lifts.lifts
      .map((lf, idx) => {
        const isActive = state.selectedLiftIdx === idx;
        const visibleReframed = lf.reframed_paper_ids.filter(
          (pid) => f.papers[pid] && f.papers[pid].added_epoch <= state.epoch
        );
        const branchTags = lf.source_leaf_names
          .map((bn) => `<span class="tag">${esc(bn)}</span>`)
          .join("");
        return `<div class="lift-card ${isActive ? "active" : ""}" data-lift-idx="${idx}">
          <div class="lift-title">
            <span>Cross-Branch Retroactive Lift: ${esc(lf.lift_name)}</span>
            <span class="tag tag-sand">${visibleReframed.length} papers &middot; 100% lineage kept</span>
          </div>
          <div class="lift-desc">${esc(lf.unifying_principle)}</div>
          <div class="lift-branches">${branchTags}</div>
        </div>`;
      })
      .join("");

    liftsEl.querySelectorAll("[data-lift-idx]").forEach((card) => {
      card.addEventListener("click", () => {
        const idx = Number(card.dataset.liftIdx);
        state.selectedLiftIdx = state.selectedLiftIdx === idx ? null : idx;
        if (state.selectedLiftIdx !== null) state.selectedNodeId = "ALL";
        renderGenealogy();
      });
    });

    // Left panel: Taxonomy tree
    const treeEl = document.getElementById("tree-panel-body");
    const rootNode = f.nodes[f.root_id];
    let treeHtml = `<div class="tree-node ${state.selectedNodeId === "ALL" && state.selectedLiftIdx === null ? "active" : ""}" data-node-id="ALL">
      <span>All Branches (Epoch 1&ndash;${state.epoch})</span>
      <span class="tree-count">${visiblePapers.length}</span>
    </div>`;

    function walkNode(nid) {
      const n = f.nodes[nid];
      if (!n || n.created_epoch > state.epoch) return;
      const isNew = n.created_epoch === state.epoch && n.created_epoch > 1;
      const badge = isNew ? ` <span class="tag tag-sage">Split @E${n.created_epoch}</span>` : "";
      treeHtml += `<div class="tree-node depth-${n.depth} ${state.selectedNodeId === nid ? "active" : ""}" data-node-id="${esc(nid)}">
        <span>${esc(n.name)}${badge}</span>
        <span class="tree-count">${nodeCounts[nid] || 0}</span>
      </div>`;
      (n.children_ids || []).forEach((cid) => walkNode(cid));
    }
    (rootNode.children_ids || []).forEach((cid) => walkNode(cid));
    treeEl.innerHTML = treeHtml;

    treeEl.querySelectorAll("[data-node-id]").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedNodeId = el.dataset.nodeId;
        state.selectedLiftIdx = null;
        renderGenealogy();
      });
    });

    // Center panel: Paper list
    const q = state.paperQuery.trim().toLowerCase();
    let liftSet = null;
    if (state.selectedLiftIdx !== null) {
      liftSet = new Set(f.retro_lifts.lifts[state.selectedLiftIdx].reframed_paper_ids);
    }

    const filteredPapers = visiblePapers.filter((p) => {
      if (liftSet && !liftSet.has(p.paper_id)) return false;
      if (state.selectedNodeId !== "ALL") {
        const resolved = resolveNodeAtEpoch(f, p.leaf_id, state.epoch);
        let cur = f.nodes[resolved];
        let matched = false;
        while (cur) {
          if (cur.node_id === state.selectedNodeId) {
            matched = true;
            break;
          }
          cur = cur.parent_id ? f.nodes[cur.parent_id] : null;
        }
        if (!matched) return false;
      }
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        (p.method_family || "").toLowerCase().includes(q) ||
        (p.triple.bottleneck || "").toLowerCase().includes(q) ||
        p.authors.some((a) => a.toLowerCase().includes(q))
      );
    });
    filteredPapers.sort((a, b) => a.added_epoch - b.added_epoch || a.title.localeCompare(b.title));

    if (!filteredPapers.some((p) => p.paper_id === state.selectedPaperId)) {
      state.selectedPaperId = filteredPapers.length ? filteredPapers[0].paper_id : null;
    }

    document.getElementById("paper-list-count").textContent = `${filteredPapers.length} papers`;
    const listEl = document.getElementById("paper-list-body");
    listEl.innerHTML = filteredPapers
      .map((p) => {
        const resolvedId = resolveNodeAtEpoch(f, p.leaf_id, state.epoch);
        const branchName = (f.nodes[resolvedId] || {}).name || "";
        const inLift = f.retro_lifts.lifts.some((lf) => lf.reframed_paper_ids.includes(p.paper_id));
        return `<div class="paper-item ${p.paper_id === state.selectedPaperId ? "active" : ""}" data-paper-id="${esc(p.paper_id)}">
          <div class="paper-title">${esc(p.title)}</div>
          <div class="paper-meta">
            <span class="tag tag-sage">E${p.added_epoch}</span>
            ${inLift ? '<span class="tag tag-sand">DAG Lift</span>' : ""}
            <span>${esc(branchName)}</span>
          </div>
        </div>`;
      })
      .join("") || '<div style="padding:18px;text-align:center;color:#6b7280;font-size:13px;">No papers match the current filter.</div>';

    listEl.querySelectorAll("[data-paper-id]").forEach((el) => {
      el.addEventListener("click", () => {
        state.selectedPaperId = el.dataset.paperId;
        renderGenealogy();
      });
    });

    // Right panel: Epistemic Triple & Provenance Inspector
    const inspEl = document.getElementById("inspector-body");
    const paper = state.selectedPaperId ? f.papers[state.selectedPaperId] : null;
    if (!paper) {
      inspEl.innerHTML = '<div style="padding:18px;color:#6b7280;font-size:13px;">Select a paper to inspect its epistemic triple and verbatim provenance.</div>';
      return;
    }

    const quotesHtml = (paper.evidence || [])
      .map(
        (ev) => `<div class="quote-box">
          <div style="font-size:11px;font-family:monospace;color:#2e6f62;margin-bottom:3px;">${esc(ev.field)} &middot; ${ev.verified ? "VERBATIM VERIFIED" : "UNVERIFIED"}</div>
          &ldquo;${esc(ev.quote)}&rdquo;
        </div>`
      )
      .join("");

    inspEl.innerHTML = `
      <div class="insp-section">
        <div style="font-weight:700;font-size:14.5px;line-height:1.35;margin-bottom:6px;">${esc(paper.title)}</div>
        <div style="font-size:12.5px;color:#4b5563;margin-bottom:8px;">${esc(paper.authors.join(", "))} (${esc(paper.published_at)})</div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a class="btn btn-sm" href="${esc(paper.url)}" target="_blank" rel="noopener">arXiv Paper</a>
          <button class="btn btn-sm" id="copy-paper-bib-btn" type="button">Copy BibTeX</button>
        </div>
      </div>
      <div class="insp-section">
        <div class="insp-label">Epistemic Triple &langle;A, B, R&rangle;</div>
        <div class="triple-box"><b>Inherited Assumption (A)</b>${esc(paper.triple.assumption || paper.core_problem)}</div>
        <div class="triple-box"><b>Target Bottleneck (B)</b>${esc(paper.triple.bottleneck || paper.method_family)}</div>
        <div class="triple-box"><b>Resolution Mechanism (R)</b>${esc(paper.triple.resolution || paper.key_mechanism)}</div>
      </div>
      <div class="insp-section">
        <div class="insp-label">Verbatim Source Provenance</div>
        ${quotesHtml || '<div style="font-size:12.5px;color:#6b7280;">No verbatim quotes attached.</div>'}
      </div>
    `;

    document.getElementById("copy-paper-bib-btn").addEventListener("click", () => {
      const bib = [
        `@article{${paper.bibtex_key},`,
        `  title={${paper.title}},`,
        `  author={${paper.authors.join(" and ")}},`,
        `  year={${(paper.published_at || "2026").slice(0, 4)}},`,
        `  eprint={${paper.paper_id.replace("arxiv:", "")}},`,
        `  archivePrefix={arXiv}`,
        `}`,
      ].join("\n");
      navigator.clipboard.writeText(bib).then(() => {
        const b = document.getElementById("copy-paper-bib-btn");
        b.textContent = "Copied";
        setTimeout(() => (b.textContent = "Copy BibTeX"), 1400);
      });
    });
  }

  /* ---------------- Event Wiring ---------------- */
  document.querySelectorAll("[data-val-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.validationTab = btn.dataset.valTab;
      renderValidation();
    });
  });

  document.querySelectorAll("[data-frontier-idx]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.frontierIdx = Number(btn.dataset.frontierIdx);
      state.selectedNodeId = "ALL";
      state.selectedLiftIdx = null;
      state.selectedPaperId = null;
      renderGenealogy();
    });
  });

  document.getElementById("epoch-slider").addEventListener("input", (e) => {
    state.epoch = Number(e.target.value);
    renderGenealogy();
  });

  document.getElementById("paper-search").addEventListener("input", (e) => {
    state.paperQuery = e.target.value;
    renderGenealogy();
  });

  document.getElementById("toggle-splits-btn").addEventListener("click", () => {
    state.showSplits = !state.showSplits;
    renderGenealogy();
  });

  document.getElementById("copy-main-bib").addEventListener("click", () => {
    const txt = document.getElementById("main-bibtex").textContent;
    navigator.clipboard.writeText(txt).then(() => {
      const b = document.getElementById("copy-main-bib");
      b.textContent = "Copied BibTeX";
      setTimeout(() => (b.textContent = "Copy BibTeX"), 1500);
    });
  });

  // Lightbox for figures
  const lb = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  document.querySelectorAll(".zoomable").forEach((img) => {
    img.addEventListener("click", () => {
      lbImg.src = img.src;
      lb.classList.add("open");
    });
  });
  lb.addEventListener("click", () => lb.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lb.classList.remove("open");
  });

  renderForecasts();
  renderGenealogy();
  renderValidation();
})();
