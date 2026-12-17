// patrol loader
(function () {

  var base = window.location.pathname.indexOf("/news/") !== -1 ? "../" : "./";

  function es() {
    var q = window.location.search;
    if (q.indexOf("es2=1") !== -1) return "ES2/1";
    if (q.indexOf("es3=1") !== -1) return "ES3";
    if (q.indexOf("es4=1") !== -1) return "ES4";
    if (q.indexOf("es5=1") !== -1) return "ES5";

    try {
      eval("(function(){ var a = function(x){ return x; }; })");
      eval("const _es6_test = (x = 1) => `${x}`; class _ES6Class {};");
      if (typeof window.fetch === "function" && typeof window.customElements !== "undefined") {
        return "ES6";
      }
    } catch (e1) {}

    try {
      if (Array.prototype.forEach && String.prototype.trim && JSON.parse) {
        return "ES5";
      }
    } catch (e2) {}

    try {
      var r = new RegExp("a");
      if (r.test("a") && [].push) {
        return "ES3";
      }
    } catch (e3) {}

    return "ES2/1";
  }

  var loader = es();

  function injectScript(f, fl) {
    var s = document.createElement("script");
    s.src = base + f;

    if (fl) {
      s.onerror = function () {
        injectScript(fl, null);
      };
    }

    (document.body || document.documentElement).appendChild(s);
  }

  function estop(e) {
    function showBanner() {
      if (!document.body || document.getElementById("es")) return;
      var g = document.createElement("div");
      g.id = "es";
      g.innerHTML = (e === "ES3")
      ? "Your browser does not support ES6 JavaScript. It has been converted to an " + e + " compatible format. Experience will be reduced."
      : "Your browser does not support ES6 JavaScript. It has been converted to an " + e + " compatible format.";
      document.body.insertBefore(g, document.body.firstChild);
    }

    if (document.body) {
      showBanner();
    } else if (document.addEventListener) {
      document.addEventListener("DOMContentLoaded", showBanner, false);
    } else if (window.attachEvent) {
      window.attachEvent("onload", showBanner);
    } else {
      window.onload = showBanner;
    }
  }

  if (loader === "ES2/1") {
    var root = base + "es2or1.html";
    if (window.location.replace) {
      window.location.replace(root);
    } else {
      window.location.href = root;
    }
    return;
  }

  if (loader === "ES6") {
    injectScript("js-comp/libes6.js", "js-comp/libes5.js");
  } else if (loader === "ES3") {
    var d = window.location.pathname;
    if (d.indexOf("news.html") !== -1 || d.indexOf("/news/") !== -1) {
      var xml = base + "news/es3.html";
      if (window.location.replace) {
        window.location.replace(xml);
      } else {
        window.location.href = xml;
      }
      return;
    }
    estop(loader);
    injectScript("js-comp/libes3.js", null);
  } else {
    estop(loader);
    if (loader === "ES5") {
      injectScript("js-comp/libes5.js", null);
    } else if (loader === "ES4") {
      injectScript("js-comp/libes4.js", null);
    } else if (window.console && console.log) {
      console.log("seek help.");
    }
  }
})();

// partially coded from AI for compatibility purposes because idk how tf do I convert a ES6 to ES5 and lower when I've already used a bunch of ES2020 features
