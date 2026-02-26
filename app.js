(function () {
    const grid = document.getElementById("tools-grid");
    const tagFilters = document.getElementById("tag-filters");
    const searchInput = document.getElementById("search-input");
    const emptyState = document.getElementById("empty-state");
    let activeTag = "All";

    const allTags = ["All", ...new Set(TOOLS.flatMap(t => t.tags))];

    allTags.forEach(tag => {
        const btn = document.createElement("button");
        btn.className = "tag-pill" + (tag === "All" ? " active" : "");
        btn.textContent = tag;
        btn.dataset.tag = tag;
        btn.onclick = () => {
            activeTag = tag;
            document.querySelectorAll(".tag-pill").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            render();
        };
        tagFilters.appendChild(btn);
    });

    function render() {
        const query = searchInput.value.toLowerCase().trim();
        const visible = TOOLS.filter(tool => {
            const matchTag = activeTag === "All" || tool.tags.includes(activeTag);
            const matchSearch = !query
                || tool.title.toLowerCase().includes(query)
                || tool.description.toLowerCase().includes(query);
            return matchTag && matchSearch;
        });

        grid.innerHTML = "";
        emptyState.className = visible.length ? "empty-state hidden" : "empty-state";

        visible.forEach(tool => {
            const isLive = tool.status === "live";
            const card = document.createElement(isLive ? "a" : "div");
            if (isLive) { card.href = tool.url; card.target = "_blank"; }
            card.className = isLive ? "tool-card" : "tool-card coming-soon-card";
            card.innerHTML = `
                <div class="card-top">
                    <div class="tool-icon"><svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${tool.icon}</svg></div>
                    <div class="card-badges">${tool.isNew ? `<span class="badge badge-new">New</span>` : ""}</div>
                </div>
                <div class="card-body"><h3>${tool.title}</h3><p>${tool.description}</p></div>
                <div class="card-footer">
                    <div class="card-tags">${tool.tags.map(t => `<span class="tool-tag">${t}</span>`).join("")}</div>
                    ${tool.privacy ? `<span class="priv-badge"><svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>Browser-only</span>` : ""}
                </div>
                ${isLive ? `<div class="card-arrow"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg></div>` : ""}
            `;
            grid.appendChild(card);
        });
    }

    searchInput.oninput = render;
    render();
})();
