chrome.runtime.onMessage.addListener((msg: any) => {
  console.log("Content script received message:", msg);
  if (msg.type === "FILL_FORM") {
    fillForm(msg.payload);
  }
});

function fillForm(data: Record<string, string>) {
  const items = document.querySelectorAll('div[role="listitem"]');

  items.forEach((item) => {
    const question =
      item.querySelector('[role="heading"]')?.textContent
        ?.toLowerCase()
        .trim() || "";

    for (const key in data) {
      if (question.includes(key.toLowerCase())) {
        fillItem(item, data[key]);
      }
    }
  });
}

function fillItem(item: Element, value: string) {
  const input = item.querySelector("input[type=text]") as HTMLInputElement;
  if (input) {
    input.value = value;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }

  const textarea = item.querySelector("textarea") as HTMLTextAreaElement;
  if (textarea) {
    textarea.value = value;
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
    return;
  }

  const radios = item.querySelectorAll('[role="radio"]');
  radios.forEach((r) => {
    if (r.textContent?.includes(value)) {
      (r as HTMLElement).click();
    }
  });

  const checkboxes = item.querySelectorAll('[role="checkbox"]');
  checkboxes.forEach((c) => {
    if (c.textContent?.includes(value)) {
      (c as HTMLElement).click();
    }
  });

  const dropdown = item.querySelector('[role="listbox"]') as HTMLTextAreaElement;
  if (dropdown) {
    dropdown.click();
    setTimeout(() => {
      document.querySelectorAll('[role="option"]').forEach((opt) => {
        if (opt.textContent?.includes(value)) {
          (opt as HTMLElement).click();
        }
      });
    }, 300);
  }
}
