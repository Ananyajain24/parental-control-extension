// ===== Phase 3: URL Keyword Blocking =====
const blockedKeywords = [
  "porn",
  "xxx",
  "sex",
  "nude",
];

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId !== 0) return;

  const urlObj = new URL(details.url);
  const hostname = urlObj.hostname.toLowerCase();

  console.log("Visiting:", hostname);

  const isBlocked = blockedKeywords.some(keyword =>
    hostname.includes(keyword)
  );

  if (isBlocked) {
    chrome.tabs.update(details.tabId, {
      url: chrome.runtime.getURL("blocked.html")
    });
  }
});



chrome.runtime.onMessage.addListener(async (msg, sender) => {

  console.log("Received message:", msg.action);
  if (msg.action === "blockPage") {
    chrome.tabs.update(sender.tab.id, {
      url: chrome.runtime.getURL("blocked.html")
    });
  }

  // Image AI blocking
  if (msg.action === "checkImages") {
    console.log("Checking images...");

    try {
  const res = await fetch(
    "http://localhost:3000/analyze-images",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        images: msg.images
      })
    }
  );

  const data = await res.json();

  if (data.block) {
    chrome.tabs.update(sender.tab.id, {
      url: chrome.runtime.getURL("blocked.html")
    });
  }
} catch (err) {
  console.log("Image API failed — allowing page");
}

  }

  // Text AI classification
  if (msg.action === "analyzeText") {
    console.log("Sending text to backend...");

    try {
  const res = await fetch(
    "http://localhost:3000/analyze",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        text: msg.text
      })
    }
  );

  const data = await res.json();

  if (data.block) {
    chrome.tabs.update(sender.tab.id, {
      url: chrome.runtime.getURL("blocked.html")
    });
  }
} catch (err) {
  console.log("Text API failed — allowing page");
}

  }

});
