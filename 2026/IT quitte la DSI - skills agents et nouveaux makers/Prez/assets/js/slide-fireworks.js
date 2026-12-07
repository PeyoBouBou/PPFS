(function () {
  var stage = document.querySelector(".fireworks-stage");
  var layer = stage.querySelector(".fireworks-layer");
  var status = stage.querySelector(".fireworks-status");
  var phrases = Array.from(document.getElementById("fireworks-phrases").content.children,function (node) {
    return Array.from(node.children,function (line) { return line.textContent; });
  });
  var embedded = window.parent !== window;
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var index = -1;

  function fitPhrase(phrase) {
    if (!layer.clientWidth) return;
    phrase.classList.add("is-measuring");
    var width = phrase.offsetWidth;
    phrase.classList.remove("is-measuring");
    if (width) phrase.style.setProperty("--firework-font",layer.clientWidth * 93 / width + "px");
  }

  new ResizeObserver(function () {
    layer.querySelectorAll(".fireworks-phrase").forEach(fitPhrase);
  }).observe(layer);

  function launch(lines,followsBurst) {
    var text = lines.join(" ");
    var phrase = document.createElement("p");
    var angle = Math.random() * Math.PI * 2;
    var glyphIndex = 0;
    var lastGlyphIndex = Math.max(1,Array.from(text.replace(/\s/g,"")).length - 1);
    phrase.className = "fireworks-phrase";
    if (followsBurst) phrase.classList.add("follows-burst");

    lines.forEach(function (line,position) {
      if (position) phrase.append(" ");
      var group = document.createElement("span");
      group.className = "fireworks-line";
      Array.from(line).forEach(function (character) {
        if (/\s/.test(character)) {
          group.append(character);
          return;
        }
        var letter = document.createElement("span");
        var distance = 12 + Math.random() * 16;
        angle += 2.4;
        letter.className = "fireworks-letter";
        letter.textContent = character;
        letter.style.setProperty("--spark-tint",glyphIndex++ * 100 / lastGlyphIndex + "%");
        letter.style.setProperty("--spark-x",Math.cos(angle) * distance + "vw");
        letter.style.setProperty("--spark-y",Math.sin(angle) * distance + "vh");
        letter.style.setProperty("--spark-spin",(Math.random() - .5) * 520 + "deg");
        group.append(letter);
      });
      phrase.append(group);
    });

    layer.append(phrase);
    fitPhrase(phrase);
    status.textContent = text;
  }

  function finishBurst(phrase) {
    phrase.remove();
    if (embedded && index === phrases.length && !layer.firstElementChild) {
      window.parent.postMessage("ppfs:slide-after","*");
    }
  }

  layer.addEventListener("animationend",function (event) {
    if (event.animationName === "firework-letter") {
      finishBurst(event.target.closest(".is-bursting"));
    }
  });
  motion.addEventListener("change",function () {
    if (motion.matches) layer.querySelectorAll(".is-bursting").forEach(finishBurst);
  });

  function step(direction) {
    var next = index + direction;
    if (next < -1) {
      if (embedded) window.parent.postMessage("ppfs:slide-before","*");
      return;
    }
    if (next > phrases.length) return;
    index = next;
    var previous = layer.querySelector(".fireworks-phrase:not(.is-bursting)");
    if (previous && !motion.matches) previous.classList.add("is-bursting");
    else if (previous) finishBurst(previous);

    if (index < 0) {
      status.textContent = "";
    } else if (index < phrases.length) {
      launch(phrases[index],Boolean(previous && !motion.matches));
    }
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
