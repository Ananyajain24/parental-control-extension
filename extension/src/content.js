if (!window.__scanned) {
  window.__scanned = true;

  const suspiciousDomains = [
    "porn",
    "xxx",
    "adult",
    "sex",
    "dating",
    "cam",
    "escort",
    "onlyfans"
  ];

  const hostname = window.location.hostname.toLowerCase();

  const suspicious = suspiciousDomains.some(word =>
    hostname.includes(word)
  );

  if (!suspicious) {
    console.log("Safe domain, skipping AI");
    } else {
  console.log("Suspicious domain, running AI");
  }

  console.log("Suspicious domain, running AI");

  const images = [...document.images]
    .filter(img => img.width > 100 && img.height > 100)
    .map(img => img.src)
    .slice(0, 2);

  console.log("Images found:", images);

  setTimeout(() => {
    chrome.runtime.sendMessage({
      action: "checkImages",
      images
    });
  }, 2000);

  const text = document.body.innerText.slice(0, 3000);

  console.log("Sending text for AI");

  setTimeout(() => {
    chrome.runtime.sendMessage({
      action: "analyzeText",
      text
    });
  }, 2000);
}
