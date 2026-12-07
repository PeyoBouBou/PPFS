(function () {
  var scene = document.querySelector(".gifts-scene");
  var notes = Array.from(document.querySelectorAll(".gifts-note"));
  var embedded = window.parent !== window;
  var index = -1;

  function step(direction) {
    var next = index + direction;
    if (next < -1 || next >= notes.length) {
      if (embedded) window.parent.postMessage(next < -1 ? "ppfs:slide-before" : "ppfs:slide-after","*");
      return;
    }

    if (index >= 0) notes[index].hidden = true;
    index = next;
    var note = notes[index];
    var zoomed = Boolean(note && note.dataset.x);
    if (zoomed) {
      scene.style.setProperty("--gift-x",note.dataset.x);
      scene.style.setProperty("--gift-y",note.dataset.y);
    }
    scene.classList.toggle("is-zoomed",zoomed);
    if (note) note.hidden = false;
  }

  if (embedded) {
    window.addEventListener("message",function (event) {
      if (event.source !== window.parent) return;
      if (event.data === "ppfs:slide-next") step(1);
      else if (event.data === "ppfs:slide-back") step(-1);
    });
  } else {
    document.addEventListener("keydown",function (event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
      var back = event.key === "ArrowLeft" || event.key === "PageUp";
      if (!back && event.key !== "ArrowRight" && event.key !== "PageDown" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) step(back ? -1 : 1);
    });
  }
})();
