const TARGET_URL = "https://YOUR-USERNAME.github.io/he-static-page/";

document.getElementById('saveBtn').addEventListener('click', async () => {
  const msisdn = document.getElementById('msisdnInput').value.trim();
  if (!msisdn) return;

  await chrome.cookies.set({
    url: TARGET_URL,
    name: "test_msisdn",
    value: msisdn,
    path: "/"
  });

  document.getElementById('status').innerText = `Cookie set: ${msisdn}`;
});

document.getElementById('clearBtn').addEventListener('click', async () => {
  await chrome.cookies.remove({
    url: TARGET_URL,
    name: "test_msisdn"
  });

  document.getElementById('msisdnInput').value = '';
  document.getElementById('status').innerText = "Cookie cleared";
});
