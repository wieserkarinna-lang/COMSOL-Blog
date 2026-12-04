(() => {
  "use strict";

  const body = document.body;
  const progressFill = document.getElementById("read-progress-fill");
  const railFill = document.getElementById("rail-progress-fill");
  const railBar = document.getElementById("rail-progressbar");
  const railValue = document.getElementById("rail-progress-value");
  const chapterArticles = Array.from(document.querySelectorAll(".chapter[id]"));
  const chapterLinks = Array.from(document.querySelectorAll("[data-chapter]"));
  const year = document.getElementById("year");

  if (year) {
    year.textContent = String(new Date().getFullYear());
  }

  /* ---------- Mobile directory ---------- */
  const menu = document.getElementById("mobile-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const menuClose = document.getElementById("menu-close");
  let menuTrigger = null;
  let pendingMenuTarget = null;

  const lockPage = () => body.classList.add("is-locked");
  const unlockPage = () => {
    if (!document.querySelector("dialog[open]")) {
      body.classList.remove("is-locked");
    }
  };

  const openMenu = () => {
    if (!menu || typeof menu.showModal !== "function") return;
    menuTrigger = document.activeElement;
    menu.showModal();
    lockPage();
    if (menuToggle) menuToggle.setAttribute("aria-expanded", "true");
    if (menuClose) menuClose.focus();
  };

  const closeMenu = () => {
    if (menu && menu.open) menu.close();
  };

  if (menuToggle && menu && menuClose) {
    menuToggle.addEventListener("click", openMenu);
    menuClose.addEventListener("click", closeMenu);

    menu.addEventListener("close", () => {
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
      unlockPage();
      if (menuTrigger && typeof menuTrigger.focus === "function") {
        menuTrigger.focus();
      }

      if (pendingMenuTarget) {
        const targetSelector = pendingMenuTarget;
        const target = document.querySelector(targetSelector);
        pendingMenuTarget = null;

        if (target) {
          window.requestAnimationFrame(() => {
            const top =
              targetSelector === "#top"
                ? 0
                : window.scrollY +
                  target.getBoundingClientRect().top -
                  (document.querySelector(".site-header")?.offsetHeight || 0) -
                  24;
            window.scrollTo({ top: Math.max(0, top), behavior: "auto" });
          });
        }
      }
    });

    menu.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        event.preventDefault();
        pendingMenuTarget = href;
        closeMenu();
      });
    });

    menu.addEventListener("click", (event) => {
      if (event.target === menu) closeMenu();
    });

    const desktop = window.matchMedia("(min-width: 1180px)");
    const closeOnDesktop = (event) => {
      if (event.matches) closeMenu();
    };

    if (typeof desktop.addEventListener === "function") {
      desktop.addEventListener("change", closeOnDesktop);
    }
  }

  /* ---------- Screenshot viewer ---------- */
  const imageDialog = document.getElementById("image-dialog");
  const dialogImage = document.getElementById("image-dialog-image");
  const dialogClose = document.getElementById("image-dialog-close");
  let imageTrigger = null;

  const closeImageDialog = () => {
    if (imageDialog && imageDialog.open) imageDialog.close();
  };

  if (imageDialog && dialogImage && dialogClose) {
    document.querySelectorAll("[data-lightbox]").forEach((link) => {
      link.addEventListener("click", (event) => {
        if (typeof imageDialog.showModal !== "function") return;
        const image = link.querySelector("img");
        if (!image) return;

        event.preventDefault();
        imageTrigger = link;
        dialogImage.src = link.getAttribute("href") || image.currentSrc || image.src;
        dialogImage.alt = image.alt || "COMSOL 仿真截图";
        imageDialog.showModal();
        lockPage();
        dialogClose.focus();
      });
    });

    dialogClose.addEventListener("click", closeImageDialog);

    imageDialog.addEventListener("click", (event) => {
      if (event.target === imageDialog) closeImageDialog();
    });

    imageDialog.addEventListener("close", () => {
      unlockPage();
      if (imageTrigger && typeof imageTrigger.focus === "function") {
        imageTrigger.focus();
      }
    });
  }

  /* ---------- Result video ---------- */
  const heroVideo = document.querySelector(".fireworks-video");
  const videoToggle = document.querySelector("[data-video-toggle]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const syncVideoToggle = () => {
    if (!heroVideo || !videoToggle) return;
    const paused = heroVideo.paused;
    videoToggle.classList.toggle("is-paused", paused);
    videoToggle.setAttribute("aria-label", paused ? "播放结果动画" : "暂停结果动画");
  };

  if (heroVideo) {
    const playHeroVideo = () => {
      heroVideo.play().catch(() => syncVideoToggle());
    };

    if (!reduceMotion.matches) playHeroVideo();

    if (videoToggle) {
      videoToggle.addEventListener("click", () => {
        if (heroVideo.paused) playHeroVideo();
        else heroVideo.pause();
      });
    }

    heroVideo.addEventListener("play", syncVideoToggle);
    heroVideo.addEventListener("pause", syncVideoToggle);
    syncVideoToggle();

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) {
              heroVideo.pause();
            } else if (!reduceMotion.matches && !document.querySelector("dialog[open]")) {
              playHeroVideo();
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(heroVideo);
    }

    if (typeof reduceMotion.addEventListener === "function") {
      reduceMotion.addEventListener("change", () => {
        if (reduceMotion.matches) heroVideo.pause();
      });
    }
  }

  const videoDialog = document.getElementById("video-dialog");
  const dialogVideo = document.getElementById("video-dialog-video");
  const videoDialogClose = document.getElementById("video-dialog-close");
  const videoOpeners = Array.from(document.querySelectorAll("[data-video-open]"));
  let videoTrigger = null;

  const closeVideoDialog = () => {
    if (!videoDialog || !videoDialog.open) return;
    videoDialog.close();
  };

  if (videoDialog && dialogVideo && videoDialogClose) {
    videoOpeners.forEach((button) => {
      button.addEventListener("click", () => {
        if (typeof videoDialog.showModal !== "function") return;
        videoTrigger = button;
        if (heroVideo) heroVideo.pause();
        videoDialog.showModal();
        lockPage();
        dialogVideo.currentTime = 0;
        dialogVideo.play().catch(() => {});
        videoDialogClose.focus();
      });
    });

    videoDialogClose.addEventListener("click", closeVideoDialog);

    videoDialog.addEventListener("click", (event) => {
      if (event.target === videoDialog) closeVideoDialog();
    });

    videoDialog.addEventListener("close", () => {
      dialogVideo.pause();
      dialogVideo.currentTime = 0;
      unlockPage();
      if (videoTrigger && typeof videoTrigger.focus === "function") {
        videoTrigger.focus();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    if (videoDialog && videoDialog.open) closeVideoDialog();
    if (imageDialog && imageDialog.open) closeImageDialog();
    if (menu && menu.open) closeMenu();
  });

  /* ---------- Reading progress and chapter state ---------- */
  let scrollQueued = false;

  const updateReadingState = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, scrollTop / scrollable)) : 0;
    const percent = Math.round(progress * 100);

    if (progressFill) {
      progressFill.style.transform = `scaleX(${progress})`;
    }
    if (railFill) {
      railFill.style.transform = `scaleX(${progress})`;
    }
    if (railValue) {
      railValue.textContent = String(percent);
    }
    if (railBar) {
      railBar.setAttribute("aria-valuenow", String(percent));
    }

    if (chapterArticles.length > 0) {
      let activeId = chapterArticles[0].id;
      const triggerLine = window.innerHeight * 0.38;

      for (const chapter of chapterArticles) {
        if (chapter.getBoundingClientRect().top <= triggerLine) {
          activeId = chapter.id;
        }
      }

      if (scrollTop + window.innerHeight >= document.documentElement.scrollHeight - 4) {
        activeId = chapterArticles[chapterArticles.length - 1].id;
      }

      chapterLinks.forEach((link) => {
        const active = link.dataset.chapter === activeId;
        link.classList.toggle("is-active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    scrollQueued = false;
  };

  const requestReadingUpdate = () => {
    if (scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(updateReadingState);
  };

  window.addEventListener("scroll", requestReadingUpdate, { passive: true });
  window.addEventListener("resize", requestReadingUpdate);
  window.addEventListener("pageshow", requestReadingUpdate);
  updateReadingState();

  /* ---------- Parameter copy ---------- */
  const copyButton = document.querySelector("[data-copy-params]");
  const copyStatus = document.querySelector("[data-copy-status]");
  const paramRows = Array.from(document.querySelectorAll("[data-param]"));
  let copyResetTimer = null;

  const setCopyStatus = (message) => {
    if (!copyStatus) return;
    copyStatus.textContent = message;
    window.clearTimeout(copyResetTimer);
    copyResetTimer = window.setTimeout(() => {
      copyStatus.textContent = "";
    }, 4500);
  };

  const copyWithFallback = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    textarea.style.top = "0";
    document.body.appendChild(textarea);
    textarea.select();

    const copied = document.execCommand("copy");
    textarea.remove();

    if (!copied) throw new Error("copy failed");
  };

  if (copyButton && paramRows.length > 0) {
    copyButton.addEventListener("click", async () => {
      const text = paramRows
        .map((row) => row.dataset.param)
        .filter(Boolean)
        .join("\n");

      try {
        await copyWithFallback(text);
        setCopyStatus(`已复制 ${paramRows.length} 项参数，可直接粘贴到 COMSOL。`);
      } catch (error) {
        setCopyStatus("复制失败，请手动选择参数表内容。");
      }
    });
  }
})();
