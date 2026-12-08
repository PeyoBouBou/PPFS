/* Slides 2 à 4 : un clic sur un cadeau affiche son message. La touche d'avance ouvre les cadeaux pas encore ouverts,
   puis les bulles de pensée des parents (slide 4), puis la conclusion s'il y en a une, puis la slide suivante.
   Un clic sur un parent affiche sa pensée suivante. Le retour annule la dernière action.
   Dans index.html, l'iframe ne reçoit pas la souris : le clic et le survol arrivent par message. */
(function () {
  "use strict";
  var stage = document.querySelector(".gifts-stage");
  if (!stage) return;
  var gifts = Array.from(stage.querySelectorAll(".gift-hotspot"));
  var notes = gifts.map(function (gift) { return document.getElementById(gift.getAttribute("aria-controls")); });
  var conclusion = stage.querySelector(".gifts-conclusion");
  var parents = Array.from(stage.querySelectorAll(".parent-hotspot"));
  var bubble = stage.querySelector(".pensee");
  var cloud = bubble ? bubble.querySelector(".pensee-cloud") : null;
  var status = stage.querySelector(".pensees-status");
  var template = document.getElementById("pensees-phrases");
  var thoughts = bubble && template ? Array.from(template.content.children) : [];
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var embedded = window.parent !== window;
  var state = {open:-1,conclusion:false,seen:[],thought:-1,thoughtsSeen:[]};
  var history = [];
  var hovered = null;
  var shown = -1;
  var timer = 0;

  function copy(source) {
    return {open:source.open,conclusion:source.conclusion,seen:source.seen.slice(),thought:source.thought,thoughtsSeen:source.thoughtsSeen.slice()};
  }
  function placeNote(index) {
    var note = notes[index];
    var area = stage.getBoundingClientRect();
    var box = gifts[index].getBoundingClientRect();
    var width = note.offsetWidth;
    var height = note.offsetHeight;
    var margin = area.width*.012;
    var overlap = box.height*.1;
    var center = box.left+box.width/2-area.left;
    // data-note-align="start" ou "end" sur le cadeau aligne le message sur son bord gauche ou droit (par défaut : centré).
    var align = gifts[index].dataset.noteAlign;
    var left = align === "start" ? box.left-area.left : align === "end" ? box.right-area.left-width : center-width/2;
    left = Math.min(Math.max(left,margin),area.width-width-margin);
    // Le message sort du haut du cadeau ; sinon il se place dessous, puis à côté.
    var top = box.top-area.top+overlap-height;
    if (top < margin) top = box.bottom-area.top-overlap;
    if (top+height > area.height-margin) {
      var before = box.left-area.left;
      var after = area.right-box.right;
      left = before > after ? before-width-margin : box.right-area.left+margin;
      left = Math.min(Math.max(left,margin),area.width-width-margin);
      top = Math.min(Math.max(box.top-area.top+box.height/2-height/2,margin),area.height-height-margin);
    }
    note.style.left = left + "px";
    note.style.top = top + "px";
    note.style.setProperty("--origin-x",(center-left) + "px");
  }

  /* ---------- Bulles de pensée des parents ---------- */
  function showThought(animate) {
    var phrase = thoughts[shown];
    bubble.classList.remove("is-leaving","is-appearing");
    bubble.dataset.parent = phrase.dataset.parent;
    cloud.replaceChildren.apply(cloud,Array.from(phrase.childNodes,function (node) { return node.cloneNode(true); }));
    bubble.hidden = false;
    if (status) status.textContent = (phrase.dataset.parent === "mere" ? "La mère pense : " : "Le père pense : ") + phrase.textContent.replace(/\s+/g," ").trim();
    if (animate && !motion.matches) {
      void bubble.offsetWidth;
      bubble.classList.add("is-appearing");
    }
  }
  function renderThought(animate) {
    if (!bubble || state.thought === shown) return;
    clearTimeout(timer);
    var previous = shown;
    shown = state.thought;
    if (shown < 0) {
      bubble.hidden = true;
      bubble.classList.remove("is-leaving","is-appearing");
      if (status) status.textContent = "";
      return;
    }
    if (animate && !motion.matches && previous >= 0 && !bubble.hidden) {
      // La bulle précédente s'efface, puis la suivante apparaît.
      bubble.classList.remove("is-appearing");
      bubble.classList.add("is-leaving");
      timer = setTimeout(function () { showThought(true); },200);
    } else showThought(animate);
  }

  function render(animate) {
    gifts.forEach(function (gift, index) {
      var open = state.open === index;
      gift.classList.toggle("is-open",open);
      gift.classList.toggle("is-seen",state.seen.indexOf(index) >= 0);
      gift.setAttribute("aria-expanded",String(open));
      notes[index].hidden = !open;
      if (open) placeNote(index);
    });
    if (conclusion) conclusion.hidden = !state.conclusion;
    renderThought(animate);
  }
  function commit(next) {
    history.push(copy(state));
    state = next;
    render(true);
  }
  function toggleGift(index) {
    var next = copy(state);
    next.conclusion = false;
    next.thought = -1;
    next.open = state.open === index ? -1 : index;
    if (next.open >= 0 && next.seen.indexOf(index) < 0) next.seen.push(index);
    commit(next);
  }
  function openThought(index) {
    var next = copy(state);
    next.open = -1;
    next.conclusion = false;
    next.thought = index;
    if (next.thoughtsSeen.indexOf(index) < 0) next.thoughtsSeen.push(index);
    commit(next);
  }
  function clickParent(name) {
    var own = [];
    thoughts.forEach(function (phrase, index) { if (phrase.dataset.parent === name) own.push(index); });
    if (!own.length) return;
    var unseen = own.filter(function (index) { return state.thoughtsSeen.indexOf(index) < 0; });
    var current = own.indexOf(state.thought);
    openThought(unseen.length ? unseen[0] : own[(current+1)%own.length]);
  }
  function closeAll() {
    if (state.open < 0 && !state.conclusion && state.thought < 0) return;
    var next = copy(state);
    next.open = -1;
    next.conclusion = false;
    next.thought = -1;
    commit(next);
  }
  function firstMissing(count, seen) {
    for (var i = 0; i < count; i++) if (seen.indexOf(i) < 0) return i;
    return -1;
  }
  function step(direction) {
    if (direction < 0) {
      if (history.length) {
        state = history.pop();
        render(false);
      } else if (embedded) window.parent.postMessage("ppfs:slide-before","*");
      return;
    }
    var gift = firstMissing(gifts.length,state.seen);
    var thought = firstMissing(thoughts.length,state.thoughtsSeen);
    var next = copy(state);
    if (gift >= 0) {
      next.open = gift;
      next.conclusion = false;
      next.thought = -1;
      next.seen.push(gift);
      commit(next);
    } else if (thought >= 0) {
      openThought(thought);
    } else if (conclusion && !state.conclusion) {
      next.open = -1;
      next.thought = -1;
      next.conclusion = true;
      commit(next);
    } else if (embedded) {
      window.parent.postMessage("ppfs:slide-after","*");
    }
  }
  function targetAt(x, y) {
    var target = x < 0 ? null : document.elementFromPoint(x,y);
    return target ? target.closest(".gift-hotspot, .parent-hotspot") : null;
  }
  function activate(target) {
    if (!target) closeAll();
    else if (target.classList.contains("parent-hotspot")) clickParent(target.dataset.parent);
    else toggleGift(gifts.indexOf(target));
  }
  function hover(target) {
    if (target === hovered) return;
    if (hovered) hovered.classList.remove("is-hover");
    hovered = target;
    if (hovered) hovered.classList.add("is-hover");
  }

  addEventListener("resize",function () { if (state.open >= 0) placeNote(state.open); });

  if (embedded) {
    window.addEventListener("message",function (event) {
      if (event.source !== window.parent) return;
      var data = event.data;
      if (data === "ppfs:slide-next") step(1);
      else if (data === "ppfs:slide-back") step(-1);
      else if (data && data.type === "ppfs:slide-click") activate(targetAt(data.x,data.y));
      else if (data && data.type === "ppfs:slide-pointer") {
        var target = targetAt(data.x,data.y);
        hover(target);
        window.parent.postMessage({type:"ppfs:slide-cursor",pointer:Boolean(target)},"*");
      }
    });
  } else {
    gifts.concat(parents).forEach(function (target) {
      target.addEventListener("click",function (event) {
        event.stopPropagation();
        activate(target);
      });
    });
    document.addEventListener("click",function (event) {
      if (!(event.target instanceof Element) || !event.target.closest(".gifts-note")) closeAll();
    });
    document.addEventListener("keydown",function (event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
      var back = event.key === "ArrowLeft" || event.key === "PageUp";
      if (!back && event.key !== "ArrowRight" && event.key !== "PageDown" && event.key !== " ") return;
      event.preventDefault();
      if (!event.repeat) step(back ? -1 : 1);
    });
  }
})();
