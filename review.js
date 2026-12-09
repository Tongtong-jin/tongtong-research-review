(() => {
  const words = {
    open: D("评阅留言", "Review comments", "검토 의견"),
    welcome: D("欢迎评阅", "Review the research", "연구 검토"),
    guide: D("点评小节、圈选文字或留整体意见，无需登录。", "Comment on a section, select text to quote, or leave general feedback. No sign-in required.", "로그인 없이 섹션에 의견을 남기거나, 텍스트를 인용하거나, 전체 의견을 남길 수 있습니다."),
    general: D("写整体留言", "Leave general feedback", "전체 의견 남기기"),
    generalTarget: D("整体留言", "General feedback", "전체 의견"),
    nav: D("跳到章节", "Jump to a chapter", "장으로 이동"),
    section: D("点评", "Comment", "의견"),
    page: D("点评本页", "Comment on this page", "이 페이지에 의견 남기기"),
    selection: D("点评选中文字", "Comment on selection", "선택한 텍스트에 의견"),
    close: D("关闭", "Close", "닫기"),
    name: D("称呼（选填）", "Display name (optional)", "표시 이름(선택)"),
    body: D("你的点评", "Your feedback", "의견"),
    placeholder: D("写下你的建议、疑问或想讨论的地方", "Share a suggestion, question, or point for discussion", "제안이나 질문, 논의하고 싶은 점을 남겨 주세요"),
    visibility: D("留言发布后对所有访客可见。", "Posted comments are visible to all visitors.", "게시된 의견은 모든 방문자에게 표시됩니다."),
    post: D("发布留言", "Post comment", "의견 게시"),
    posting: D("发布中…", "Posting…", "게시 중…"),
    posted: D("留言已发布", "Comment posted", "의견이 게시되었습니다"),
    needText: D("请先填写留言。", "Enter a comment first.", "먼저 의견을 입력해 주세요."),
    all: D("所有留言", "All comments", "모든 의견"),
    thread: D("此处留言", "Comments here", "이곳의 의견"),
    showAll: D("查看所有留言", "See all comments", "모든 의견 보기"),
    showThread: D("查看此处留言", "See comments here", "이곳의 의견 보기"),
    loading: D("正在载入留言…", "Loading comments…", "의견을 불러오는 중…"),
    empty: D("这里还没有留言。", "No comments here yet.", "아직 의견이 없습니다."),
    loadError: D("留言暂时无法载入，请重试。", "Comments could not load. Please try again.", "의견을 불러올 수 없습니다. 다시 시도해 주세요."),
    postError: D("发布失败，留言草稿仍在。请重试。", "Your draft is still here. Please try posting again.", "초안이 남아 있습니다. 다시 게시해 주세요."),
    retry: D("重试", "Try again", "다시 시도"),
    more: D("载入更多", "Load more", "더 보기"),
    rateLimit: D("留言发送得有点频繁，请稍后再试。草稿还在。", "Too many comments were posted recently. Your draft is still here. Please try again shortly.", "최근 의견이 너무 많이 게시되었습니다. 초안은 그대로 있으니 잠시 후 다시 시도해 주세요."),
    reviewer: D("评审者", "Reviewer", "검토자"),
  };

  const dialog = $("review-dialog");
  const form = $("review-form");
  const thread = $("review-thread");
  const selectionButton = $("review-selection");
  const moreButton = $("review-more");
  const nameInput = $("review-name");
  const bodyInput = $("review-body");
  const submitButton = $("review-send");
  const status = $("review-status");
  const selectNav = $("research-nav");
  let target = null;
  let selected = null;
  let showingAll = false;
  let counts = new Map();
  let listController;
  let lastComment;
  let postId;
  let posting = false;

  const text = (key) => T(words[key]);
  const keyOf = (page, anchor) => page + "/" + anchor;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function pageLabel(page) {
    const chapter = CN(page);
    if (chapter) return chapter.no + " " + T(chapter.name);
    if (page === "log") return T(UI.logTitle);
    if (page === "general") return text("generalTarget");
    return T(UI.overview);
  }

  function targetFor(node, quote = "") {
    const anchor = node?.id || "";
    return { page: cur, anchor, label: (node?.dataset.reviewLabel || pageLabel(cur)).slice(0, 220), quote };
  }

  function tagAnchors() {
    const panel = $("panel");
    const header = panel.querySelector(".hero");
    if (header) {
      const line = element("div", "review-anchor-line");
      line.append(anchorButton("", true));
      header.append(line);
    }
    panel.querySelectorAll(".lpart[id],.lsub[id],.step[id],.studyblock[id],.rq[id],.sl[id],.log > div[id],#c1bg,#c1rq").forEach((node) => {
      const title = node.matches(".sl,.rq,.sech") ? (node.matches(".rq") ? node.querySelector("b") : node) :
        node.querySelector(".ph h3,.lh h4,.sc h3,.sbh h4,h2,h3,h4,time");
      const number = node.querySelector(".ph > b,.lh > b");
      const label = title ? ((number ? number.textContent + " " : "") + title.textContent).trim() : pageLabel(cur);
      node.dataset.reviewLabel = label;
      node.classList.add("review-marked");
      const button = anchorButton(node.id, false);
      if (node.matches(".sl,.rq,.sech")) {
        node.append(button);
      } else {
        const line = element("div", "review-anchor-line");
        line.append(button);
        const divider = node.querySelector(":scope > .ph,:scope > .lh,:scope > .sbh") || node.querySelector(".sc > h3");
        if (divider) divider.after(line);
        else node.append(line);
      }
    });
  }

  function anchorButton(anchor, wholePage) {
    const button = element("button", "review-anchor");
    button.type = "button";
    button.dataset.reviewAnchor = anchor;
    button.setAttribute("aria-haspopup", "dialog");
    button.append(element("span", "", text(wholePage ? "page" : "section")), element("span", "review-anchor-count"));
    return button;
  }

  function updateCounts() {
    let total = 0;
    counts.forEach((value) => { total += value; });
    $("review-open").textContent = text("open") + (total ? " · " + total : "");
    document.querySelectorAll("[data-review-anchor]").forEach((button) => {
      const anchor = button.dataset.reviewAnchor;
      const count = anchor ? counts.get(keyOf(cur, anchor)) || 0 :
        [...counts.entries()].filter(([key]) => key.startsWith(cur + "/")).reduce((sum, [, value]) => sum + value, 0);
      const badge = button.querySelector(".review-anchor-count");
      badge.hidden = count === 0;
      badge.textContent = count;
      const label = anchor ? $(anchor)?.dataset.reviewLabel : pageLabel(cur);
      button.setAttribute("aria-label", text(anchor ? "section" : "page") + " · " + label + (count ? " · " + count : ""));
    });
  }

  function staticLabels() {
    const labels = {
      "review-intro-title": "welcome", "review-intro-copy": "guide", "review-general": "general",
      "research-nav-label": "nav", "review-title": "open", "review-name-label": "name",
      "review-body-label": "body", "review-selection": "selection", "review-visibility": "visibility",
    };
    Object.entries(labels).forEach(([id, key]) => { $(id).textContent = text(key); });
    $("review-close").setAttribute("aria-label", text("close"));
    bodyInput.placeholder = text("placeholder");
    selectNav.replaceChildren(...order.map((page) => new Option(pageLabel(page), page)));
    selectNav.value = cur;
    hideSelection();
    tagAnchors();
    updateCounts();
  }

  const SB_URL = "https://ymluxlgdywplajmpgshv.supabase.co/rest/v1";
  const SB_KEY = "sb_publishable_ezw0Ueog-XR79X287z7Siw_Cs3fZcUm";
  const PAGE_SIZE = 20;
  let loadedCount = 0;

  async function sb(path, options = {}) {
    const response = await fetch(SB_URL + path, {
      ...options,
      headers: { apikey: SB_KEY, "Content-Type": "application/json", ...(options.headers || {}) },
    });
    if (!response.ok) {
      const error = new Error(String(response.status));
      error.status = response.status;
      throw error;
    }
    return response.status === 204 ? null : response.json();
  }

  async function refreshCounts() {
    try {
      const rows = await sb("/rpc/comment_counts", { method: "POST", body: "{}" });
      counts = new Map(rows.map((row) => [keyOf(row.page, row.anchor), Number(row.total)]));
      updateCounts();
    } catch {
      // Opening a thread exposes its own retryable error state.
    }
  }

  function updateForm() {
    $("review-context").hidden = !target;
    if (target) {
      $("review-target").textContent = target.label;
      $("review-quote").hidden = !target.quote;
      $("review-quote").textContent = target.quote;
    }
    form.hidden = !target;
    submitButton.disabled = posting;
    submitButton.textContent = text(posting ? "posting" : "post");
    $("review-thread-title").textContent = text(showingAll ? "all" : "thread");
    $("review-all").hidden = !target;
    $("review-all").textContent = text(showingAll ? "showThread" : "showAll");
  }

  let threadFailed = false;
  function drawComment(comment) {
    const card = element("article", "review-entry");
    const meta = element("div", "review-entry-meta");
    const date = new Date(comment.createdAt);
    const time = element("time", "", new Intl.DateTimeFormat(document.documentElement.lang, {
      dateStyle: "medium", timeStyle: "short",
    }).format(date));
    time.dateTime = comment.createdAt;
    meta.append(element("b", "", comment.name || text("reviewer")), time);
    card.append(meta);
    if (comment.page === "general") {
      card.append(element("span", "review-entry-target", text("generalTarget")));
    } else {
      const a = element("a", "", comment.label);
      a.href = "#" + comment.page + (comment.anchor ? "/" + comment.anchor : "");
      a.addEventListener("click", (event) => {
        event.preventDefault();
        dialog.close();
        go(comment.page, comment.anchor);
        const loc = comment.anchor ? $(comment.anchor) : $("panel").querySelector(".hero");
        if (loc) {
          loc.classList.add("review-marked", "review-focused");
          document.body.classList.add("review-focus");
          setTimeout(() => loc.classList.remove("review-focused"), 1800);
        }
      });
      card.append(a);
    }
    if (comment.quote) card.append(element("blockquote", "", comment.quote));
    card.append(element("p", "", comment.body));
    return card;
  }

  async function loadThread(append = false) {
    listController?.abort();
    listController = new AbortController();
    const signal = listController.signal;
    if (!append) {
      thread.replaceChildren(element("p", "review-thread-empty", text("loading")));
      lastComment = null;
    }
    moreButton.hidden = true;
    threadFailed = false;
    const query = new URLSearchParams();
    query.set("select", "id,page,anchor,label,quote,name,body,created_at");
    query.set("order", "created_at.desc,id.desc");
    query.set("limit", String(PAGE_SIZE + 1));
    if (!showingAll && target) {
      query.set("page", "eq." + target.page);
      if (target.anchor || target.page === "general") query.set("anchor", "eq." + target.anchor);
    }
    if (append) query.set("offset", String(loadedCount));
    else loadedCount = 0;
    try {
      const rows = await sb("/comments?" + query, { signal });
      const data = {
        comments: rows.slice(0, PAGE_SIZE).map((row) => ({ ...row, createdAt: row.created_at })),
        more: rows.length > PAGE_SIZE,
      };
      loadedCount += data.comments.length;
      if (signal.aborted) return;
      if (!append) thread.replaceChildren();
      if (data.comments.length) {
        thread.append(...data.comments.map(drawComment));
        lastComment = data.comments.at(-1);
      } else if (!append) {
        thread.append(element("p", "review-thread-empty", text("empty")));
      }
      moreButton.textContent = text("more");
      moreButton.hidden = !data.more;
    } catch {
      if (signal.aborted) return;
      threadFailed = true;
      if (!append) thread.replaceChildren(element("p", "review-thread-empty", text("loadError")));
      else status.textContent = text("loadError");
      moreButton.textContent = text("retry");
      moreButton.hidden = false;
    }
  }

  function openReview(next = null) {
    const same = next && target && keyOf(next.page, next.anchor) === keyOf(target.page, target.anchor) && next.quote === target.quote;
    if (!same) {
      bodyInput.value = "";
      postId = null;
    }
    target = next;
    showingAll = !target;
    status.textContent = "";
    hideSelection();
    updateForm();
    if (!dialog.open) dialog.showModal();
    if (target) bodyInput.focus();
    loadThread();
    refreshCounts();
  }

  function hideSelection() {
    selectionButton.hidden = true;
    selected = null;
  }

  function handleSelection() {
    const selection = getSelection();
    if (dialog.open || !selection?.rangeCount || selection.isCollapsed) return hideSelection();
    const range = selection.getRangeAt(0);
    const panel = $("panel");
    if (!panel.contains(range.startContainer) || !panel.contains(range.endContainer)) return hideSelection();
    const quote = selection.toString().replace(/\s+/g, " ").trim().slice(0, 400);
    if (!quote) return hideSelection();
    const start = range.startContainer.nodeType === Node.ELEMENT_NODE ? range.startContainer : range.startContainer.parentElement;
    const node = start.closest(".review-marked") || [...panel.querySelectorAll(".review-marked")].reverse()
      .find((mark) => mark.compareDocumentPosition(start) & Node.DOCUMENT_POSITION_FOLLOWING);
    const rect = range.getBoundingClientRect();
    if (!rect.width || rect.bottom < 0 || rect.top > innerHeight) return hideSelection();
    selected = targetFor(node, quote);
    selectionButton.hidden = false;
    selectionButton.style.left = Math.max(8, Math.min(innerWidth - selectionButton.offsetWidth - 8, rect.left)) + "px";
    selectionButton.style.top = (rect.top > selectionButton.offsetHeight + 12
      ? rect.top - selectionButton.offsetHeight - 8 : Math.min(innerHeight - selectionButton.offsetHeight - 8, rect.bottom + 8)) + "px";
  }

  document.addEventListener("research:render", staticLabels);
  document.addEventListener("selectionchange", handleSelection);
  document.addEventListener("scroll", hideSelection, { passive: true, capture: true });
  $("panel").addEventListener("click", (event) => {
    const button = event.target.closest("[data-review-anchor]");
    if (button) openReview(targetFor($(button.dataset.reviewAnchor)));
  });
  selectNav.addEventListener("change", () => go(selectNav.value));
  $("review-general").addEventListener("click", () => openReview({ page: "general", anchor: "", label: text("generalTarget"), quote: "" }));
  $("review-open").addEventListener("click", () => openReview());
  $("review-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => listController?.abort());
  $("review-all").addEventListener("click", () => {
    showingAll = !showingAll;
    status.textContent = "";
    updateForm();
    loadThread();
  });
  moreButton.addEventListener("click", () => {
    status.textContent = "";
    loadThread(!threadFailed || Boolean(lastComment));
  });
  selectionButton.addEventListener("mousedown", (event) => event.preventDefault());
  selectionButton.addEventListener("click", () => {
    if (!selected) return;
    const next = selected;
    getSelection()?.removeAllRanges();
    openReview(next);
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (posting || !target) return;
    const body = bodyInput.value.trim();
    if (!body) {
      status.textContent = text("needText");
      return;
    }
    postId ??= crypto.randomUUID();
    const comment = { ...target, id: postId, name: nameInput.value.trim(), body };
    posting = true;
    status.textContent = "";
    updateForm();
    try {
      try {
        await sb("/comments", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(comment) });
      } catch (error) {
        if (error.status !== 409) throw error; // 409 = this comment id was already saved by an earlier attempt
      }
      if (postId === comment.id) {
        bodyInput.value = "";
        postId = null;
      }
      status.textContent = text("posted");
      if (dialog.open) loadThread();
      refreshCounts();
    } catch (error) {
      status.textContent = text(error.message === "429" ? "rateLimit" : "postError");
    } finally {
      posting = false;
      updateForm();
    }
  });
  addEventListener("focus", refreshCounts);
  staticLabels();
  refreshCounts();
})();
