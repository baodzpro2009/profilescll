const axios = require("axios");

let CLIENT_ID = null;
let lastUpdate = 0;

async function getClientId() {
  if (CLIENT_ID && Date.now() - lastUpdate < 60 * 60 * 1000) {
    return CLIENT_ID;
  }

  try {
    console.log("🔄 Đang lấy client_id mới...");

    const html = await axios.get("https://soundcloud.com").then(r => r.data);

    const scriptUrls = [...html.matchAll(/https:\/\/a-v2\.sndcdn\.com\/assets\/.+?\.js/g)]
      .map(m => m[0]);

    for (let url of scriptUrls) {
      try {
        const js = await axios.get(url).then(r => r.data);

        const match = js.match(/client_id:"([a-zA-Z0-9]+)"/);
        if (match) {
          CLIENT_ID = match[1];
          lastUpdate = Date.now();
          console.log("✅ Lấy client_id:", CLIENT_ID);
          return CLIENT_ID;
        }
      } catch {}
    }

  } catch (e) {
    console.log("❌ Lỗi lấy client_id:", e.message);
  }

  throw new Error("Không lấy được client_id");
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Credentials", "true");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT");
  res.setHeader(
    "Access-Control-Allow-Headers",
    "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version"
  );
  
  if (req.method === "OPTIONS") {
    res.status(200).end();
    return;
  }

  const q = req.query.q;
  if (!q) return res.json([]);

  try {
    const client_id = await getClientId();

    const { data } = await axios.get(
      "https://api-v2.soundcloud.com/search/tracks",
      {
        params: {
          q,
          client_id,
          limit: 5
        }
      }
    );

    const tracks = data.collection.map(t => ({
      title: t.title,
      user: t.user.username,
      stream: t.media?.transcodings?.[0]?.url
    }));

    res.json(tracks);
  } catch (e) {
    console.log("❌ SEARCH ERROR:", e.message);
    res.json([]);
  }
};
