export async function GET(request) {
  const requestUrl = new URL(request.url);
  if (requestUrl.searchParams.get("token") !== "lihYHONg7DDKHI7NK1ZpUJaCSifx4uJajyK7IU0CEA7eyD3T") {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  const host = "pertineo-download-officialthesoul-7814.vercel.app";
  const key = "9c4a71e2b8f603d5a1c9e7b4f2d8063a";
  const keyLocation = `https://${host}/${key}.txt`;
  const urlList = [
    `https://${host}/`,
    `https://${host}/privacidad.html`
  ];

  try {
    const upstream = await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify({ host, key, keyLocation, urlList })
    });
    const details = await upstream.text();
    return Response.json({
      provider: "IndexNow",
      httpStatus: upstream.status,
      accepted: upstream.status === 200,
      pendingVerification: upstream.status === 202,
      urlsSubmitted: urlList,
      response: details || null
    }, { status: upstream.ok ? 200 : 502 });
  } catch (error) {
    return Response.json({
      provider: "IndexNow",
      error: String(error)
    }, { status: 502 });
  }
}
