var e = window.location.pathname.indexOf("/news/") !== -1 ? "../" : "./";

document.createElement("h-r");

function renderHeaders() {
  var headers = document.getElementsByTagName("h-r");
  var headerHTML =
  '<div class="header">' +
  '<a href="../index.html"><img src="../logo.svg"></a>' +
  '<a href="../about.html"><span>About</span></a>' +
  '<a href="../news.html"><span>News</span></a>' +
  '<a href="./news/feed.xml"><span>RSS</span></a>' +
  '</div>';

  for (var idx = 0; idx < headers.length; idx++) {
    headers[idx].innerHTML = headerHTML;
  }
}

function getTagText(parent, tagName, fallback) {
  var els = parent.getElementsByTagName(tagName);
  if (els && els.length > 0) {
    var node = els[0];
    if (node.textContent) {
      return node.textContent;
    }
    if (node.text) {
      return node.text;
    }
    if (node.firstChild && node.firstChild.nodeValue) {
      return node.firstChild.nodeValue;
    }
  }
  return fallback;
}

function getQueryParam(name) {
  var search = window.location.search.substring(1);
  var pairs = search.split("&");
  for (var idx = 0; idx < pairs.length; idx++) {
    var pair = pairs[idx].split("=");
    var key = typeof decodeURIComponent === "function" ? decodeURIComponent(pair[0]) : unescape(pair[0]);
    if (key === name) {
      if (!pair[1]) {
        return "";
      }
      var rawVal = pair[1].replace(/\+/g, " ");
      return typeof decodeURIComponent === "function" ? decodeURIComponent(rawVal) : unescape(rawVal);
    }
  }
  return null;
}

function padZero(num) {
  return num < 10 ? "0" + num : String(num);
}

function formatPubDate(dateStr) {
  var d = new Date(dateStr);
  if (isNaN(d.getTime())) {
    return dateStr;
  }

  var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  var hh = padZero(d.getHours());
  var mm = padZero(d.getMinutes());
  var nn = days[d.getDay()];
  var dayNum = d.getDate();
  var monthStr = months[d.getMonth()];
  var yearNum = d.getFullYear();

  return hh + ":" + mm + ", " + nn + " " + dayNum + " " + monthStr + " " + yearNum;
}

function slug(t) {
  return t.toLowerCase().replace(/^\s+|\s+$/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function renderXMLData(xmlDoc, bro, n) {
  var items = xmlDoc.getElementsByTagName("item");

  if (bro) {
    var listHTML = "";
    for (var idx = 0; idx < items.length; idx++) {
      var y = getTagText(items[idx], "title", "n");
      var s = slug(y);
      listHTML += '<h1><a href="news/sect.html?s=' + s + '">' + y + '</a></h1>';
    }
    bro.innerHTML += listHTML;
  }

  if (n) {
    var slu = getQueryParam("s");
    var r = null;

    for (var j = 0; j < items.length; j++) {
      var t = getTagText(items[j], "title", "");
      if (slug(t) === slu) {
        r = items[j];
        break;
      }
    }

    if (r) {
      var r2 = getTagText(r, "title", "n");
      var r3 = getTagText(r, "description", "a");
      var f = getTagText(r, "pubDate", "Fri, 01 Sep 1939 04:44:52 +0100");
      var r4Text = formatPubDate(f);

      document.title = r2;
      n.innerHTML =
      '<div style="width: 100%; overflow: hidden;">' +
      '<h1 style="float: left; margin: 0;">' + r2 + '</h1>' +
      '<p style="float: right; color: #888888;">' + r4Text + '</p>' +
      '</div>' +
      '<div style="clear: both;"></div>' +
      '<hr>' +
      '<p>' + r3 + '</p>' +
      '<p><a href="../../">&larr; Back to News</a></p>';
    } else {
      n.innerHTML = '<h1>Not found!</h1>';
    }
  }
}

function getXHR() {
  if (typeof XMLHttpRequest !== "undefined") {
    return new XMLHttpRequest();
  }
  if (typeof ActiveXObject !== "undefined") {
    try {
      return new ActiveXObject("Msxml2.XMLHTTP");
    } catch (err1) {
      try {
        return new ActiveXObject("Microsoft.XMLHTTP");
      } catch (err2) {}
    }
  }
  return null;
}

function loadFeedIframe(bro, n) {
  var iframe = document.createElement("iframe");
  iframe.style.display = "none";
  iframe.src = e + "news/feed.xml";

  iframe.onload = function() {
    var xmlDoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
    if (xmlDoc) {
      renderXMLData(xmlDoc, bro, n);
    }
  };

  (document.body || document.documentElement).appendChild(iframe);
}

function loadFeed() {
  var bro = document.getElementById("tt");
  var n = document.getElementById("new");

  if (!bro && !n) {
    return;
  }

  var xhr = getXHR();
  if (!xhr) {
    loadFeedIframe(bro, n);
    return;
  }

  xhr.open("GET", e + "news/feed.xml", true);

  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var xmlDoc = xhr.responseXML;
      if (!xmlDoc && typeof DOMParser !== "undefined") {
        xmlDoc = new DOMParser().parseFromString(xhr.responseText, "text/xml");
      }
      if (xmlDoc) {
        renderXMLData(xmlDoc, bro, n);
      }
    }
  };

  xhr.send(null);
}

function initApp() {
  renderHeaders();
  loadFeed();
}

if (document.readyState === "complete" || document.readyState === "interactive") {
  initApp();
} else if (document.addEventListener) {
  document.addEventListener("DOMContentLoaded", initApp, false);
} else if (document.attachEvent) {
  document.attachEvent("onreadystatechange", function() {
    if (document.readyState === "complete") {
      initApp();
    }
  });
} else {
  window.onload = initApp;
}

// converted using AI for compatibility purposes (I beg your finest pardon if you still use ES3)
