/* Atelier : diplômes cliquables (radars Excel et Power Platform), mode Noël et bulle de pensée.
   Piloté par session-carousel.js via window.ppfsAtelier. */
(function () {
  "use strict";
  var workshop = document.getElementById("maker-workshop");
  var thought = document.getElementById("maker-thought");
  var mascot = document.getElementById("session-mascot");
  if (!workshop || !thought || !mascot) return;
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var status = document.getElementById("session-entry-status");
  var cloud = thought.querySelector(".maker-thought-cloud");
  var dots = Array.from(thought.querySelectorAll(".maker-thought-dot"));
  var diplomas = Array.from(workshop.querySelectorAll(".maker-diploma"));
  var panels = {};
  workshop.querySelectorAll(".maker-radar").forEach(function (panel) { panels[panel.dataset.radar] = panel; });

  var axes = [
    ["Accessibilité","métier"], ["Calcul &","analyse"], ["Fiabilité &","auditabilité"],
    ["Automatisation","des processus"], ["Intégration","au SI"], ["Gouvernance &","mise à l’échelle"],
    ["Données non","structurées"], ["Raisonnement","& autonomie"]
  ];
  var radars = {
    "excel": {title:"Excel",subtitle:"Tableur, formules & macros",color:"#59e397",scores:[8,9,6,3,4,3,1,2]},
    "power-platform": {title:"Power Platform",subtitle:"Low code : applications & workflows",color:"#d6a4ff",scores:[5,4,8,9,9,8,2,3]}
  };
  var radarOrder = ["excel","power-platform"];
  var radarStep = 0;
  var noel = false;
  var noelTimer = 0;
  var leaveTimer = 0;
  var bulbsReady = false;

  /* ---------- Radars ---------- */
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
  function buildPanel(name) {
    var panel = panels[name];
    var data = radars[name];
    panel.style.setProperty("--radar-color",data.color);
    panel.innerHTML = '<figcaption><h2></h2><p></p></figcaption>' +
      '<svg viewBox="0 0 480 312" role="img"><g class="maker-radar-grid"></g><g class="maker-radar-series"></g></svg>' +
      '<p class="maker-radar-scale">Échelle de 1 (faible) à 10 (excellent) · évaluation qualitative</p>' +
      '<button type="button" class="maker-radar-close">×</button>';
    panel.querySelector("h2").textContent = data.title;
    panel.querySelector("figcaption p").textContent = data.subtitle;
    var grid = panel.querySelector(".maker-radar-grid");
    var series = panel.querySelector(".maker-radar-series");
    for (var level = 2; level <= 10; level += 2) polygon(grid,axes.map(function () { return level; }));
    axes.forEach(function (lines, axis) {
      var end = point(axis,10);
      svg(grid,"line",{x1:240,y1:156,x2:end[0],y2:end[1]});
      var label = point(axis,11.5);
      var anchor = axis === 0 || axis === 4 ? "middle" : axis < 4 ? "start" : "end";
      var text = svg(grid,"text",{x:label[0],y:label[1]-4,"text-anchor":anchor});
      lines.forEach(function (line, i) { svg(text,"tspan",{x:label[0],dy:i ? 19 : 0},line); });
    });
    polygon(series,data.scores);
    data.scores.forEach(function (score, axis) {
      var value = point(axis,score);
      svg(series,"circle",{cx:value[0],cy:value[1],r:10});
      svg(series,"text",{x:value[0],y:value[1],dy:".35em","text-anchor":"middle"},String(score));
    });
    panel.querySelector("svg").setAttribute("aria-label",data.title + " — " + axes.map(function (lines, axis) {
      return lines.join(" ") + " : " + data.scores[axis] + "/10";
    }).join(" ; "));
    var close = panel.querySelector(".maker-radar-close");
    close.setAttribute("aria-label","Fermer le radar " + data.title);
    close.addEventListener("click",function (event) {
      event.stopPropagation();
      setRadar(name,false);
    });
  }
  function setRadar(name, open) {
    var panel = panels[name];
    if (!panel || panel.hidden === !open) return;
    panel.hidden = !open;
    diplomas.forEach(function (button) {
      if (button.dataset.radar === name) button.setAttribute("aria-expanded",String(open));
    });
    if (!open) return;
    if (status) status.textContent = "Radar " + radars[name].title + " affiché.";
    if (motion.matches) return;
    panel.animate([{opacity:0,transform:"translateY(18px) scale(.96)"},{opacity:1,transform:"none"}],{duration:320,easing:"cubic-bezier(.2,.8,.3,1)"});
    panel.querySelector(".maker-radar-series").animate([{transform:"scale(0)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:720,delay:160,easing:"cubic-bezier(.2,.8,.3,1.1)",fill:"backwards"});
  }
  function closeRadars() {
    var closed = false;
    Object.keys(panels).forEach(function (name) {
      if (!panels[name].hidden) { setRadar(name,false); closed = true; }
    });
    return closed;
  }
  Object.keys(panels).forEach(function (name) { if (radars[name]) buildPanel(name); });
  diplomas.forEach(function (button) {
    button.addEventListener("click",function (event) {
      event.stopPropagation();
      var name = button.dataset.radar;
      if (panels[name]) setRadar(name,panels[name].hidden);
    });
  });
  document.addEventListener("click",function (event) {
    if (event.target instanceof Element && event.target.closest(".maker-radar, .maker-diploma")) return;
    closeRadars();
  });
  document.addEventListener("keydown",function (event) {
    if (event.key === "Escape") closeRadars();
  });

  /* ---------- Décor de Noël ---------- */
  function buildBulbs() {
    if (bulbsReady) return;
    var lights = workshop.querySelector(".maker-noel-lights");
    if (!lights) return;
    var wire = lights.querySelector(".maker-noel-wire");
    var group = lights.querySelector(".maker-noel-bulbs");
    var colors = ["#ff4d5e","#ffd166","#5ee08a","#62c4ff","#ff9f43","#d59bff"];
    var length = wire.getTotalLength();
    if (!length) return;
    var count = Math.round(length/30);
    for (var i = 0; i <= count; i++) {
      var p = wire.getPointAtLength(length*i/count);
      var bulb = svg(group,"g",{transform:"translate(" + p.x.toFixed(1) + " " + p.y.toFixed(1) + ")"});
      svg(bulb,"rect",{x:-2.4,y:-1,width:4.8,height:4.5,rx:1,fill:"#3b3326"});
      svg(bulb,"ellipse",{"class":"maker-noel-bulb",cx:0,cy:7.5,rx:4.4,ry:6.6,fill:colors[i%colors.length],style:"--twinkle:" + ((i*.37)%1.9).toFixed(2) + "s"});
    }
    bulbsReady = true;
  }

  /* ---------- Bulle de pensée ---------- */
  // Le nuage est dimensionné à partir de son texte : la zone utile de bulle-pensee.svg fait 75 % × 68 % de sa boîte.
  var text = cloud.querySelector(".maker-thought-text");
  function unit() { return Math.min(innerHeight/100, innerWidth*.5625/100); }
  function measureCloud(tu) {
    thought.style.setProperty("--tu",tu + "px");
    var width = text.offsetWidth;
    var height = text.offsetHeight;
    var padX = width*.1667;
    var padY = height*.235;
    cloud.style.setProperty("--pad-x",padX + "px");
    cloud.style.setProperty("--pad-y",padY + "px");
    return {width:width+2*padX,height:height+2*padY};
  }
  function layoutThought() {
    var u = unit();
    var host = workshop.getBoundingClientRect();
    var box = mascot.getBoundingClientRect();
    if (!box.width || !host.width) return;
    var W = host.width;
    var x0 = box.left-host.left;
    var y0 = box.top-host.top;
    var bw = box.width;
    var bh = box.height;
    // Tête de l'avatar, bonnet compris (le bonnet dépasse du cadre de l'avatar).
    var head = {left:x0+bw*.12, right:x0+bw*.95, top:y0-bh*.16, chin:y0+bh*.5};
    var top = 1.6*u;
    var margin = 1.6*u;
    var gap = 5*u;
    var base = 1.25*u;
    var size = measureCloud(base);
    // Emplacement à gauche de l'avatar (côté où il regarde), sans couvrir les diplômes ; sinon au-dessus de lui.
    var wall = diplomas.reduce(function (edge, button) {
      return Math.min(edge,button.getBoundingClientRect().left-host.left);
    },head.left);
    var leftLimit = Math.min(head.left,wall)-gap*.4;
    var leftScale = Math.min(1.15,(leftLimit-margin)/size.width,(head.chin-top)/size.height);
    var aboveScale = Math.min(1.15,(W-2*margin)/size.width,(head.top-gap-top)/size.height);
    var side = leftScale >= .6 || leftScale >= aboveScale ? "left" : "above";
    var tu = Math.max(.45*u,base*(side === "left" ? leftScale : aboveScale));
    size = measureCloud(tu);
    var left, y, start, end;
    if (side === "above") {
      start = {x:x0+bw*.62, y:head.top+bh*.05};
      left = Math.min(Math.max(start.x-size.width/2,margin),W-size.width-margin);
      y = Math.max(top,head.top-gap-size.height);
      end = {x:Math.min(Math.max(start.x,left+size.width*.3),left+size.width*.7), y:y+size.height*.93};
    } else {
      start = {x:x0+bw*.2, y:head.top+bh*.1};
      left = Math.max(margin,leftLimit-size.width);
      y = Math.min(Math.max(top,start.y-size.height*.9),head.chin-size.height);
      end = {x:left+size.width*.95, y:y+size.height*.7};
    }
    cloud.style.left = left + "px";
    cloud.style.top = y + "px";
    var sizes = [1.2,1.9,2.8];
    var steps = [.15,.45,.75];
    dots.forEach(function (dot, i) {
      dot.style.setProperty("--dot-x",(start.x+(end.x-start.x)*steps[i]) + "px");
      dot.style.setProperty("--dot-y",(start.y+(end.y-start.y)*steps[i]) + "px");
      dot.style.setProperty("--dot-size",(sizes[i]*tu) + "px");
    });
    cloud.style.transformOrigin = (end.x-left) + "px " + (end.y-y) + "px";
    thought.dataset.side = side;
  }
  function showThought(animate) {
    clearTimeout(leaveTimer);
    thought.classList.remove("is-leaving","is-appearing");
    thought.hidden = false;
    layoutThought();
    if (animate && !motion.matches) {
      void thought.offsetWidth;
      thought.classList.add("is-appearing");
    }
  }
  function hideThought(animate) {
    clearTimeout(leaveTimer);
    if (thought.hidden) return;
    thought.classList.remove("is-appearing");
    if (!animate || motion.matches) {
      thought.hidden = true;
      thought.classList.remove("is-leaving");
      return;
    }
    thought.classList.add("is-leaving");
    leaveTimer = setTimeout(function () {
      thought.hidden = true;
      thought.classList.remove("is-leaving");
    },230);
  }

  /* ---------- Mode Noël ---------- */
  function enterNoel() {
    noel = true;
    clearTimeout(noelTimer);
    workshop.classList.add("is-noel");
    buildBulbs();
    mascot.classList.add("has-noel-hat");
    if (status) status.textContent = "L’atelier passe en mode Noël : le maker pense à sa liste au Père Noël.";
    if (motion.matches) { showThought(false); return; }
    mascot.classList.add("is-getting-hat");
    noelTimer = setTimeout(function () {
      mascot.classList.remove("is-getting-hat");
      showThought(true);
    },750);
  }
  function leaveNoel(animate) {
    noel = false;
    clearTimeout(noelTimer);
    workshop.classList.remove("is-noel");
    mascot.classList.remove("has-noel-hat","is-getting-hat");
    hideThought(animate);
  }
  function setDiplomas(enabled) {
    diplomas.forEach(function (button) { button.disabled = !enabled; });
  }
  addEventListener("resize",function () {
    if (!thought.hidden) requestAnimationFrame(layoutThought);
  });

  window.ppfsAtelier = {
    // Arrivée (ou retour) dans l'atelier : diplômes cliquables, bulle réaffichée sans animation.
    arrive: function () {
      setDiplomas(true);
      if (noel) showThought(false);
    },
    layout: function () {
      if (!thought.hidden) layoutThought();
    },
    // Renvoie false une fois le mode Noël atteint, pour lancer le plongeon.
    advance: function () {
      if (noel) {
        closeRadars();
        return false;
      }
      if (radarStep < radarOrder.length) {
        setRadar(radarOrder[radarStep],true);
        radarStep++;
        return true;
      }
      closeRadars();
      enterNoel();
      return true;
    },
    // Retour : ferme les radars, sinon quitte le mode Noël. Renvoie false s'il n'y avait rien à défaire.
    back: function () {
      if (closeRadars()) {
        if (!noel) radarStep = 0;
        return true;
      }
      if (!noel) return false;
      leaveNoel(true);
      radarStep = 0;
      if (status) status.textContent = "L’atelier retrouve son décor habituel.";
      return true;
    },
    beforeDive: function () {
      closeRadars();
      setDiplomas(false);
      clearTimeout(noelTimer);
      mascot.classList.remove("is-getting-hat");
      hideThought(true);
    },
    reset: function () {
      radarStep = 0;
      closeRadars();
      setDiplomas(false);
      leaveNoel(false);
    }
  };
})();
