(function () {
  "use strict";
  var root = document.getElementById("session-carousel");
  if (!root) return;
  var stage = root.querySelector(".session-carousel-stage");
  var viewport = root.querySelector(".session-carousel-viewport");
  var panels = Array.from(root.querySelectorAll(".session-carousel-panel"));
  var dots = Array.from(root.querySelectorAll("[data-carousel-to]"));
  var toggle = root.querySelector(".session-carousel-toggle");
  var label = root.querySelector(".session-carousel-label");
  var announcement = root.querySelector(".session-carousel-announcement");
  var progress = root.querySelector(".session-carousel-progress");
  var lane = root.querySelector(".session-mascot-lane");
  var mascot = lane.querySelector(".session-mascot");
  document.body.appendChild(lane);
  var names = ["La session", "Les sponsors", "Le self check-in"];
  var motion = matchMedia("(prefers-reduced-motion: reduce)");
  var rig = {};
  mascot.querySelectorAll("[data-rig]").forEach(function (part) { rig[part.dataset.rig] = part; });
  var timing = { observe: 800, walk: 0, wait: 0, grab: 300, pull: 2500, firstTug: 450, stuck: 300, release: 250, turn: 220 };
  var walkEnd = timing.observe + timing.walk;
  var grabStart = walkEnd + timing.wait;
  var pullStart = grabStart + timing.grab;
  var duration = pullStart + timing.pull;
  var firstTugShare = .06;
  var walkSpeed = 55;
  var walkStride = 44;
  var walkRamp = 350;
  var walkMotion;
  var lastFeet = { front: { dx: 0, dy: 0, lift: 0, angle: 0 }, back: { dx: 0, dy: 0, lift: 0, angle: 0 } };
  var lastWalkLift = 0;
  var lastWalkStrength = 0;
  var manualDuration = 1500;
  var width = lane.clientWidth;
  var current = 0;
  var nextIndex = null;
  var queuedTarget = null;
  var mode = "auto";
  var elapsed = 0;
  var manualElapsed = 0;
  var lastTime = 0;
  var frame = 0;
  var lastPercent = -1;
  var manualPause = false;
  var manualNavigation = false;
  var panelFocused = false;
  var mascotX = 8;
  var cycleStartX = 8;
  var lobbyGreetingDuration = 1740;
  var lobbyGreetingCue = null;
  var lobbyGreetingElapsed = null;
  function clamp(value, min, max) { return Math.max(min, Math.min(max, value)); }
  function mix(a, b, amount) { return a + (b - a) * amount; }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function setArm(side, shoulder, elbow, hand) {
    var path = "M" + shoulder[0] + " " + shoulder[1] + "Q" + elbow[0] + " " + elbow[1] + " " + hand[0] + " " + hand[1];
    rig[side + "-outline"].setAttribute("d", path);
    rig[side + "-skin"].setAttribute("d", path);
    rig["hand-" + side].setAttribute("transform", "translate(" + hand[0] + " " + hand[1] + ")");
  }
  function shoulderPoint(x, angle) {
    var radians = angle * Math.PI / 180;
    return [40 + (x - 40) * Math.cos(radians) + 21 * Math.sin(radians), 77 + (x - 40) * Math.sin(radians) - 21 * Math.cos(radians)];
  }
  function createWalkModel(distance, pixelsPerSecond) {
    var acceleration = pixelsPerSecond / 1000 / walkRamp;
    var ramp = distance ? Math.min(walkRamp, Math.sqrt(distance / acceleration)) : 0;
    var speed = acceleration * ramp;
    var rampDistance = acceleration * ramp * ramp / 2;
    var cruise = speed ? Math.max(0, (distance - 2 * rampDistance) / speed) : 0;
    return { distance: distance, acceleration: acceleration, ramp: ramp, speed: speed, rampDistance: rampDistance, cruise: cruise, duration: 2 * ramp + cruise };
  }
  function walkTimeAtDistance(distance) {
    var m = walkMotion;
    if (!m.distance) return 0;
    var d = clamp(distance, 0, m.distance);
    if (d < m.rampDistance) return Math.sqrt(2 * d / m.acceleration);
    if (d > m.distance - m.rampDistance) return m.duration - Math.sqrt(2 * (m.distance - d) / m.acceleration);
    return m.ramp + (d - m.rampDistance) / m.speed;
  }
  function configureWalk(keepPosition) {
    var oldWalkEnd = walkEnd;
    var oldDuration = timing.walk;
    var wasWalking = mode === "auto" && elapsed >= timing.observe && elapsed < oldWalkEnd;
    var covered = Math.max(0, mascotX - cycleStartX);
    var distance = Math.max(0, width - 64 - cycleStartX);
    walkMotion = createWalkModel(distance, walkSpeed);
    timing.walk = walkMotion.duration;
    walkEnd = timing.observe + timing.walk;
    grabStart = walkEnd + timing.wait;
    pullStart = grabStart + timing.grab;
    duration = pullStart + timing.pull;
    if (keepPosition && mode === "auto") {
      if (wasWalking) elapsed = timing.observe + walkTimeAtDistance(covered);
      else if (elapsed >= oldWalkEnd) elapsed += timing.walk - oldDuration;
    }
  }
  function walkPosition(time, model) {
    var m = model || walkMotion;
    var t = clamp(time, 0, m.duration);
    if (t <= m.ramp) return m.acceleration * t * t / 2;
    if (t <= m.ramp + m.cruise) return m.rampDistance + m.speed * (t - m.ramp);
    return m.distance - m.acceleration * Math.pow(m.duration - t, 2) / 2;
  }
  function walkVelocity(time, model) {
    var m = model || walkMotion;
    var t = clamp(time, 0, m.duration);
    if (t < m.ramp) return m.acceleration * t;
    if (t <= m.ramp + m.cruise) return m.speed;
    return m.acceleration * (m.duration - t);
  }
  function walkingFoot(distance, offset, strength, direction) {
    var ground = direction || { x: 1, y: 0 };
    var phase = (distance / walkStride + .25 + offset) % 1;
    var along;
    if (phase < .5) {
      along = (walkStride / 4 - walkStride * phase) / .8;
      return { dx: along * ground.x, dy: along * ground.y, lift: 0, angle: 0, planted: true };
    }
    var swing = (phase - .5) * 2;
    var landing = swing * swing * (3 - 2 * swing);
    along = (-walkStride / 4 - walkStride * swing / 2 + walkStride * landing) / .8;
    return { dx: along * ground.x, dy: along * ground.y, lift: Math.pow(Math.sin(Math.PI * swing), 2) * 5 * strength, angle: -Math.sin(Math.PI * 2 * swing) * 10 * strength, planted: false };
  }
  function drawLeg(side, hipX, hipY, foot, bend) {
    var x = hipX + foot.dx;
    var y = 94 + foot.dy - foot.lift;
    var dx = x - hipX;
    var dy = y - hipY;
    var distance = Math.max(.001, Math.hypot(dx, dy));
    var kneeOffset = Math.sqrt(Math.max(0, 12.5 * 12.5 - distance * distance / 4)) * bend;
    var kneeX = (hipX + x) / 2 + dy / distance * kneeOffset;
    var kneeY = (hipY + y) / 2 - dx / distance * kneeOffset;
    rig["leg-" + side + "-line"].setAttribute("d", "M" + hipX + " " + hipY + "L" + kneeX + " " + kneeY + "L" + x + " " + y);
    rig["foot-" + side].setAttribute("d", "M" + (x - 3) + " " + (y + 2) + "h9");
    rig["foot-" + side].setAttribute("transform", "rotate(" + foot.angle + " " + x + " " + (y + 2) + ")");
    var planted = foot.planted && foot.lift < .01 ? "true" : "false";
    if (rig["leg-" + side].dataset.planted !== planted) rig["leg-" + side].dataset.planted = planted;
  }
  function renderWalkingFeet(distance, strength, direction) {
    var front = walkingFoot(distance, 0, strength, direction);
    var back = walkingFoot(distance, .5, strength, direction);
    var support = front.planted ? front : back;
    var hipHeight = Math.sqrt(Math.max(0, 25 * 25 - support.dx * support.dx)) - .6;
    var hipY = mix(77, 94 + support.dy - hipHeight, strength);
    drawLeg("front", 34, hipY, front, strength);
    drawLeg("back", 44, hipY, back, strength);
    lastFeet = { front: front, back: back };
    lastWalkLift = 77 - hipY;
    lastWalkStrength = strength;
    return lastWalkLift;
  }
  function renderStandingFeet(pose, t, context) {
    var settleTime = context ? context.settleTime : motion.matches ? 280 : mode === "manual" ? manualElapsed : pose === "grab" ? t * timing.grab : pose === "observe" ? t * (timing.observe - timing.turn) : pose === "greeting" ? t : 280;
    var first = lastFeet.front.lift >= lastFeet.back.lift ? "front" : "back";
    var remaining = 1 - ease(clamp(settleTime / 280, 0, 1));
    var lift = lastWalkLift * remaining;
    ["front", "back"].forEach(function (side) {
      var u = clamp((settleTime - (side === first ? 0 : 140)) / 140, 0, 1);
      var foot = lastFeet[side];
      var amount = ease(u);
      var needsGather = Math.abs(foot.dx) > .01 || Math.abs(foot.dy) > .01 || foot.lift > .01;
      var gathered = {
        dx: foot.dx * (1 - amount),
        dy: foot.dy * (1 - amount),
        lift: foot.lift * (1 - amount) + (needsGather ? Math.sin(u * Math.PI) * 3 : 0),
        angle: foot.angle * (1 - amount),
        planted: !needsGather || u === 0 && foot.lift < .01 || u === 1
      };
      drawLeg(side, side === "front" ? 34 : 44, 77 - lift, gathered, lastWalkStrength * remaining);
    });
    if (settleTime >= 280) {
      lastFeet = { front: { dx: 0, dy: 0, lift: 0, angle: 0 }, back: { dx: 0, dy: 0, lift: 0, angle: 0 } };
      lastWalkLift = 0;
      lastWalkStrength = 0;
    }
    return lift;
  }
  function renderMascot(pose, t, handX, context) {
    var actorX = context ? context.x : mascotX;
    var actorWidth = context ? context.width : width;
    var actorScale = context ? context.scale : 1;
    var distanceWalked = pose === "walk" ? context ? context.distance : Math.max(0, actorX - cycleStartX) : 0;
    var walkingStrength = pose === "walk" ? context ? context.strength : clamp(walkVelocity(t * timing.walk) / (walkSpeed / 1000), 0, 1) : 0;
    var steps = distanceWalked / walkStride * Math.PI * 2;
    var swing = pose === "walk" ? Math.sin(steps) * walkingStrength : 0;
    var strainLoad = pose === "strain" ? Math.sin(t * Math.PI) : 0;
    var faceEffort = pose === "strain" ? .35 + .65 * strainLoad : pose === "pull" ? Math.sin(t * Math.PI) * .45 : pose === "stuck" ? .7 : 0;
    var bob = pose === "walk" ? 0 : pose === "pull" || pose === "strain" ? Math.sin(t * Math.PI) * .8 : 0;
    var release = pose === "coast" ? ease(clamp(t * (timing.pull / 2) / timing.release, 0, 1)) : 0;
    var legAngle = pose === "walk" ? 0 : pose === "strain" ? -12 - strainLoad * 12 : pose === "pull" ? -10 - Math.sin(t * Math.PI) * 8 : pose === "stuck" ? -10 : pose === "grab" ? -10 * ease(t) : pose === "coast" ? mix(-10, 0, release) : 0;
    var headAngle = pose === "bench" ? mix(2, -7, ease(t)) : pose === "observe" ? -2 + Math.sin(t * Math.PI) * 2 : pose === "wait" ? -2 : pose === "strain" ? 8 + strainLoad * 4 : pose === "pull" || pose === "stuck" ? 8 : 2;
    if (pose === "coast") headAngle = mix(8, -2, release);
    var turn = pose === "observe" ? 1 : pose === "coast" ? release : 0;
    if (pose === "turn" || pose === "farewell") turn = 1 - ease(t);
    else if (pose === "wait") turn = ease(clamp(t * timing.wait / timing.turn, 0, 1));
    else if (pose === "turn-back") turn = ease(t);
    if (context && context.facing === "back") turn = 1;
    var frontHand = [29, 76];
    var backHand = [53, 74];
    var frontElbow = [23, 67];
    var backElbow = [58, 65];
    var waveLift = 0;
    var wave = 0;
    var greetingTurn = pose === "greeting" ? ease(clamp(t / 280,0,1)) * (1 - ease(clamp((t - 1430) / 310,0,1))) : 0;
    if (pose === "walk") {
      frontHand = [29 + swing * 10, 76 - Math.cos(steps) * walkingStrength * 2];
      backHand = [53 - swing * 10, 74 + Math.cos(steps) * walkingStrength * 2];
      frontElbow = [23 + swing * 4 + walkingStrength * 2, 67 - walkingStrength * 2];
      backElbow = [58 - swing * 4 - walkingStrength * 3, 65];
    } else if (pose === "door") {
      var localHandX = (context.hand.x - actorX) / (.8 * actorScale);
      var localHandY = (context.hand.y - context.footY + 80 * actorScale) / (.8 * actorScale);
      frontHand = [mix(29, localHandX, context.reach), mix(76, localHandY, context.reach)];
      frontElbow = [mix(29, localHandX, .5), mix(56, localHandY, .5) + 5];
    } else if (pose === "grab") {
      frontHand = [mix(29, 80, t), mix(76, 58, t)];
      backHand = [mix(53, 80, t), mix(74, 66, t)];
      frontElbow = [mix(23, 54, t), 65];
      backElbow = [mix(58, 67, t), 62];
    } else if (pose === "pull" || pose === "strain" || pose === "stuck") {
      var wrist = (handX - actorX) / (.8 * actorScale);
      frontHand = [wrist, 58];
      backHand = [wrist, 66];
      frontElbow = [mix(29, wrist, .5), 66];
      backElbow = [mix(49, wrist, .5), 61];
    } else if (pose === "coast") {
      frontHand = [mix(80, 29, release), mix(58, 76, release)];
      backHand = [mix(80, 53, release), mix(66, 74, release)];
      frontElbow = [mix(54.5, 23, release), mix(66, 67, release)];
      backElbow = [mix(64.5, 58, release), mix(61, 65, release)];
    } else if (pose === "farewell" || pose === "greeting") {
      if (pose === "greeting") {
        waveLift = ease(clamp((t - 280) / 360,0,1)) * (1 - ease(clamp((t - 1220) / 320,0,1)));
        wave = Math.sin(Math.max(0,t - 590) * 2 * Math.PI / 500);
      } else {
        waveLift = ease(clamp((context.farewellTime - 400) / 520,0,1));
        wave = Math.sin(Math.max(0,context.farewellTime - 920) * 2 * Math.PI / 840);
      }
      frontElbow = [mix(23,18,waveLift),mix(67,55,waveLift)];
      frontHand = [mix(29,14 + 6 * wave,waveLift),mix(76,35 + 2 * wave * wave,waveLift)];
    }
    var upperLift = pose === "walk" ? renderWalkingFeet(distanceWalked, walkingStrength, context && context.ground ? {x:context.ground.x * (context.mirror ? -1 : 1), y:context.ground.y} : null) : renderStandingFeet(pose, t, context);
    rig["upper-body"].setAttribute("transform", "translate(0 " + (-upperLift) + ")");
    var actorY = context ? context.footY - 80 * actorScale - bob * actorScale : -bob;
    mascot.style.transform = "translate3d(" + (actorX + (context && context.mirror ? 64 * actorScale : 0)) + "px," + actorY + "px,0)" + (context ? " scale(" + (context.mirror ? -actorScale : actorScale) + "," + actorScale + ")" : "");
    rig["leg-front"].setAttribute("transform", "rotate(" + legAngle + " 34 77)");
    rig["leg-back"].setAttribute("transform", "rotate(" + (-legAngle) + " 44 77)");
    var backFacing = turn >= .5;
    var turnScale = .16 + .84 * Math.abs(Math.cos(Math.PI * turn));
    if (pose === "greeting") turnScale = 1 - .38 * Math.sin(Math.PI * greetingTurn);
    var turnTransform = "translate(40 0) scale(" + turnScale + " 1) translate(-40 0) ";
    var bodyLean = pose === "strain" ? -14 - strainLoad * 14 + Math.sin(t * Math.PI * 8) * strainLoad * 1.3 : pose === "pull" ? -14 - Math.sin(t * Math.PI) * 5 : pose === "stuck" ? -14 - Math.sin(t * Math.PI * 4) : pose === "bench" ? -2 * ease(t) : pose === "door" ? context.reach * 3 : pose === "grab" ? -14 * ease(t) : pose === "coast" ? mix(-14, 0, release) : pose === "walk" ? walkingStrength * 3 : 0;
    var bodyTransform = turnTransform + "rotate(" + bodyLean + " 40 77)";
    var shoulderTurn = pose === "grab" ? ease(clamp((t - .6) / .4, 0, 1)) : pose === "pull" || pose === "strain" || pose === "stuck" || pose === "coast" ? 1 : 0;
    var headDirection = shoulderTurn >= .5 ? -1 : 1;
    var headScale = backFacing ? turnScale : turnScale * headDirection * (.2 + .8 * Math.abs(Math.cos(Math.PI * shoulderTurn)));
    var benchTurn = pose === "bench" ? ease(clamp(t / .4, 0, 1)) : 0;
    if (pose === "bench") headScale *= .16 + .84 * Math.abs(Math.cos(Math.PI * benchTurn));
    var headTransform = "translate(" + (-6 * strainLoad) + " " + (2 * strainLoad) + ") translate(40 0) scale(" + headScale + " 1) translate(-40 0) rotate(" + headAngle + " 40 44)";
    var profileFacing = !backFacing && pose !== "observe" && pose !== "farewell" && (pose !== "bench" || benchTurn < .5);
    if (pose === "greeting") profileFacing = greetingTurn < .5;
    rig.body.setAttribute("transform", bodyTransform);
    rig["body-back"].setAttribute("transform", bodyTransform);
    rig.head.setAttribute("transform", headTransform);
    rig["head-back"].setAttribute("transform", headTransform);
    rig["head-profile"].setAttribute("transform", headTransform);
    rig.body.style.display = backFacing ? "none" : "";
    rig.head.style.display = backFacing || profileFacing ? "none" : "";
    rig["body-back"].style.display = backFacing ? "" : "none";
    rig["head-back"].style.display = backFacing ? "" : "none";
    rig["head-profile"].style.display = profileFacing ? "" : "none";
    var facing = backFacing ? "screen" : profileFacing ? headDirection < 0 ? "left" : "right" : "audience";
    if (context && context.mirror && facing !== "screen" && facing !== "audience") facing = facing === "right" ? "left" : "right";
    if (mascot.dataset.facing !== facing) mascot.dataset.facing = facing;
    rig.gaze.setAttribute("transform", "translate(" + (pose === "bench" ? -3 * ease(t) : pose === "coast" ? -Math.sin(t * Math.PI) * 3 : pose === "observe" && actorX > actorWidth / 2 ? -3 : 0) + " 0)");
    rig["profile-eye"].setAttribute("transform", "translate(51 28) scale(1 " + (1 - faceEffort * .55) + ") translate(-51 -28)");
    rig["profile-brow"].setAttribute("d", "M46 " + (20 + faceEffort * 3) + "q6 " + (-2 - faceEffort * 3) + " 10 " + (2 - faceEffort * 3));
    rig["profile-mouth"].setAttribute("opacity", String(1 - faceEffort));
    rig["profile-grit"].setAttribute("opacity", String(faceEffort));
    rig["profile-sweat"].setAttribute("opacity", String(faceEffort));
    rig["effort-lines"].setAttribute("opacity", String(strainLoad * .85));
    setArm("front", pose === "strain" ? shoulderPoint(29, bodyLean) : [29, 56], frontElbow, frontHand);
    setArm("back", pose === "strain" ? shoulderPoint(49, bodyLean) : [49, 56], backElbow, backHand);
    if (waveLift > .8) rig["hand-front"].setAttribute("transform","translate("+frontHand.join(" ")+") rotate("+(wave * 24)+")");
    if (pose === "bench") {
      var rest = ease(t);
      var point = function (a,b) { return [mix(a[0],b[0],rest),mix(a[1],b[1],rest)]; };
      var frontControls = [point([26,61.5],[21,61]),point([26,66.5],[18,71]),point([26,71.5],[16,58]),point([29,76],[21,41])];
      var backControls = [point([53.5,60.5],[69,60]),point([54.5,65],[72,70]),point([55.5,69.5],[55,74]),point([53,74],[37,71])];
      [["front",[29,56],frontControls],["back",[49,56],backControls]].forEach(function (arm) {
        var q = arm[2];
        var d = "M"+arm[1].join(" ")+"Q"+q[0].join(" ")+" "+q[1].join(" ")+"Q"+q[2].join(" ")+" "+q[3].join(" ");
        rig[arm[0]+"-outline"].setAttribute("d",d);
        rig[arm[0]+"-skin"].setAttribute("d",d);
        rig["hand-"+arm[0]].setAttribute("transform","translate("+q[3].join(" ")+")");
      });
      if (rig["upper-body"].lastElementChild !== rig["arm-back"]) rig["upper-body"].appendChild(rig["arm-back"]);
    }
    var resting = pose === "bench" ? "bench" : "";
    if (mascot.dataset.rest !== resting) mascot.dataset.rest = resting;
    ["front","back"].forEach(function (side) {
      var openPalm = resting === "bench" || (side === "front" && waveLift > .8);
      Array.from(rig["hand-"+side].children).forEach(function (part) {
        var palm=part.classList.contains("bench-palm");
        part.style.display=openPalm?(palm?"inline":"none"):(palm?"none":"");
      });
    });
    if (!context && root.dataset.phase !== pose) root.dataset.phase = pose;
  }
  function renderProgress() {
    var fraction = Math.min(1, elapsed / duration);
    root.style.setProperty("--session-progress", String(fraction * 100));
    var percent = Math.floor(fraction * 100);
    if (percent !== lastPercent) {
      progress.setAttribute("aria-valuenow", String(percent));
      lastPercent = percent;
    }
  }
  function prepareTransition(target) {
    if (nextIndex === target) return;
    nextIndex = target;
    panels[target].classList.add("is-entering");
    panels[target].inert = true;
    panels[target].setAttribute("aria-hidden", "true");
    root.dataset.transitionTo = String(target);
  }
  function renderPanels(p) {
    panels[current].style.transform = "translate3d(" + (-width * p) + "px,0,0)";
    if (nextIndex !== null) panels[nextIndex].style.transform = "translate3d(" + (width * (1 - p)) + "px,0,0)";
  }
  function scheduleLobbyGreeting() {
    lobbyGreetingElapsed = null;
    lobbyGreetingCue = Math.random() < .6 ? .25 + .4 * Math.random() : null;
  }
  function commitSlide(index, announce) {
    current = index;
    nextIndex = null;
    mode = "auto";
    elapsed = 0;
    manualElapsed = 0;
    cycleStartX = mascotX;
    configureWalk(false);
    scheduleLobbyGreeting();
    panels.forEach(function (panel, position) {
      var active = position === current;
      panel.classList.toggle("is-active", active);
      panel.classList.remove("is-entering");
      panel.style.removeProperty("transform");
      panel.setAttribute("aria-hidden", String(!active));
      panel.inert = !active;
    });
    dots.forEach(function (dot, position) {
      if (position === current) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    label.textContent = "0" + (current + 1) + " / 03 · " + names[current];
    root.dataset.slide = String(current);
    delete root.dataset.transitionTo;
    if (announce) announcement.textContent = names[current] + ", écran " + (current + 1) + " sur 3";
    var pending = queuedTarget;
    queuedTarget = null;
    if (pending !== null && pending !== current) beginManual(pending);
    else manualNavigation = false;
  }
  function beginManual(target) {
    if (motion.matches) {
      commitSlide(target, true);
      return;
    }
    mode = "manual";
    manualElapsed = 0;
    prepareTransition(target);
  }
  function renderTimeline(time) {
    if (motion.matches) {
      panels[current].style.transform = "translate3d(0,0,0)";
      renderMascot("observe", 0, null);
      return;
    }
    if (mode === "manual") {
      renderPanels(ease(clamp(manualElapsed / manualDuration, 0, 1)));
      renderMascot("observe", 0, null);
      return;
    }
    if (time < timing.observe) {
      mascotX = cycleStartX;
      if (time < timing.observe - timing.turn) renderMascot("observe", time / (timing.observe - timing.turn), null);
      else renderMascot("turn", (time - timing.observe + timing.turn) / timing.turn, null);
    } else if (time < walkEnd) {
      var walkTime = time - timing.observe;
      mascotX = cycleStartX + walkPosition(walkTime);
      if (lobbyGreetingElapsed !== null) renderMascot("greeting", lobbyGreetingElapsed, null);
      else renderMascot("walk", walkTime / timing.walk, null);
    } else if (time < pullStart) {
      prepareTransition((current + 1) % panels.length);
      renderPanels(0);
      mascotX = Math.max(8, width - 64);
      renderMascot("grab", (time - grabStart) / timing.grab, null);
    } else {
      prepareTransition((current + 1) % panels.length);
      var pullTime = time - pullStart;
      var halfDuration = timing.pull / 2;
      var secondStart = timing.firstTug + timing.stuck;
      var p;
      var pose;
      var effort;
      if (pullTime < timing.firstTug) {
        effort = pullTime / timing.firstTug;
        p = firstTugShare * ease(effort);
        pose = "strain";
      } else if (pullTime < secondStart) {
        effort = (pullTime - timing.firstTug) / timing.stuck;
        p = firstTugShare;
        pose = "stuck";
      } else if (pullTime < halfDuration) {
        effort = (pullTime - secondStart) / (halfDuration - secondStart);
        var remainingTravel = .5 - firstTugShare;
        var launchSlope = 1.5 * (halfDuration - secondStart) / ((timing.pull - halfDuration) * remainingTravel);
        // Match the second tug's release speed to the coasting curve.
        p = firstTugShare + remainingTravel * ((launchSlope - 2) * effort * effort * effort + (3 - launchSlope) * effort * effort);
        pose = "pull";
      } else {
        effort = (pullTime - halfDuration) / (timing.pull - halfDuration);
        p = .5 + .5 * (1 - Math.pow(1 - effort, 3));
        pose = "coast";
      }
      var edgeX = width * (1 - p);
      renderPanels(p);
      mascotX = clamp(width * (1 - Math.min(p, .5)) - 64, 8, Math.max(8, width - 64));
      if (pose === "strain") mascotX -= Math.sin(effort * Math.PI) * 6;
      if (pose === "stuck") mascotX -= Math.sin(effort * Math.PI) * 4;
      renderMascot(pose, effort, pose === "coast" ? null : edgeX);
    }
  }
  function renderScene() {
    renderTimeline(elapsed);
    renderProgress();
    root.dataset.mode = mode;
  }
  function advance(delta) {
    if (mode === "manual") {
      manualElapsed = Math.min(manualDuration, manualElapsed + delta);
      if (manualElapsed >= manualDuration) commitSlide(nextIndex, true);
    } else {
      if (!motion.matches && timing.walk >= 2400 && elapsed < walkEnd) {
        if (lobbyGreetingCue !== null) {
          var cue = timing.observe + lobbyGreetingCue * timing.walk;
          if (elapsed + delta >= cue && elapsed <= cue) {
            delta -= cue - elapsed;
            elapsed = cue;
            lobbyGreetingCue = null;
            lobbyGreetingElapsed = 0;
          }
        }
        if (lobbyGreetingElapsed !== null) {
          // Pause the walking timeline, not the clock that animates the greeting.
          var greetingDelta = Math.min(delta,lobbyGreetingDuration - lobbyGreetingElapsed);
          lobbyGreetingElapsed += greetingDelta;
          delta -= greetingDelta;
          if (lobbyGreetingElapsed === lobbyGreetingDuration) lobbyGreetingElapsed = null;
        }
      } else lobbyGreetingElapsed = null;
      elapsed = Math.min(duration, elapsed + delta);
      if (elapsed >= duration) {
        if (!motion.matches) mascotX = clamp(width / 2 - 64, 8, Math.max(8, width - 64));
        commitSlide((current + 1) % panels.length, false);
      }
    }
  }
  function paused() {
    if (sessionView === "workshop") return true;
    if (sessionView === "slide") {
      return document.hidden || (slideTransition ? !slideTransition.ready : !isFarewellSlide() || motion.matches);
    }
    if (sessionView === "entering" || sessionView === "diving") return document.hidden;
    return (manualPause && !manualNavigation) || panelFocused || document.hidden;
  }
  function tick(now) {
    frame = 0;
    var delta = Math.max(0, now - lastTime);
    if (sessionView === "entering") {
      entry.elapsed += delta;
      renderEntryFrame();
    } else if (sessionView === "diving") {
      dive.elapsed += delta;
      renderFrameDive();
    } else if (sessionView === "slide" && slideTransition && slideTransition.ready) {
      slideTransition.elapsed += delta;
      renderSlideTransition();
    } else if (sessionView === "slide" && isFarewellSlide()) {
      farewellElapsed += delta;
      renderFarewell();
    } else if (sessionView === "lobby") {
      advance(delta);
      renderScene();
    }
    lastTime = now;
    root.dataset.paused = String(paused());
    if (!paused()) frame = requestAnimationFrame(tick);
  }
  function stopClock() {
    var now = performance.now();
    if (frame) {
      cancelAnimationFrame(frame);
      frame = 0;
      if (sessionView === "entering") entry.elapsed += Math.max(0, now - lastTime);
      else if (sessionView === "diving") dive.elapsed += Math.max(0, now - lastTime);
      else if (sessionView === "slide" && slideTransition) slideTransition.elapsed += Math.max(0, now - lastTime);
      else if (sessionView === "lobby") advance(Math.max(0, now - lastTime));
    }
    lastTime = now;
  }
  function startClock() {
    root.dataset.paused = String(paused());
    lastTime = performance.now();
    if (!paused()) frame = requestAnimationFrame(tick);
  }
  function syncPlayback() {
    stopClock();
    if (sessionView === "entering") renderEntryFrame();
    else if (sessionView === "diving") renderFrameDive();
    else if (sessionView === "slide" && slideTransition && slideTransition.ready) renderSlideTransition();
    else if (sessionView === "lobby") renderScene();
    startClock();
  }
  function requestSlide(index) {
    if (sessionView !== "lobby") return;
    stopClock();
    lobbyGreetingElapsed = null;
    if (nextIndex !== null) {
      queuedTarget = index;
      manualNavigation = true;
    }
    else if (index === current) {
      elapsed = 0;
      cycleStartX = mascotX;
      configureWalk(false);
      scheduleLobbyGreeting();
      manualNavigation = false;
    } else {
      manualNavigation = true;
      beginManual(index);
    }
    renderScene();
    startClock();
  }
  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () { requestSlide(index); });
    dot.addEventListener("keydown", function (event) {
      var next;
      if (event.key === "ArrowRight") next = (index + 1) % panels.length;
      else if (event.key === "ArrowLeft") next = (index + panels.length - 1) % panels.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = panels.length - 1;
      else return;
      event.preventDefault();
      dots[next].focus();
      requestSlide(next);
    });
  });
  toggle.addEventListener("click", function () {
    manualPause = !manualPause;
    manualNavigation = false;
    toggle.textContent = manualPause ? "Reprendre" : "Pause";
    toggle.setAttribute("aria-pressed", String(manualPause));
    toggle.setAttribute("aria-label", manualPause ? "Reprendre le défilement" : "Mettre le défilement en pause");
    syncPlayback();
  });
  stage.addEventListener("focusin", function () { panelFocused = true; syncPlayback(); });
  stage.addEventListener("focusout", function () {
    queueMicrotask(function () {
      panelFocused = stage.contains(document.activeElement);
      syncPlayback();
    });
  });
  document.addEventListener("visibilitychange", syncPlayback);
  function measureScene() {
    if (sessionView !== "lobby") return;
    var previousWidth = width;
    width = lane.clientWidth;
    root.style.setProperty("--session-screen-width", width + "px");
    root.style.setProperty("--session-screen-inset", stage.getBoundingClientRect().left + "px");
    cycleStartX = clamp(cycleStartX, 8, Math.max(8, width - 64));
    mascotX = clamp(mascotX, 8, Math.max(8, width - 64));
    if (!walkMotion || width !== previousWidth) configureWalk(true);
    renderScene();
  }
  var sceneObserver = new ResizeObserver(measureScene);
  sceneObserver.observe(root);
  sceneObserver.observe(lane);
  motion.addEventListener("change", function () {
    if (sessionView !== "lobby") {
      if (sessionView === "entering" && motion.matches) {
        stopClock();
        finishWorkshopEntry();
      } else if (sessionView === "diving" && motion.matches) {
        stopClock();
        showFirstSlide();
      } else if (sessionView === "slide" && slideTransition && slideTransition.ready && motion.matches) {
        stopClock();
        finishSlideTransition(true);
      } else if (sessionView === "slide" && isFarewellSlide()) {
        stopClock();
        farewellElapsed = Math.max(farewellElapsed,920);
        renderFarewell();
        startClock();
      }
      return;
    }
    stopClock();
    if (motion.matches) {
      lobbyGreetingCue = null;
      lobbyGreetingElapsed = null;
    }
    if (nextIndex !== null) {
      var target = nextIndex;
      queuedTarget = null;
      commitSlide(target, mode === "manual");
    }
    renderScene();
    startClock();
  });
  var sessionView = "lobby";
  var entryButton = document.getElementById("session-start-button");
  var entryScene = document.getElementById("session-entry-scene");
  var workshopLabel = entryScene.getAttribute("aria-label");
  var entryCamera = document.getElementById("session-entry-camera");
  var entryBackdrop = document.getElementById("entry-backdrop");
  var roomPortal = document.getElementById("entry-room-portal");
  var workshop = document.getElementById("maker-workshop");
  var roomActors = document.getElementById("maker-room-actors");
  var fourthFrame = document.getElementById("maker-frame-4");
  var frameMat = fourthFrame.querySelector(".maker-frame-mat");
  var slideStage = document.getElementById("session-slide-stage");
  var slideFrame = slideStage.querySelector(".session-slide-page");
  var slideEffect = document.getElementById("session-slide-effect");
  // Types : "gifts" (cadeaux cliquables), "steps" (chaque clic ou touche fait avancer la slide),
  // "wishlist" (ancienne slide 1, à réinsérer au besoin : ["slides/slide-01.html","Les Maker font leur liste au Père Noël.","wishlist"]).
  // La liste au Père Noël et les radars Excel / Power Platform sont dans l'atelier (assets/js/atelier-noel.js).
  // Les bulles des parents sont dans la slide 4 ; l'ancienne slide 5 reste disponible : ["slides/slide-05.html","Le Père Noël n’existe pas","steps"].
  var presentationSlides = [
    ["slides/slide-02.html","Livraison de cadeaux du Père Noël","gifts"],
    ["slides/slide-03.html","Le Père Noël n’existe pas.","gifts"],
    ["slides/slide-04.html","Gouverner c’est aider à utiliser","gifts"],
    ["slides/slide-06.html","Conclusion"]
  ];
  var atelier = window.ppfsAtelier || null;
  // Une commande envoyée pendant le chargement de la slide (mouvement réduit) attend la fin du chargement.
  var slideReady = false;
  var slideQueue = [];
  function watchSlideLoad(frame) {
    slideReady = false;
    slideQueue = [];
    frame.addEventListener("load",function () {
      if (frame !== slideFrame) return;
      slideReady = true;
      var queued = slideQueue;
      slideQueue = [];
      queued.forEach(sendSlideCommand);
    },{once:true});
  }
  var slideTricks = [
    {name:"cartwheel",duration:1000,draw:drawCartwheel},
    {name:"dive",duration:1150,draw:drawSlideDive},
    {name:"portal",duration:1900,draw:drawSlidePortal}
  ];
  var lastSlideTrick = null;
  var slideIndex = 0;
  var slideTransition = null;
  var farewellElapsed = 0;
  var dive = null;
  var doorLeaf = document.getElementById("entry-door-leaf");
  var doorFrame = document.getElementById("entry-door-frame");
  var doorShadow = document.getElementById("entry-door-shadow");
  var entryStatus = document.getElementById("session-entry-status");
  var entryError = document.getElementById("session-entry-error");
  var entry = null;
  function setSessionView(view) {
    sessionView = view;
    document.body.dataset.sessionView = view;
  }
  function renderActorFrame(actor) {
    renderMascot(actor.pose, actor.phase || 0, null, actor);
    var arms = document.getElementById("maker-bench-arms");
    if (actor.pose !== "bench") {
      arms.setAttribute("hidden","");
      return;
    }
    arms.removeAttribute("hidden");
    document.getElementById("maker-arm-projection").setAttribute("transform","translate("+actor.x+" "+(actor.footY-80*actor.scale)+") scale("+(.8*actor.scale)+")");
    document.getElementById("maker-arm-lift").setAttribute("transform",rig["upper-body"].getAttribute("transform")||"");
    document.getElementById("maker-arm-contact-shadow").setAttribute("opacity",String(ease(actor.phase||0)*.22));
  }
  function sceneCamera(scale, centerX, centerY, screenX, screenY) {
    return { scale: scale, x: screenX - centerX * scale, y: screenY - centerY * scale };
  }
  function cameraMix(a, b, t) {
    return { scale: mix(a.scale, b.scale, t), x: mix(a.x, b.x, t), y: mix(a.y, b.y, t) };
  }
  function setCamera(camera) {
    entryCamera.style.transform = "translate3d(" + camera.x + "px," + camera.y + "px,0) scale(" + camera.scale + ")";
  }
  function projectedOpening(camera) {
    return {
      x: (entry.doorX + 8) * camera.scale + camera.x,
      y: (entry.floor - 134) * camera.scale + camera.y,
      width: 80 * camera.scale,
      height: 126 * camera.scale
    };
  }
  function coveringRoom(rect) {
    var scale = Math.max(rect.width / entry.width, rect.height / entry.height);
    return {
      scale: scale,
      x: rect.x + (rect.width - entry.width * scale) / 2,
      y: rect.y + (rect.height - entry.height * scale) / 2
    };
  }
  function placeRoom(rect, roomTransform) {
    roomPortal.style.left = rect.x + "px";
    roomPortal.style.top = rect.y + "px";
    roomPortal.style.width = rect.width + "px";
    roomPortal.style.height = rect.height + "px";
    workshop.style.transform = "translate3d(" + (roomTransform.x - rect.x) + "px," + (roomTransform.y - rect.y) + "px,0) scale(" + roomTransform.scale + ")";
  }
  function layoutWorkshop() {
    workshop.style.width = entry.width + "px";
    workshop.style.height = entry.height + "px";
    var scale = Math.max(entry.width/1671,entry.height/941);
    var x = (entry.width-1671*scale)/2;
    var y = (entry.height-941*scale)/2;
    var aisleEntranceX = 365;
    var aisleExitX = 382;
    var requiredWalkway = 50*entry.workshopScale+20;
    x += Math.min(-x,Math.max(0,requiredWalkway-(x+354*scale)));
    entry.art = {scale:scale,x:x,y:y};
    var image = workshop.querySelector(".maker-rich-backdrop");
    image.style.left = x+"px";
    image.style.top = y+"px";
    image.style.width = (1671*scale)+"px";
    image.style.height = (941*scale)+"px";
    var matrix = "translate3d("+x+"px,"+y+"px,0) scale("+scale+")";
    ["maker-gallery","maker-atmosphere","maker-painted-foreground","maker-painted-activity","maker-noel-back","maker-noel-front"].forEach(function (id) {
      var layer=document.getElementById(id);
      layer.style.width="1671px";
      layer.style.height="941px";
      layer.style.transform=matrix;
    });
    document.getElementById("maker-foreground-paint").setAttribute("href",image.src);
    document.getElementById("maker-bench-arms").setAttribute("viewBox","0 0 "+entry.width+" "+entry.height);
    entry.benchY = y+573*scale;
    var targetX = x+850*scale;
    var footY = entry.benchY+19.2*entry.workshopScale;
    entry.roomPoints = [
      {x:entry.width*.5,y:entry.height*.96},
      {x:x+aisleEntranceX*scale,y:entry.height*.96},
      {x:x+aisleExitX*scale,y:footY},
      {x:targetX,y:footY}
    ];
    entry.roomSegments = [
      makeRoomSegment(entry.roomPoints[0],entry.roomPoints[1]),
      makeRoomSegment(entry.roomPoints[1],entry.roomPoints[2]),
      makeRoomSegment(entry.roomPoints[2],entry.roomPoints[3])
    ];
  }
  function makeRoomSegment(from,to) {
    var distance = Math.hypot(to.x-from.x,to.y-from.y);
    return {from:from,to:to,distance:distance,model:createWalkModel(distance,walkSpeed*entry.workshopScale)};
  }
  function layoutEntryWorld() {
    entry.floor = entry.height - 40;
    entry.doorX = entry.startX + 80;
    entry.approachX = entry.doorX - 36;
    entry.crossX = entry.doorX + 16;
    entry.crossFootY = entry.floor - 134 + 126 * .96;
    entry.crossDistance = Math.hypot(entry.crossX - entry.approachX, entry.crossFootY - entry.floor);
    entry.approach = createWalkModel(44, walkSpeed);
    entry.cross = createWalkModel(entry.crossDistance, walkSpeed);
    var overflow = Math.max(0, entry.doorX + 120 - entry.width);
    entry.reframeDuration = overflow ? 250 : 0;
    entry.reframe = { scale: 1, x: -overflow, y: 0 };
    var closeScale = Math.min(4, entry.width / 224, entry.height * .65 / 144);
    entry.near = sceneCamera(closeScale, entry.startX + 88, entry.floor - 72, entry.width / 2, entry.height / 2);
    entry.workshopScale = closeScale;
    layoutWorkshop();
    var throughScale = Math.max(entry.width / 80, entry.height / 126) * 1.12;
    entry.through = sceneCamera(throughScale, entry.doorX + 48, entry.floor - 71, entry.width / 2, entry.height / 2);
    entry.phases = [
      { name: "reframe", duration: entry.reframeDuration },
      { name: "door", duration: 450 },
      { name: "approach", duration: Math.max(1200, entry.approach.duration) },
      { name: "open", duration: 900 },
      { name: "cross", duration: entry.cross.duration },
      { name: "through", duration: 1400 },
      { name: "workshop-front", duration: entry.roomSegments[0].model.duration },
      { name: "workshop-turn-back", duration: 320 },
      { name: "workshop-side", duration: entry.roomSegments[1].model.duration },
      { name: "workshop-turn-right", duration: 320 },
      { name: "workshop-behind", duration: entry.roomSegments[2].model.duration },
      { name: "settle", duration: 900 }
    ];
    var total = 0;
    entry.phases.forEach(function (phase) { phase.start = total; total += phase.duration; });
    entry.total = total;
    entryCamera.style.width = (entry.width + 200) + "px";
    entryCamera.style.height = entry.height + "px";
    doorLeaf.style.left = (entry.doorX + 8) + "px";
    doorLeaf.style.top = (entry.floor - 134) + "px";
    doorLeaf.style.width = "80px";
    doorLeaf.style.height = "126px";
    doorFrame.style.left = entry.doorX + "px";
    doorFrame.style.top = (entry.floor - 144) + "px";
    doorFrame.style.width = "96px";
    doorFrame.style.height = "144px";
    doorShadow.style.left = (entry.doorX - 12) + "px";
    doorShadow.style.top = (entry.floor - 8) + "px";
    doorShadow.style.width = "120px";
    doorShadow.style.height = "18px";
    layoutWorkshop();
  }
  function entryPhaseAt(time) {
    for (var i = 0; i < entry.phases.length; i++) {
      var phase = entry.phases[i];
      if (phase.duration && time < phase.start + phase.duration) return { name: phase.name, time: Math.max(0, time - phase.start), duration: phase.duration };
    }
    return { name: "settle", time: 900, duration: 900 };
  }
  function frameActor(x, footY, pose, phase, extra) {
    return Object.assign({ x: x, footY: footY, scale: 1, width: entry.width, pose: pose, phase: phase, settleTime: 1000, distance: 0, strength: 0, ground: { x: 1, y: 0 } }, extra);
  }
  function showDoor(amount, angle) {
    var rise = ease(clamp(amount, 0, 1));
    var opening = angle || 0;
    var base = "translateY(" + ((1 - rise) * 25) + "px) scaleY(" + Math.max(.001, rise) + ")";
    doorFrame.style.opacity = String(rise);
    doorLeaf.style.opacity = String(rise);
    doorShadow.style.opacity = String(rise);
    doorFrame.style.transformOrigin = "center bottom";
    doorFrame.style.transform = base;
    doorLeaf.style.transformOrigin = "right bottom";
    doorLeaf.style.transform = base + " perspective(900px) rotateY(" + (-opening) + "deg)";
    doorLeaf.querySelector(".entry-door-knob").style.transform = "rotate(" + Math.min(opening * 2, 35) + "deg)";
    doorLeaf.querySelector(".entry-door-plaque").style.opacity = opening > 88 ? "0" : "1";
  }
  function doorHand(angle) {
    var radians = Math.min(angle, 35) * Math.PI / 180;
    var z = -76 * Math.sin(radians);
    var perspective = 900 / (900 - z);
    return { x: entry.doorX + 88 - 76 * Math.cos(radians) * perspective, y: entry.floor - 8 - 46 * perspective };
  }
  function captureArm(side) {
    var values = rig[side + "-skin"].getAttribute("d").match(/-?(?:\d*\.?\d+)(?:e[+-]?\d+)?/gi).map(Number);
    return { shoulder: values.slice(0, 2), elbow: values.slice(2, 4), hand: values.slice(4, 6) };
  }
  function captureMatrix(part) {
    var m = part.transform.baseVal.consolidate().matrix;
    return {a:m.a,b:m.b,c:m.c,d:m.d,e:m.e,f:m.f};
  }
  function settleEntryActor(amount) {
    var u = ease(clamp(amount, 0, 1));
    var lift = renderStandingFeet("entry", 0, { settleTime: amount * 280 });
    rig["upper-body"].setAttribute("transform", "translate(0 " + (-lift) + ")");
    [["front", [29,56], [23,67], [29,76]], ["back", [49,56], [58,65], [53,74]]].forEach(function (arm) {
      var before = entry.arms[arm[0]];
      var blend = function (a, b) { return [mix(a[0], b[0], u), mix(a[1], b[1], u)]; };
      setArm(arm[0], blend(before.shoulder, arm[1]), blend(before.elbow, arm[2]), blend(before.hand, arm[3]));
    });
    [["body", entry.bodyMatrix], ["body-back", entry.backMatrix]].forEach(function (part) {
      var m = part[1];
      rig[part[0]].setAttribute("transform", "matrix(" + [mix(m.a,1,u),mix(m.b,0,u),mix(m.c,0,u),mix(m.d,1,u),mix(m.e,0,u),mix(m.f,0,u)].join(" ") + ")");
    });
    mascot.style.transform = "translate3d(" + entry.startX + "px," + (entry.floor - 80) + "px,0)";
  }
  function handoffActor() {
    if (mascot.parentElement !== roomActors) roomActors.appendChild(mascot);
    roomActors.style.zIndex = "8";
    var opening = projectedOpening(entry.near);
    var room = coveringRoom(opening);
    var footX = (entry.crossX + 32) * entry.near.scale + entry.near.x;
    var footY = entry.crossFootY * entry.near.scale + entry.near.y;
    entry.anchor = { x: (footX - room.x) / room.scale, y: (footY - room.y) / room.scale };
    entry.roomStart = room;
  }
  function renderInteriorActor(apparentScale, roomTransform, pose, phase, settleTime) {
    var scale = apparentScale / roomTransform.scale;
    renderActorFrame(frameActor(entry.anchor.x - 32 * scale, entry.anchor.y, pose, phase, { scale: scale, settleTime: settleTime }));
  }
  function renderRoomWalk(segment,time,mirror,facing) {
    var distance = walkPosition(time,segment.model);
    var amount = segment.distance ? distance/segment.distance : 1;
    entry.anchor = {x:mix(segment.from.x,segment.to.x,amount),y:mix(segment.from.y,segment.to.y,amount)};
    var scale = entry.workshopScale;
    renderActorFrame(frameActor(entry.anchor.x-32*scale,entry.anchor.y,"walk",segment.model.duration ? time/segment.model.duration : 1,{
      scale:scale,distance:distance/scale,
      strength:walkVelocity(time,segment.model)/(walkSpeed*scale/1000),
      ground:{x:(segment.to.x-segment.from.x)/segment.distance,y:(segment.to.y-segment.from.y)/segment.distance},
      mirror:mirror,facing:facing
    }));
  }
  function renderEntryFrame() {
    if (!entry || sessionView !== "entering") return;
    if (entry.elapsed >= entry.total) { finishWorkshopEntry(); return; }
    var phase = entryPhaseAt(entry.elapsed);
    entryScene.dataset.phase = phase.name;
    var u = clamp(phase.time / phase.duration, 0, 1);
    roomPortal.style.opacity = phase.name === "reframe" ? "0" : phase.name === "door" ? String(ease(u)) : "1";
    var camera = entry.reframe;
    var angle = 0;
    entryBackdrop.style.opacity = String(clamp(entry.elapsed / 450, 0, 1));
    if (phase.name === "reframe") {
      camera = cameraMix({scale:1,x:0,y:0}, entry.reframe, ease(u));
      showDoor(0, 0);
      settleEntryActor(u);
    } else if (phase.name === "door") {
      showDoor(u, 0);
      settleEntryActor(Math.min(1, phase.time / 280));
    } else if (phase.name === "approach") {
      showDoor(1, 0);
      camera = cameraMix(entry.reframe, entry.near, ease(u));
      var approachTime = Math.min(phase.time, entry.approach.duration);
      var approachDistance = walkPosition(approachTime, entry.approach);
      renderActorFrame(frameActor(entry.startX + approachDistance, entry.floor, "walk", entry.approach.duration ? approachTime / entry.approach.duration : 1, {
        distance: approachDistance,
        strength: walkVelocity(approachTime, entry.approach) / (walkSpeed / 1000)
      }));
    } else if (phase.name === "open") {
      camera = entry.near;
      angle = 105 * ease(clamp((phase.time - 400) / 500, 0, 1));
      showDoor(1, angle);
      var reach = ease(clamp(phase.time / 250, 0, 1));
      if (angle > 35) reach *= 1 - ease(clamp((angle - 35) / 25, 0, 1));
      renderActorFrame(frameActor(entry.approachX, entry.floor, "door", u, { reach: reach, hand: doorHand(angle), settleTime: phase.time }));
    } else if (phase.name === "cross") {
      camera = entry.near;
      showDoor(1, 105);
      // Keep the avatar in front of the jamb until it fits inside the opening.
      var crossDistance = walkPosition(phase.time, entry.cross);
      var fraction = entry.crossDistance ? crossDistance / entry.crossDistance : 1;
      renderActorFrame(frameActor(mix(entry.approachX,entry.crossX,fraction), mix(entry.floor,entry.crossFootY,fraction), "walk", u, {
        distance: crossDistance,
        strength: walkVelocity(phase.time,entry.cross) / (walkSpeed / 1000),
        ground: { x: (entry.crossX-entry.approachX)/entry.crossDistance, y: (entry.crossFootY-entry.floor)/entry.crossDistance },
        facing: "back"
      }));
    } else if (phase.name === "through") {
      handoffActor();
      var through = ease(u);
      camera = cameraMix(entry.near,entry.through,through);
      showDoor(1,105);
      var roomTransform = cameraMix(entry.roomStart,{scale:1,x:0,y:0},through);
      placeRoom(projectedOpening(camera),roomTransform);
      renderInteriorActor(entry.workshopScale,roomTransform,"observe",0,phase.time);
      setCamera(camera);
      return;
    } else {
      entryCamera.hidden = true;
      placeRoom({x:0,y:0,width:entry.width,height:entry.height},{scale:1,x:0,y:0});
      roomActors.style.zIndex = phase.name === "workshop-front" || phase.name === "workshop-turn-back" ? "8" : "3";
      if (phase.name === "workshop-front") renderRoomWalk(entry.roomSegments[0],phase.time,true,"left");
      else if (phase.name === "workshop-side") renderRoomWalk(entry.roomSegments[1],phase.time,false,"back");
      else if (phase.name === "workshop-behind") renderRoomWalk(entry.roomSegments[2],phase.time,false,"right");
      else {
        var anchor = phase.name === "workshop-turn-back" ? entry.roomPoints[1] : phase.name === "workshop-turn-right" ? entry.roomPoints[2] : entry.roomPoints[3];
        var pose = phase.name === "workshop-turn-back" ? "turn-back" : phase.name === "workshop-turn-right" ? "turn" : "bench";
        entry.anchor = anchor;
        var scale = entry.workshopScale;
        renderActorFrame(frameActor(anchor.x-32*scale,anchor.y,pose,u,{scale:scale,mirror:phase.name==="workshop-turn-back",settleTime:phase.time}));
      }
      return;
    }
    setCamera(camera);
    var portal = projectedOpening(camera);
    placeRoom(portal, coveringRoom(portal));
  }
  function finishWorkshopEntry() {
    if (!entry) return;
    var arrived = sessionView === "entering";
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
    roomActors.appendChild(mascot);
    entry.anchor = entry.roomPoints[3];
    roomActors.style.zIndex = "3";
    entryCamera.hidden = true;
    entryBackdrop.style.opacity = "1";
    roomPortal.style.opacity = "1";
    placeRoom({x:0,y:0,width:entry.width,height:entry.height},{scale:1,x:0,y:0});
    var scale = entry.workshopScale;
    renderActorFrame(frameActor(entry.anchor.x-32*scale,entry.anchor.y,"bench",1,{scale:scale,settleTime:1000}));
    entryScene.dataset.phase = "complete";
    entryScene.setAttribute("aria-busy","false");
    setSessionView("workshop");
    sceneObserver.disconnect();
    if (arrived) {
      fourthFrame.disabled = false;
      if (atelier) atelier.arrive();
      entryStatus.textContent = "Vous êtes dans l'atelier du maker. Cliquez sur le diplôme Excel ou la certification Power Platform pour afficher leur radar.";
      document.getElementById("maker-workshop-title").focus({preventScroll:true});
    }
    if (atelier) atelier.layout();
  }
  function beginWorkshopEntry() {
    if (sessionView !== "lobby") return;
    if (!entryScene || !entryCamera || !roomPortal || !workshop || !doorLeaf || !mascot) {
      console.error("Impossible d'ouvrir l'atelier : la scène est incomplète.");
      entryError.textContent = "Impossible d'ouvrir l'atelier. Rechargez la page pour réessayer.";
      entryError.hidden = false;
      return;
    }
    stopClock();
    lobbyGreetingElapsed = null;
    renderScene();
    var actorBox = mascot.getBoundingClientRect();
    var floor = lane.getBoundingClientRect().bottom - 40;
    entry = {
      elapsed: 0,
      startX: actorBox.left,
      width: document.documentElement.clientWidth,
      height: innerHeight,
      lobbyScroll: {left:scrollX,top:scrollY,behavior:"instant"},
      lobbyElements: [],
      arms: {front:captureArm("front"),back:captureArm("back")},
      bodyMatrix: captureMatrix(rig.body),
      backMatrix: captureMatrix(rig["body-back"])
    };
    setSessionView("entering");
    entry.width = document.documentElement.clientWidth;
    entryButton.disabled = true;
    entryButton.hidden = true;
    entryScene.hidden = false;
    entryScene.setAttribute("aria-busy","true");
    entryCamera.hidden = false;
    entryCamera.appendChild(lane);
    entryCamera.appendChild(mascot);
    mascot.style.zIndex = "7";
    mascot.style.transform = "translate3d("+entry.startX+"px,"+(floor-80)+"px,0)";
    layoutEntryWorld();
    Array.from(document.body.children).forEach(function (element) {
      if (element !== entryScene && element !== entryError && !element.inert) {
        element.inert = true;
        entry.lobbyElements.push(element);
      }
    });
    entryStatus.textContent = "Entrée dans l'atelier du maker.";
    entryScene.focus({preventScroll:true});
    if (motion.matches) { finishWorkshopEntry(); return; }
    renderEntryFrame();
    startClock();
  }
  function measureFrameDive() {
    var screen = {x:0,y:0,width:entry.width,height:entry.height};
    placeRoom(screen, {scale:1,x:0,y:0});
    var box = frameMat.getBoundingClientRect();
    dive.center = {x:box.left+box.width/2,y:box.top+box.height/2};
    var zoom = Math.max(screen.width/frameMat.offsetWidth,screen.height/frameMat.offsetHeight) / entry.art.scale * 1.12;
    dive.camera = sceneCamera(zoom,dive.center.x,dive.center.y,screen.width/2,screen.height/2);
  }
  function renderDiveActor(x,y,scale,angle,crouch,reach) {
    renderActorFrame(frameActor(x-32*scale,y+40*scale,"observe",0,{scale:scale}));
    mascot.style.transform = "translate3d("+x+"px,"+y+"px,0) rotate("+angle+"rad) scale("+scale+") translate(-32px,-40px)";
    rig["upper-body"].setAttribute("transform","translate(0 "+(10*crouch)+")");
    drawLeg("front",34,77+10*crouch,lastFeet.front,crouch);
    drawLeg("back",44,77+10*crouch,lastFeet.back,crouch);
    setArm("front",[29,56],[mix(23-6*crouch,27,reach),mix(67,35,reach)],[mix(29-12*crouch,37,reach),mix(76,12,reach)]);
    setArm("back",[49,56],[mix(58+6*crouch,53,reach),mix(65,35,reach)],[mix(53+12*crouch,43,reach),mix(74,12,reach)]);
  }
  function renderFrameDive() {
    var turnDuration = 320;
    var prepDuration = 380;
    var flightDuration = 720;
    var rippleDuration = 560;
    var start = entry.roomPoints[3];
    var scale = entry.workshopScale;
    if (dive.elapsed < turnDuration) {
      renderActorFrame(frameActor(start.x-32*scale,start.y,"turn-back",dive.elapsed/turnDuration,{scale:scale}));
      return;
    }
    var y = start.y-40*scale;
    var prep = (dive.elapsed-turnDuration)/prepDuration;
    if (prep < 1) {
      var push = ease(clamp((prep-.64)/.36,0,1));
      var crouch = ease(clamp(prep/.64,0,1))*(1-push);
      renderDiveActor(start.x,y,scale,0,crouch,push);
      return;
    }
    var airTime = dive.elapsed-turnDuration-prepDuration;
    var flight = clamp(airTime/flightDuration,0,1);
    var impact = clamp((airTime-flightDuration)/rippleDuration,0,1);
    if (impact === 1) { showFirstSlide(); return; }
    var target = dive.center;
    var apex = {x:mix(start.x,target.x,.45),y:Math.min(y,target.y)-entry.height*.38};
    var from = {x:mix(start.x,apex.x,flight),y:mix(y,apex.y,flight)};
    var to = {x:mix(apex.x,target.x,flight),y:mix(apex.y,target.y,flight)};
    var angle = Math.atan2(to.x-from.x,from.y-to.y)*ease(clamp(flight/.3,0,1));
    var actorScale = mix(scale,entry.art.scale*.82,flight);
    var submerged = ease(clamp(impact/.42,0,1));
    // Lead with the hands; after contact, the portal swallows the body from the fingertips down.
    var offset = (66*submerged-30*flight*flight)*actorScale;
    var x = mix(from.x,to.x,flight)+Math.sin(angle)*offset;
    y = mix(from.y,to.y,flight)-Math.cos(angle)*offset;
    roomActors.style.zIndex = "8";
    renderDiveActor(x,y,actorScale,angle,0,1);
    if (impact > 0) {
      mascot.style.clipPath = "inset(" + (110*submerged) + "% -30% -12%)";
      frameMat.style.setProperty("--splash-scale",String(.1+2.4*impact));
      frameMat.style.setProperty("--splash-opacity",String(Math.min(1,impact*12)*(1-impact)));
      var camera = cameraMix({scale:1,x:0,y:0},dive.camera,ease(clamp((impact-.26)/.74,0,1)));
      placeRoom({x:0,y:0,width:entry.width,height:entry.height},camera);
    }
  }
  function slideActorPosition() {
    var scale = Math.min(2.5,entry.height*.19/80,entry.width*.21/64);
    return {x:entry.width-48*scale,y:entry.height-8-40*scale,scale:scale};
  }
  function positionSlideActor() {
    var actor = slideActorPosition();
    renderActorFrame(frameActor(actor.x-32*actor.scale,actor.y+40*actor.scale,"observe",0,{scale:actor.scale}));
  }
  function isFarewellSlide() {
    return !slideTransition && slideIndex === presentationSlides.length - 1;
  }
  function renderFarewell() {
    var actor = slideActorPosition();
    var time = motion.matches ? 920 : farewellElapsed;
    renderActorFrame(frameActor(actor.x-32*actor.scale,actor.y+40*actor.scale,"farewell",clamp(time/650,0,1),{
      scale:actor.scale,farewellTime:time
    }));
  }
  function slideTitle(index) {
    return "Slide " + (index+1) + " : " + presentationSlides[index][1];
  }
  function announceSlide() {
    var title = slideTitle(slideIndex);
    slideStage.setAttribute("aria-label",title);
    entryStatus.textContent = title + " (" + (slideIndex+1) + "/" + presentationSlides.length + ")";
  }
  function slideType() {
    return presentationSlides[slideIndex][2];
  }
  function sendSlideCommand(command) {
    if (sessionView !== "slide" || slideTransition) return;
    if (!slideReady) {
      if (typeof command === "string" || command.type === "ppfs:slide-click") slideQueue.push(command);
      return;
    }
    // Local file iframes have opaque origins; the messages carry only navigation commands.
    slideFrame.contentWindow.postMessage(command,"*");
  }
  function drawSlideEffect(x,y,scale,opacity) {
    slideEffect.style.setProperty("--effect-x",x+"px");
    slideEffect.style.setProperty("--effect-y",y+"px");
    slideEffect.style.setProperty("--effect-scale",String(scale));
    slideEffect.style.setProperty("--effect-opacity",String(opacity));
  }
  function drawCartwheel(actor,t) {
    var exit = clamp(t/.5,0,1);
    var enter = ease(clamp((t-.58)/.42,0,1));
    var outside = entry.width+75*actor.scale;
    var spread = Math.sin(Math.PI*exit);
    var x = mix(actor.x,outside,t < .5 ? ease(exit) : 1-enter);
    var glide = ease(clamp((t-.16)/.68,0,1));
    slideFrame.style.transform = "translateX("+(-100*glide)+"%)";
    slideTransition.frame.style.transform = "translateX("+(100*(1-glide))+"%)";
    renderDiveActor(x,actor.y-14*actor.scale*spread,actor.scale,2*Math.PI*ease(exit),0,0);
    setArm("front",[29,56],[23-6*spread,67-18*spread],[29-18*spread,76-37*spread]);
    setArm("back",[49,56],[58+6*spread,65-18*spread],[53+18*spread,74-35*spread]);
    rig["leg-front"].setAttribute("transform","rotate("+42*spread+" 34 77)");
    rig["leg-back"].setAttribute("transform","rotate("+(-42*spread)+" 44 77)");
  }
  function drawSlideDive(actor,t) {
    var surfaceX = entry.width*.52;
    var surfaceY = entry.height*.61;
    var flight = clamp((t-.12)/.47,0,1);
    var splash = clamp((t-.58)/.36,0,1);
    var emerge = ease(clamp((t-.72)/.28,0,1));
    var radius = Math.hypot(Math.max(surfaceX,entry.width-surfaceX),Math.max(surfaceY,entry.height-surfaceY));
    slideTransition.frame.style.clipPath = "circle("+ (radius*ease(splash)) +"px at "+surfaceX+"px "+surfaceY+"px)";
    if (t < .68) {
      var scale = mix(actor.scale,actor.scale*.42,flight);
      var angle = -Math.PI*.84*flight;
      var x = mix(actor.x,surfaceX,flight)-Math.sin(angle)*20*scale;
      var y = mix(actor.y,surfaceY,flight)-entry.height*.27*Math.sin(Math.PI*flight)+Math.cos(angle)*20*scale*flight;
      renderDiveActor(x,y,scale,angle,Math.sin(Math.PI*clamp(t/.15,0,1)),ease(clamp(flight*3,0,1)));
      mascot.style.clipPath = "inset("+ (110*ease(clamp((t-.58)/.1,0,1))) +"% -30% -12%)";
    } else {
      mascot.style.clipPath = "";
      positionSlideActor();
      mascot.style.opacity = String(emerge);
    }
    drawSlideEffect(surfaceX,surfaceY,.2+2*splash,Math.min(1,splash*7)*(1-splash));
  }
  function drawSlidePortal(actor,t) {
    var width = entry.width;
    var height = entry.height;
    var doorX = actor.x-Math.min(width*.32,160+35*actor.scale);
    var floor = actor.y+40*actor.scale;
    var doorScale = .42;
    var doorWidth = Math.min(width*.26,height*.24);
    var doorY = floor-height*doorScale/2;
    var rise = ease(clamp(t/.3,0,1));
    var walk = clamp((t-.3)/.28,0,1);
    var passage = ease(clamp((t-.51)/.13,0,1));
    var zoom = ease(clamp((t-.54)/.34,0,1));
    var arrive = ease(clamp((t-.85)/.15,0,1));
    var scale = mix(doorScale,1,zoom);
    var centerX = mix(doorX,width/2,zoom);
    var centerY = mix(doorY,height/2,zoom);
    var openingWidth = mix(doorWidth,width,zoom);
    var openingHeight = height*scale*rise;
    var openingBottom = centerY+height*scale/2;
    var inset = Math.max(0,(width-openingWidth/scale)/2);

    // Crop the real destination iframe so the miniature and fullscreen slide use the same content.
    slideTransition.frame.style.clipPath = "inset("+(height*(1-rise))+"px "+inset+"px 0)";
    slideTransition.frame.style.transform = "translate("+ (centerX-width/2) +"px,"+ (centerY-height/2) +"px) scale("+scale+")";
    slideFrame.style.transformOrigin = doorX+"px "+doorY+"px";
    slideFrame.style.transform = "translate("+ (centerX-doorX) +"px,"+ (centerY-doorY) +"px) scale("+ (scale/doorScale) +")";
    drawSlideEffect(centerX-openingWidth/2,openingBottom-openingHeight,1,rise*(1-zoom));
    slideEffect.style.setProperty("--portal-width",openingWidth+"px");
    slideEffect.style.setProperty("--portal-height",openingHeight+"px");

    if (t < .3 || t >= .85) {
      positionSlideActor();
    } else {
      var actorScale = actor.scale*mix(1,.48,passage);
      var distance = (actor.x-doorX)*walk;
      renderActorFrame(frameActor(actor.x-distance-32*actorScale,floor,"walk",walk,{
        scale:actorScale,distance:distance/actorScale,strength:.85*Math.sin(Math.PI*walk),mirror:true
      }));
    }
    mascot.style.opacity = String(t < .85 ? 1-passage : arrive);
  }
  function finishSlideTransition(advance) {
    var candidate = slideTransition;
    slideFrame.style.removeProperty("transform");
    slideFrame.style.removeProperty("transform-origin");
    candidate.frame.style.removeProperty("transform");
    candidate.frame.style.removeProperty("clip-path");
    if (advance) {
      candidate.frame.hidden = false;
      candidate.frame.removeAttribute("aria-hidden");
      slideFrame.remove();
      slideFrame = candidate.frame;
      slideReady = true;
      slideQueue = [];
      slideIndex = candidate.index;
      if (candidate.trick) lastSlideTrick = candidate.trick;
    } else {
      candidate.frame.remove();
    }
    slideTransition = null;
    slideStage.style.cursor = "";
    if (advance) announceSlide();
    delete slideStage.dataset.trick;
    slideEffect.style.removeProperty("--effect-opacity");
    mascot.style.opacity = "";
    mascot.style.clipPath = "";
    if (isFarewellSlide()) {
      farewellElapsed = 0;
      renderFarewell();
    } else positionSlideActor();
  }
  function renderSlideTransition() {
    var trick = slideTransition.trick;
    var t = clamp(slideTransition.elapsed/trick.duration,0,1);
    if (t === 1) { finishSlideTransition(true); return; }
    trick.draw(slideActorPosition(),t);
    slideTransition.frame.hidden = false;
  }
  function requestPresentationSlide(index) {
    if (slideTransition || index < 0 || index >= presentationSlides.length) return;
    if (isFarewellSlide()) stopClock();
    var nextFrame = document.createElement("iframe");
    nextFrame.className = slideFrame.className;
    nextFrame.tabIndex = -1;
    nextFrame.title = slideTitle(index);
    nextFrame.hidden = true;
    nextFrame.setAttribute("aria-hidden","true");
    var candidate = {frame:nextFrame,index:index,elapsed:0,ready:false,trick:null};
    slideTransition = candidate;
    nextFrame.addEventListener("load",function () {
      if (slideTransition !== candidate) return;
      if (motion.matches) { finishSlideTransition(true); return; }
      var choices = slideTricks.filter(function (trick) { return trick !== lastSlideTrick; });
      candidate.trick = choices[Math.floor(Math.random()*choices.length)];
      candidate.ready = true;
      slideStage.dataset.trick = candidate.trick.name;
      startClock();
    },{once:true});
    nextFrame.src = presentationSlides[index][0];
    slideStage.prepend(nextFrame);
  }
  function showFirstSlide() {
    slideIndex = 0;
    slideStage.hidden = false;
    slideStage.appendChild(mascot);
    mascot.style.clipPath = "";
    positionSlideActor();
    roomPortal.hidden = true;
    entryScene.removeAttribute("aria-busy");
    entryScene.setAttribute("aria-label","Présentation");
    setSessionView("slide");
    slideStage.focus({preventScroll:true});
    announceSlide();
  }
  function beginFrameDive() {
    if (sessionView !== "workshop") return;
    setSessionView("diving");
    fourthFrame.disabled = true;
    if (atelier) atelier.beforeDive();
    entryScene.setAttribute("aria-busy","true");
    entryScene.focus({preventScroll:true});
    slideFrame.title = slideTitle(0);
    watchSlideLoad(slideFrame);
    slideFrame.src = presentationSlides[0][0];
    if (motion.matches) { showFirstSlide(); return; }
    dive = {elapsed:0};
    measureFrameDive();
    renderFrameDive();
    startClock();
  }
  function returnToWorkshop() {
    stopClock();
    dive = null;
    mascot.style.clipPath = "";
    frameMat.style.removeProperty("--splash-scale");
    frameMat.style.removeProperty("--splash-opacity");
    roomPortal.hidden = false;
    slideStage.hidden = true;
    slideFrame.removeAttribute("src");
    slideReady = false;
    slideQueue = [];
    entryScene.setAttribute("aria-label",workshopLabel);
    finishWorkshopEntry();
    fourthFrame.disabled = false;
    if (atelier) atelier.arrive();
    entryStatus.textContent = "Retour dans l'atelier du maker.";
    fourthFrame.focus({preventScroll:true});
  }
  function returnToLobby() {
    stopClock();
    if (atelier) atelier.reset();
    var lobbyScroll = entry.lobbyScroll;
    mascot.style.removeProperty("z-index");
    lane.appendChild(mascot);
    document.body.appendChild(lane);
    entry.lobbyElements.forEach(function (element) { element.inert = false; });
    entry = null;
    fourthFrame.disabled = true;
    entryScene.hidden = true;
    entryCamera.hidden = true;
    entryScene.removeAttribute("aria-busy");
    delete entryScene.dataset.phase;
    entryStatus.textContent = "";
    entryButton.hidden = false;
    entryButton.disabled = false;
    setSessionView("lobby");
    queuedTarget = null;
    mascotX = 8;
    commitSlide(current,true);
    measureScene();
    sceneObserver.observe(root);
    sceneObserver.observe(lane);
    window.scrollTo(lobbyScroll);
    entryButton.focus({preventScroll:true});
    startClock();
  }
  function goBack() {
    if (sessionView === "slide") {
      if (slideTransition) {
        if (slideTransition.index > slideIndex) {
          stopClock();
          finishSlideTransition(false);
        }
      } else if (slideType() === "wishlist") sendSlideCommand("ppfs:wishlist-back");
      else if (slideType()) sendSlideCommand("ppfs:slide-back");
      else if (slideIndex > 0) requestPresentationSlide(slideIndex-1);
      else returnToWorkshop();
    } else if (sessionView === "diving") returnToWorkshop();
    else if (sessionView === "workshop" && atelier && atelier.back()) return;
    else if (sessionView === "workshop" || sessionView === "entering") returnToLobby();
    else if (current > 0) {
      stopClock();
      queuedTarget = null;
      commitSlide(current-1,true);
      renderScene();
      startClock();
    }
  }
  function advanceWorkshop() {
    if (sessionView !== "workshop") return;
    if (atelier && atelier.advance()) return;
    beginFrameDive();
  }
  entryButton.addEventListener("click", beginWorkshopEntry);
  fourthFrame.addEventListener("click", advanceWorkshop);
  // Les iframes ne reçoivent pas la souris : le clic et le survol sont transmis à la slide, le focus reste ici.
  slideStage.addEventListener("click",function (event) {
    var type = slideType();
    if (type === "gifts") sendSlideCommand({type:"ppfs:slide-click",x:event.clientX,y:event.clientY});
    else if (type === "steps" || type === "fireworks") sendSlideCommand("ppfs:slide-next");
    else if (type === "wishlist") sendSlideCommand("ppfs:wishlist-click");
  });
  var pointerMessage = null;
  var pointerFrame = 0;
  slideStage.addEventListener("pointermove",function (event) {
    if (slideType() !== "gifts") return;
    pointerMessage = {type:"ppfs:slide-pointer",x:event.clientX,y:event.clientY};
    if (!pointerFrame) pointerFrame = requestAnimationFrame(function () {
      pointerFrame = 0;
      if (pointerMessage) sendSlideCommand(pointerMessage);
    });
  });
  slideStage.addEventListener("pointerleave",function () {
    pointerMessage = null;
    slideStage.style.cursor = "";
    if (slideType() === "gifts") sendSlideCommand({type:"ppfs:slide-pointer",x:-1,y:-1});
  });
  window.addEventListener("message",function (event) {
    if (sessionView !== "slide" || slideTransition || event.source !== slideFrame.contentWindow) return;
    var data = event.data;
    if (data && data.type === "ppfs:slide-cursor") {
      slideStage.style.cursor = data.pointer ? "pointer" : "";
      return;
    }
    var type = slideType();
    if (!type) return;
    if (data === (type === "wishlist" ? "ppfs:wishlist-before" : "ppfs:slide-before")) {
      if (slideIndex > 0) requestPresentationSlide(slideIndex-1);
      else returnToWorkshop();
    } else if (data === (type === "wishlist" ? "ppfs:wishlist-after" : "ppfs:slide-after")) {
      requestPresentationSlide(slideIndex+1);
    }
  });
  document.addEventListener("keydown", function (event) {
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing) return;
    var back = event.key === "ArrowLeft" || event.key === "PageUp";
    if (!back && event.key !== "ArrowRight" && event.key !== "PageDown" && event.key !== " ") return;
    var target = event.target;
    if (target instanceof HTMLElement && (
      target.isContentEditable || target.closest("input, textarea, select") ||
      (event.key === " " && target !== entryButton && target !== fourthFrame && !target.closest(".maker-diploma") && target.closest("button, a[href]"))
    )) return;
    event.preventDefault();
    if (event.repeat) return;
    if (back) goBack();
    else if (sessionView === "lobby") beginWorkshopEntry();
    else if (sessionView === "workshop") advanceWorkshop();
    else if (sessionView === "slide") {
      if (slideType() === "wishlist") sendSlideCommand("ppfs:wishlist-next");
      else if (slideType()) sendSlideCommand("ppfs:slide-next");
      else requestPresentationSlide(slideIndex+1);
    }
  });
  addEventListener("resize", function () {
    if (!entry) return;
    if (sessionView === "slide") {
      entry.width = document.documentElement.clientWidth;
      entry.height = innerHeight;
      if (slideTransition && slideTransition.ready) renderSlideTransition();
      else if (isFarewellSlide()) renderFarewell();
      else positionSlideActor();
      return;
    }
    var oldWidth = entry.width;
    var phase = entryPhaseAt(entry.elapsed);
    var fraction = phase.duration ? phase.time/phase.duration : 0;
    entry.width = document.documentElement.clientWidth;
    entry.height = innerHeight;
    entry.startX *= entry.width/oldWidth;
    layoutEntryWorld();
    if (sessionView === "workshop") { finishWorkshopEntry(); return; }
    if (sessionView === "diving") { measureFrameDive(); renderFrameDive(); return; }
    if (sessionView === "entering") {
      var next = entry.phases.find(function (item) {return item.name===phase.name;});
      entry.elapsed = next.start + fraction*next.duration;
      renderEntryFrame();
    }
  });

  commitSlide(0, false);
  measureScene();
  startClock();
})();
