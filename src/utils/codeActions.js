// 📋 Copy code to clipboard
export const copyCode = async (code) => {
  if (!code) return;
  await navigator.clipboard.writeText(code);
  alert("Code copied to clipboard!");
};

// ⬇️ Export code as HTML file
export const exportCode = (code) => {
  if (!code) return;

  const blob = new Blob([code], { type: "text/html" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = "ai-generated.html";
  a.click();

  URL.revokeObjectURL(url);
};

// 🔗 Open preview in new tab
export const openInNewTab = (code) => {
  if (!code) return;

  const newWindow = window.open();
  newWindow.document.open();
  newWindow.document.write(code);
  newWindow.document.close();
};
