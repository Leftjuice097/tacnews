var e = window.location.pathname.indexOf("/news/") !== -1 ? "../" : "./";

document.createElement("h-r");

function renderHeaders() {
  var headers = document.getElementsByTagName("h-r");
  var headerHTML =
  '<div class="header">' +
  '<a href="' + e + 'index.html"><img src="' + e + 'logo.svg"></a>' +
  '<a href="' + e + 'about.html"><span>About</span></a>' +
  '<a href="' + e + 'news.html"><span>News</span></a>' +
  '<a href="' + e + 'news/feed.xml"><span>RSS</span></a>' +
  '</div>';

  for (var i = 0; i < headers.length; i++) {
    headers[i].innerHTML = headerHTML;
  }
}

function getTagText(parent, tagName, fallback) {
  var els = parent.getElementsByTagName(tagName);
  if (els && els.length > 0) {
    return els[0].textContent || (els[0].firstChild && els[0].firstChild.nodeValue) || fallback;
  }
  return fallback;
}

function getQueryParam(name) {
  var search = window.location.search.substring(1);
  var pairs = search.split("&");
  for (var idx = 0; idx < pairs.length; idx++) {
    var pair = pairs[idx].split("=");
    if (decodeURIComponent(pair[0]) === name) {
      return pair[1] ? decodeURIComponent(pair[1].replace(/\+/g, " ")) : "";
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

function loadFeed() {
  var bro = document.getElementById("tt");
  var n = document.getElementById("new");

  if (!bro && !n) {
    return;
  }

  var xhr = new XMLHttpRequest();
  xhr.open("GET", e + "news/feed.xml", true);

  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && xhr.status === 200) {
      var xmlDoc = xhr.responseXML || new DOMParser().parseFromString(xhr.responseText, "text/xml");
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

          document.title = r2 + " - TAC News Central";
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
} else {
  window.onload = initApp;
}

// converted using AI for compatibility purposes (who even uses es4)
