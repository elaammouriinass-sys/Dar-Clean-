// Reçoit le code GitHub, l'échange contre un jeton, puis le transmet à Decap CMS.
module.exports = async (req, res) => {
  const cookies = req.headers.cookie || "";
  const expected = (cookies.match(/oauth_state=([a-f0-9]+)/) || [])[1];
  const { code, state } = req.query;

  if (!code || !state || !expected || state !== expected) {
    res.statusCode = 400;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    return res.end("Requête de connexion invalide. Recommencez depuis /admin/.");
  }

  const reponse = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_id: process.env.GITHUB_CLIENT_ID,
      client_secret: process.env.GITHUB_CLIENT_SECRET,
      code
    })
  });
  const donnees = await reponse.json();
  if (!donnees.access_token) {
    res.statusCode = 401;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    const detail = donnees.error ? ` (${donnees.error})` : "";
    return res.end("La connexion GitHub a échoué. Recommencez depuis /admin/." + detail);
  }

  const jeton = JSON.stringify({ token: donnees.access_token, provider: "github" });
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Set-Cookie", "oauth_state=; Path=/; Max-Age=0");
  res.end(`<!DOCTYPE html><html lang="fr"><body><script>
(function () {
  var provider = "github";
  var jeton = ${JSON.stringify(jeton)};
  function recevoir(e) {
    window.opener.postMessage("authorization:" + provider + ":success:" + jeton, e.origin);
    window.removeEventListener("message", recevoir, false);
  }
  window.addEventListener("message", recevoir, false);
  window.opener.postMessage("authorizing:" + provider, "*");
})();
</script><p>Connexion réussie. Vous pouvez fermer cette fenêtre.</p></body></html>`);
};
