/* Slide 5 : à chaque appui, une bulle montre ce que pense un parent (père puis mère, en alternance). */
(function () {
  "use strict";
  var stage = document.querySelector(".pensees-stage");
  if (!stage) return;
  var bubble = stage.querySelector(".pensee");
  var cloud = bubble.querySelector(".pensee-cloud");
  var status = stage.querySelector(".pensees-status");
  var phrases = Array.from(document.getElementById("pensees-phrases").content.children);
  var embedded = window.parent !== window;
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var index = -1;
  var timer = 0;

  function show(animate) {
    var phrase = phrases[index];
    bubble.classList.remove("is-leaving","is-appearing");
    bubble.dataset.parent = phrase.dataset.parent;
    cloud.replaceChildren.apply(cloud,Array.from(phrase.childNodes,function (node) { return node.cloneNode(true); }));
    bubble.hidden = false;
    status.textContent = (phrase.dataset.parent === "mere" ? "La mère pense : " : "Le père pense : ") + phrase.textContent;
    if (animate && !motion.matches) {
      void bubble.offsetWidth;
      bubble.classList.add("is-appearing");
    }
  }
  function render(animate) {
    clearTimeout(timer);
    if (index < 0) {
      bubble.hidden = true;
      bubble.classList.remove("is-leaving","is-appearing");
      status.textContent = "";
      return;
    }
    if (animate && !motion.matches && !bubble.hidden) {
      bubble.classList.remove("is-appearing");
      bubble.classList.add("is-leaving");
      timer = setTimeout(function () { show(true); },200);
    } else show(animate);
  }
  function step(direction) {
    var next = index + direction;
    if (next < -1) {
      if (embedded) window.parent.postMessage("ppfs:slide-before","*");
      return;
    }
    if (next >= phrases.length) {
      if (embedded) window.parent.postMessage("ppfs:slide-after","*");
      return;
    }
    index = next;
    render(direction > 0);
  }

  if (embedded) {
    window.addEventListener("message",function (event) {
      if (event.source !== window.parent) return;
      if (event.data === "ppfs:slide-next") step(1);
      else if (event.data === "ppfs:slide-back") step(-1);
    });
  } else {
    stage.addEventListener("click",function () { step(1); });
    document.addEventListener("keydown",function (event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
      var back = event.key === "ArrowLeft" || event.key === "PageUp";
      if (!back && event.key !== "ArrowRight" && event.key !== "PageDown" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) step(back ? -1 : 1);
    });
  }
})();
