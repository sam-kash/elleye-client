async function fetchBMS() {
  const url = "https://in.bookmyshow.com/cinemas/jorhat/eleye-multiplex-jorhat/buytickets/ELYE/20260801";
  console.log("Fetching URL:", url);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5"
      }
    });
    const html = await res.text();
    console.log("Response Status:", res.status);
    console.log("HTML length:", html.length);

    // Look for JSON-LD script or window.__INITIAL_STATE__
    const initialStateMatch = html.match(/window\.__INITIAL_STATE__\s*=\s*({.*?});/s) || html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
    if (initialStateMatch) {
      console.log("Found embedded state/script snippet:", initialStateMatch[1].slice(0, 500));
    }

    // Look for movie titles, showtimes, format in HTML
    const titleMatches = [...html.matchAll(/class="[^"]*showtimes-movie-name[^"]*"[^>]*>(.*?)<\/a>/g)].map(m => m[1]);
    console.log("Titles found via regex:", titleMatches);

    // Print text content snippets around 'buytickets' or movie names
    const textSnippet = html.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                            .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                            .replace(/<[^>]+>/g, ' ')
                            .replace(/\s+/g, ' ');
    
    console.log("Snippet:", textSnippet.slice(0, 2000));
  } catch (err) {
    console.error("Error:", err);
  }
}

fetchBMS();
