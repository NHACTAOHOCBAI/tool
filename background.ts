chrome.runtime.onMessage.addListener((msg: any) => {
  console.log("Background received message:", msg);
  if (msg.type === "FILL_FORM") {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs: chrome.tabs.Tab[]) => {
      const tabId = tabs[0]?.id;
      if (tabId) {
        chrome.tabs.sendMessage(tabId, msg);
      }
    });
  }
});
