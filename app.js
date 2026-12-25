
// ===================================
// MASKO - MAIN APP JAVASCRIPT
// ===================================

// CREATE A NEW POST
function createPost() {
  const input = document.getElementById("postInput");
  const feed = document.getElementById("postFeed");

  const message = input.value.trim();

  if (!message) {
    alert("Please write something before posting.");
    return;
  }

  const post = document.createElement("article");
  post.className = "card";

  const header = document.createElement("div");
  header.className = "post-header";

  const avatar = document.createElement("div");
  avatar.className = "avatar";

  const userInfo = document.createElement("div");

  const username = document.createElement("strong");
  username.textContent = "MASKO Member";

  const time = document.createElement("p");
  time.textContent = "Just now";
  time.style.cssText = "color:#829087;font-size:12px;margin-top:4px;";

  userInfo.append(username, time);
  header.append(avatar, userInfo);

  const content = document.createElement("p");
  content.textContent = message;
  content.style.cssText = "line-height:1.7;margin:15px 0;white-space:pre-wrap;";

  const actions = document.createElement("div");
  actions.className = "post-actions";

  const like = document.createElement("button");
  like.textContent = "♡ Like";
  like.onclick = () => likePost(like);

  const comment = document.createElement("button");
  comment.textContent = "💬 Comment";
  comment.onclick = () => alert("Comments will be added soon!");

  const share = document.createElement("button");
  share.textContent = "↗ Share";
  share.onclick = () => sharePost(message);

  actions.append(like, comment, share);
  post.append(header, content, actions);

  feed.prepend(post);

  input.value = "";
}

// LIKE A POST
function likePost(button) {
  const liked = button.dataset.liked === "true";

  button.dataset.liked = String(!liked);
  button.textContent = liked ? "♡ Like" : "♥ Liked";
  button.style.color = liked ? "" : "#239b70";
}

// SHARE A POST
async function sharePost(message = "") {
  const shareData = {
    title: "MASKO",
    text: message || "Join MASKO - Connect. Work. Grow.",
    url: window.location.href
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(
        shareData.text + " " + shareData.url
      );
      alert("Share link copied!");
    } else {
      alert("Sharing is not supported on this browser.");
    }
  } catch (error) {
    if (error.name !== "AbortError") {
      alert("Unable to share right now.");
    }
  }
}

// FIND WORKERS
function findWorker(category) {
  alert("You selected " + category + ". Worker discovery is coming soon!");
}

console.log("MASKO is running successfully!");
