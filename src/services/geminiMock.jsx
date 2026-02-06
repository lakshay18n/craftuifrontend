export const generateCodeMock = async ({ prompt, framework }) => {
  // simulate AI delay
  await new Promise((res) => setTimeout(res, 1500));

  if (!prompt) {
    return "<!-- Please enter a prompt -->";
  }

  // basic mock response
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>AI Generated UI</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: #0f172a;
      color: white;
      padding: 40px;
    }
    .card {
      max-width: 420px;
      margin: auto;
      background: #1e293b;
      padding: 24px;
      border-radius: 12px;
      text-align: center;
    }
    button {
      margin-top: 16px;
      padding: 10px 16px;
      background: #7c3aed;
      color: white;
      border: none;
      border-radius: 8px;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>${prompt}</h1>
    <p>Framework: ${framework}</p>
    <button>Get Started</button>
  </div>
</body>
</html>`;
};
