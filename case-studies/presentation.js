function casePresentation(project) {
  if (!project.presentationId) return "";
  const driveFile = `https://drive.google.com/file/d/${project.presentationId}`;
  return sec("original-slides", "Original slides",
    `<a class="text-link" ${ext(driveFile + "/view?ths=true")}>Open slides in Google Drive ↗</a>`,
    `<div class="case-presentation" data-pdf-asset="assets/${project.id}-deck.js" data-drive-preview="${driveFile}/preview">
      <div class="case-presentation-stage" role="group" aria-label="Slide preview" tabindex="0">
        <p role="status">Loading slides…</p>
      </div>
      <div class="case-presentation-controls" hidden>
        <button class="btn alt" type="button" data-slide-step="-1">← Previous</button>
        <span class="case-slide-count" role="status"></span>
        <button class="btn alt" type="button" data-slide-step="1">Next →</button>
        <p class="case-presentation-hint" id="case-presentation-hint">Use the left and right arrow keys when the preview is focused.</p>
      </div>
    </div>`);
}

function loadCasePdf(asset) {
  // A classic script can load the original PDF bytes even when the portfolio is opened from disk.
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = asset;
    script.onload = () => {
      const encoded = window.casePresentationPdf;
      delete window.casePresentationPdf;
      script.remove();
      if (encoded) resolve(encoded);
      else reject(new Error("The presentation asset is empty."));
    };
    script.onerror = () => {
      script.remove();
      reject(new Error("Could not load the presentation asset."));
    };
    document.head.append(script);
  });
}

function initCasePresentation(viewer) {
  const stage = $(".case-presentation-stage", viewer);
  const controls = $(".case-presentation-controls", viewer);
  const buttons = $$("[data-slide-step]", controls);
  const counter = $(".case-slide-count", controls);
  let pdf, renderTask;
  let slide = 1;
  let renderId = 0;

  function showDrivePreview(error) {
    console.warn("Using the Google Drive preview.", error);
    pdf = null;
    controls.hidden = true;
    stage.removeAttribute("tabindex");
    stage.removeAttribute("aria-describedby");
    const frame = document.createElement("iframe");
    frame.src = viewer.dataset.drivePreview;
    frame.title = "Original slides in Google Drive";
    frame.allowFullscreen = true;
    stage.replaceChildren(frame);
  }

  async function showSlide(number) {
    if (!pdf || number < 1 || number > pdf.numPages) return;
    slide = number;
    const id = ++renderId;
    renderTask?.cancel();
    try {
      const page = await pdf.getPage(number);
      if (id !== renderId) return;
      const viewport = page.getViewport({ scale: 2 });
      const canvas = document.createElement("canvas");
      canvas.width = Math.ceil(viewport.width);
      canvas.height = Math.ceil(viewport.height);
      canvas.setAttribute("role", "img");
      canvas.setAttribute("aria-label", `Slide ${number} of ${pdf.numPages}`);
      renderTask = page.render({ canvas, viewport });
      await renderTask.promise;
      if (id !== renderId) return;
      stage.replaceChildren(canvas);
      stage.setAttribute("aria-describedby", "case-presentation-hint");
      counter.textContent = `Slide ${number} of ${pdf.numPages}`;
      for (const button of buttons) {
        const next = number + Number(button.dataset.slideStep);
        button.setAttribute("aria-disabled", String(next < 1 || next > pdf.numPages));
      }
      controls.hidden = false;
    } catch (error) {
      if (id === renderId) showDrivePreview(error);
    }
  }

  for (const button of buttons) {
    button.addEventListener("click", () => showSlide(slide + Number(button.dataset.slideStep)));
  }
  viewer.addEventListener("keydown", event => {
    if (!pdf || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    showSlide(slide + (event.key === "ArrowLeft" ? -1 : 1));
  });

  const observer = new IntersectionObserver(async entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    observer.disconnect();
    try {
      const build = "https://cdn.jsdelivr.net/npm/pdfjs-dist@6.5.438/legacy/build";
      const [{ getDocument, GlobalWorkerOptions }, encoded] = await Promise.all([
        import(build + "/pdf.min.mjs"),
        loadCasePdf(viewer.dataset.pdfAsset)
      ]);
      GlobalWorkerOptions.workerSrc = build + "/pdf.worker.min.mjs";
      if (location.protocol === "file:") {
        globalThis.pdfjsWorker = await import(GlobalWorkerOptions.workerSrc);
      }
      const data = Uint8Array.from(atob(encoded), byte => byte.charCodeAt(0));
      pdf = await getDocument({ data, isEvalSupported: false }).promise;
      await showSlide(1);
    } catch (error) {
      showDrivePreview(error);
    }
  }, { rootMargin: "320px" });
  observer.observe(viewer);
}
