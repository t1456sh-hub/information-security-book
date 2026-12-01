
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("a[data-transition]").forEach(link => {
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === "_blank") return;
      event.preventDefault();
      document.body.classList.add("page-leave");
      setTimeout(() => { window.location.href = link.href; }, 190);
    });
  });
});
