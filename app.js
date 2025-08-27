const WP_API = "https://shayarilifafa.wuaze.com/wp-json/wp/v2/posts?_embed&per_page=5";

async function loadPosts(){
  try {
    const res = await fetch(WP_API);
    if (!res.ok) throw new Error("Network response not ok: "+res.status);
    const posts = await res.json();
    const container = document.getElementById("posts");
    container.innerHTML = "";

    if (!posts.length) {
      container.innerHTML = "<p>कोई पोस्ट नहीं मिली।</p>";
      return;
    }

    posts.forEach(p => {
      const title = p.title && p.title.rendered ? p.title.rendered : "Untitled";
      const excerpt = p.excerpt && p.excerpt.rendered ? p.excerpt.rendered : "";
      const link = p.link || "#";

      const article = document.createElement("article");
      article.innerHTML = `
        <h2>${title}</h2>
        <div>${excerpt}</div>
        <a class="readmore" href="${link}" target="_blank" rel="noopener">पूरा पढ़ें</a>
      `;
      container.appendChild(article);
    });

  } catch (err) {
    console.error(err);
    document.getElementById("posts").innerText = "डेटा लोड करने में समस्या: " + err.message;
  }
}

loadPosts();
