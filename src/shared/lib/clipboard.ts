export function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(text);
  }

  return new Promise((resolve, reject) => {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();

    try {
      const ok = document.execCommand("copy");
      if (ok) {
        resolve();
      } else {
        reject(new Error("copy failed"));
      }
    } catch (error) {
      reject(error instanceof Error ? error : new Error("copy failed"));
    } finally {
      textarea.remove();
    }
  });
}
