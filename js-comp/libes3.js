var e = window.location.pathname.indexOf("/news/") !== -1 ? "../" : "./";

document.createElement("h-r");

function mountCustomElement(tagName, htmlContent) {
  var elements = document.getElementsByTagName(tagName);
  for (var i = elements.length - 1; i >= 0; i--) {
    var el = elements[i];
    var wrapper = document.createElement("div");
    wrapper.className = tagName + "-mount";
    wrapper.innerHTML = htmlContent;

    if (el.parentNode) {
      el.parentNode.replaceChild(wrapper, el);
    }
  }
}

function renderHeaders() {
  var headerHTML =
    '<div class="header">' +
    '<a href="' + e + 'index.html"><img src="' + e + 'logo.svg" alt="Logo"></a>' +
    '<a href="' + e + 'about.html"><span>About</span></a>' +
    '<a href="' + e + 'news.html"><span>News</span></a>' +
    '<a href="' + e + 'news/feed.xml"><span>RSS</span></a>' +
    '</div>';

  mountCustomElement("h-r", headerHTML);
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

function renderItemsList(itemList, bro, n) {
  if (bro) {
    var listHTML = "";
    for (var idx = 0; idx < itemList.length; idx++) {
      var y = itemList[idx].title;
      var s = slug(y);
      listHTML += '<h1><a href="' + e + 'news/sect.html?s=' + s + '">' + y + '</a></h1>';
    }
    bro.innerHTML += listHTML;
  }

  if (n) {
    var slu = getQueryParam("s");
    var r = null;

    for (var j = 0; j < itemList.length; j++) {
      if (slug(itemList[j].title) === slu) {
        r = itemList[j];
        break;
      }
    }

    if (r) {
      var r4Text = formatPubDate(r.pubDate);

      document.title = r.title;
      n.innerHTML =
        '<div style="width: 100%; overflow: hidden;">' +
        '<h1 style="float: left; margin: 0;">' + r.title + '</h1>' +
        '<p style="float: right; color: #888888;">' + r4Text + '</p>' +
        '</div>' +
        '<div style="clear: both;"></div>' +
        '<hr>' +
        '<p>' + r.description + '</p>' +
        '<p><a href="' + e + 'index.html">&larr; Back to News</a></p>';
    } else {
      n.innerHTML = '<h1>Not found!</h1>';
    }
  }
}

function renderXMLData(xmlDoc, bro, n) {
  var items = xmlDoc.getElementsByTagName("item");
  var parsed = [];
  for (var i = 0; i < items.length; i++) {
    parsed.push({
      title: getTagText(items[i], "title", "n"),
      description: getTagText(items[i], "description", "a"),
      pubDate: getTagText(items[i], "pubDate", "Fri, 01 Sep 1939 04:44:52 +0100")
    });
  }
  renderItemsList(parsed, bro, n);
}

function extractRawTag(block, tag, fallback) {
  var open = "<" + tag + ">";
  var close = "</" + tag + ">";
  var s = block.indexOf(open);
  var end = block.indexOf(close);
  if (s === -1 || end === -1) return fallback;
  return block.substring(s + open.length, end);
}

function getXHR() {
  if (typeof XMLHttpRequest !== "undefined") {
    try {
      return new XMLHttpRequest();
    } catch (err0) {}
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
  iframe.style.width = "1px";
  iframe.style.height = "1px";
  iframe.style.visibility = "hidden";
  iframe.src = e + "news/feed.xml";

  iframe.onload = function() {
    try {
      var xmlDoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document);
      if (!xmlDoc) return;

      if (xmlDoc.getElementsByTagName("item").length > 0) {
        renderXMLData(xmlDoc, bro, n);
        return;
      }

      var raw = (xmlDoc.body && (xmlDoc.body.innerText || xmlDoc.body.textContent)) || "";
      if (raw.indexOf("<item>") !== -1) {
        var parts = raw.split("<item>");
        var parsed = [];
        for (var i = 1; i < parts.length; i++) {
          parsed.push({
            title: extractRawTag(parts[i], "title", "n"),
            description: extractRawTag(parts[i], "description", "a"),
            pubDate: extractRawTag(parts[i], "pubDate", "Fri, 01 Sep 1939 04:44:52 +0100")
          });
        }
        renderItemsList(parsed, bro, n);
      }
    } catch (err) {}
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
        try {
          xmlDoc = new DOMParser().parseFromString(xhr.responseText, "text/xml");
        } catch (err) {}
      }
      if (xmlDoc && xmlDoc.getElementsByTagName("item").length > 0) {
        renderXMLData(xmlDoc, bro, n);
      } else {
        loadFeedIframe(bro, n);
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
