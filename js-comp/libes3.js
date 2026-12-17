var e = window.location.pathname.indexOf("/news/") !== -1 ? "../" : "./";

function renderHeaders() {
  var hrDiv = document.getElementById("hr");

  if (!hrDiv) {
    hrDiv = document.createElement("div");
    hrDiv.id = "hr";
    var target = document.body || document.documentElement;
    if (target.firstChild) {
      target.insertBefore(hrDiv, target.firstChild);
    } else {
      target.appendChild(hrDiv);
    }
  }

  hrDiv.innerHTML =
  '<div class="header">' +
  '<a href="' + e + 'index.html"><img src="' + e + 'logo.svg" onerror="this.onerror=null;this.src=\'' + e + 'logo.png\';" alt="Logo"></a>' +
  '<a href="' + e + 'about.html"><span>About</span></a>' +
  '<a href="' + e + 'news.html"><span>News</span></a>' +
  '<a href="' + e + 'news/feed.xml"><span>RSS</span></a>' +
  '</div>';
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

function renderXMLData(xmlDoc, bro) {
  if (!bro) return;
  var items = xmlDoc.getElementsByTagName("item");
  var listHTML = "";

  for (var idx = 0; idx < items.length; idx++) {
    var y = getTagText(items[idx], "title", "n");
    listHTML += '<h1><a href="' + e + 'news/feed.xml">' + y + '</a></h1>';
  }

  bro.innerHTML += listHTML;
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

function loadFeedIframe(bro) {
  var iframe = document.createElement("iframe");
  iframe.style.width = "100%";
  iframe.style.height = "600px";
  iframe.style.border = "none";
  iframe.src = e + "news/feed.xml";

  if (bro) {
    bro.appendChild(iframe);
  }
}

function loadFeed() {
  var bro = document.getElementById("tt");
  if (!bro) {
    return;
  }

  var xhr = getXHR();
  if (!xhr) {
    loadFeedIframe(bro);
    return;
  }

  xhr.open("GET", e + "news/feed.xml", true);

  xhr.onreadystatechange = function() {
    if (xhr.readyState === 4 && (xhr.status === 200 || xhr.status === 0)) {
      var xmlDoc = xhr.responseXML;
      if ((!xmlDoc || xmlDoc.getElementsByTagName("item").length === 0) && typeof ActiveXObject !== "undefined") {
        try {
          xmlDoc = new ActiveXObject("Microsoft.XMLDOM");
          xmlDoc.async = false;
          xmlDoc.loadXML(xhr.responseText);
        } catch (err1) {}
      }
      if ((!xmlDoc || xmlDoc.getElementsByTagName("item").length === 0) && typeof DOMParser !== "undefined") {
        try {
          xmlDoc = new DOMParser().parseFromString(xhr.responseText, "text/xml");
        } catch (err2) {}
      }
      if (xmlDoc && xmlDoc.getElementsByTagName("item").length > 0) {
        renderXMLData(xmlDoc, bro);
      } else {
        loadFeedIframe(bro);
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
