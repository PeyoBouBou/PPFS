(function () {
  "use strict";
  var body = document.body;
  function startWriting() {
    body.classList.remove("wishlist-pending");
    body.classList.add("wishlist-writing");
  }
  if (window.parent === window) {
    startWriting();
    return;
  }
  body.classList.add("wishlist-pending");
  window.addEventListener("message", function (event) {
    if (event.source === window.parent && event.data === "ppfs:show-wishlist") startWriting();
  });
})();
