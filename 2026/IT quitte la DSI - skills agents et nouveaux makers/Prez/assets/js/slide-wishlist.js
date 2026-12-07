(function () {
  "use strict";
  var body = document.body;
  var wishlist = document.querySelector(".wishlist");
  var hint = document.querySelector(".wishlist-chart-hint");
  var comparison = document.querySelector(".wishlist-comparison");
  var chartRow = comparison.querySelector(".wishlist-charts");
  var template = document.getElementById("wishlist-chart-template");
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var embedded = window.parent !== window;
  var axes = [
    ["Accessibilité","métier"], ["Calcul &","analyse"], ["Fiabilité &","auditabilité"],
    ["Automatisation","des processus"], ["Intégration","au SI"], ["Gouvernance &","mise à l’échelle"],
    ["Données non","structurées"], ["Raisonnement","& autonomie"]
  ];
  var charts = [
    {title:"Excel",subtitle:"Tableur, formules & macros",color:"#59e397",scores:[8,9,6,3,4,3,1,2]},
    {title:"Low code",subtitle:"Applications & workflows",color:"#d6a4ff",scores:[5,4,8,9,9,8,2,3]},
    {title:"IA",subtitle:"IA générative & agents",color:"#65c8ff",scores:[9,7,5,7,7,6,9,8]}
  ];
  var index = -1;
  var started = false;
  var ready = false;
  var busy = false;

  function svg(parent, tag, attributes, text) {
    var node = document.createElementNS("http://www.w3.org/2000/svg",tag);
    Object.keys(attributes).forEach(function (key) { node.setAttribute(key,attributes[key]); });
    if (text) node.textContent = text;
    parent.appendChild(node);
    return node;
  }
  function point(axis, score) {
    var angle = axis*Math.PI/4;
    return [240+Math.sin(angle)*score*9.6,156-Math.cos(angle)*score*9.6];
  }
  function polygon(parent, scores) {
    svg(parent,"polygon",{points:scores.map(function (score, axis) { return point(axis,score).join(","); }).join(" ")});
  }
  function drawGrid(grid) {
    for (var level = 2; level <= 10; level += 2) polygon(grid,axes.map(function () { return level; }));
    axes.forEach(function (lines, axis) {
      var end = point(axis,10);
      svg(grid,"line",{x1:240,y1:156,x2:end[0],y2:end[1]});
      var label = point(axis,11.5);
      var anchor = axis === 0 || axis === 4 ? "middle" : axis < 4 ? "start" : "end";
      var text = svg(grid,"text",{x:label[0],y:label[1]-4,"text-anchor":anchor});
      lines.forEach(function (line, i) { svg(text,"tspan",{x:label[0],dy:i ? 19 : 0},line); });
    });
  }
  function drawChart(chart,item) {
    var series = chart.querySelector(".wishlist-radar-series");
    var caption = chart.querySelector("figcaption");
    chart.style.setProperty("--radar-color",item.color);
    polygon(series,item.scores);
    item.scores.forEach(function (score,axis) {
      var value = point(axis,score);
      svg(series,"circle",{cx:value[0],cy:value[1],r:10});
      svg(series,"text",{x:value[0],y:value[1],"dy":".35em","text-anchor":"middle"},String(score));
    });
    caption.querySelector("h2").textContent = item.title;
    caption.querySelector("p").textContent = item.subtitle;
    chart.querySelector("svg").setAttribute("aria-label",item.title + " — " + axes.map(function (lines,axis) {
      return lines.join(" ") + " : " + item.scores[axis] + "/10";
    }).join(" ; "));
  }
  function animate(element, frames, duration) {
    return element.animate(frames,{duration:duration,easing:"ease-out"}).finished;
  }
  async function step(direction, allowExit) {
    if (busy) return;
    if (direction > 0 && !started) {
      startWishlist();
      return;
    }
    var next = index+direction;
    if (next < -1 || next >= charts.length) {
      if (embedded && allowExit) window.parent.postMessage(next < -1 ? "ppfs:wishlist-before" : "ppfs:wishlist-after","*");
      return;
    }
    if (!ready) return;

    busy = true;
    index = next;
    wishlist.hidden = index >= 0;
    hint.hidden = index >= 0;
    comparison.hidden = index < 0;
    if (direction < 0) {
      chartRow.lastElementChild.remove();
    } else {
      var chart = template.content.firstElementChild.cloneNode(true);
      var series = chart.querySelector(".wishlist-radar-series");
      var caption = chart.querySelector("figcaption");
      caption.hidden = !motion.matches;
      drawChart(chart,charts[index]);
      chartRow.appendChild(chart);
      if (!motion.matches) {
        await Promise.all([
          animate(chart,[{transform:"translateX(12%)",opacity:0},{transform:"translateX(0)",opacity:1}],390),
          animate(series,[{transform:"scale(0)",opacity:0},{transform:"scale(1)",opacity:1}],720)
        ]);
        caption.hidden = false;
        if (!motion.matches) await animate(caption,[{transform:"translateY(.8em)",opacity:0},{transform:"translateY(0)",opacity:1}],290);
      }
    }
    busy = false;
  }
  function finishWriting() {
    ready = true;
    if (index === -1) hint.hidden = false;
  }
  function startWriting() {
    body.classList.remove("wishlist-unrolling");
    body.classList.add("wishlist-writing");
    if (motion.matches) finishWriting();
  }
  function startWishlist() {
    started = true;
    wishlist.hidden = false;
    if (motion.matches) startWriting();
    else body.classList.add("wishlist-unrolling");
  }
  wishlist.addEventListener("animationend",function (event) {
    if (event.target === wishlist && event.animationName === "wishlist-unroll") startWriting();
  });
  wishlist.querySelector("li:last-child > span").addEventListener("animationend",function (event) {
    if (event.animationName === "wishlist-ink") finishWriting();
  });
  motion.addEventListener("change",function () {
    if (!started || !motion.matches) return;
    if (body.classList.contains("wishlist-unrolling")) startWriting();
    else finishWriting();
  });
  drawGrid(template.content.querySelector(".wishlist-radar-grid"));

  document.addEventListener("click",function () { if (!embedded) step(1,false); });
  document.addEventListener("keydown",function (event) {
    if (embedded || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
    var back = event.key === "ArrowLeft" || event.key === "PageUp";
    if (!back && event.key !== "ArrowRight" && event.key !== "PageDown" && event.key !== " ") return;
    event.preventDefault();
    if (!event.repeat) step(back ? -1 : 1,false);
  });
  window.addEventListener("message", function (event) {
    if (!embedded || event.source !== window.parent) return;
    if (event.data === "ppfs:wishlist-next") step(1,true);
    else if (event.data === "ppfs:wishlist-back") step(-1,true);
    else if (event.data === "ppfs:wishlist-click") step(1,false);
  });
})();
