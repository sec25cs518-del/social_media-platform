// CONNECTLY - SOCIAL MEDIA PLATFORM

const starterPosts = [
    {
        id: 1,
        name: "Mira Joseph",
        initial: "M",
        mood: "🎨 Creative",
        text: "Art is not just about drawing. It is about expressing our imagination. #Creativity #Art",
        likes: 24,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 2,
        name: "Arun Kumar",
        initial: "A",
        mood: "📚 Learning",
        text: "Started learning JavaScript today. Every small step makes a difference! #Coding #Learning",
        likes: 18,
        liked: false,
        saved: false,
        comments: []
    },
    {
        id: 3,
        name: "Nila Raman",
        initial: "N",
        mood: "🌱 Growing",
        text: "Planting a seed today is believing in tomorrow. #Nature #PositiveVibes",
        likes: 35,
        liked: false,
        saved: false,
        comments: []
    }
];

const starterPeople = [
    { name: "Mira Joseph", handle: "@mira.draws", following: false },
    { name: "Arun Kumar", handle: "@arun.codes", following: false },
    { name: "Nila Raman", handle: "@nila.green", following: false }
];

let posts = JSON.parse(localStorage.getItem("connectlyPosts")) || starterPosts;
let people = JSON.parse(localStorage.getItem("connectlyPeople")) || starterPeople;
let nextId = Math.max(0, ...posts.map(p => p.id)) + 1;

let currentView = "home";
let searchTerm = "";

function saveData() {
    localStorage.setItem("connectlyPosts", JSON.stringify(posts));
    localStorage.setItem("connectlyPeople", JSON.stringify(people));
}

function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

function safeText(text) {
    return String(text).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[char]));
}

// CREATE A NEW POST

function addPost() {
    const input = document.getElementById("postInput");
    const text = input.value.trim();

    if (text === "") {
        showToast("Please write something first!");
        return;
    }

    const newPost = {
        id: nextId++,
        name: "Bhavashree B",
        initial: "B",
        mood: document.getElementById("mood").value,
        text: text,
        likes: 0,
        liked: false,
        saved: false,
        comments: [],
        isMine: true
    };

    posts.unshift(newPost);

    input.value = "";
    document.getElementById("charCount").textContent = "0/400";

    saveData();
    showFeed("home");
    showToast("Your post was published successfully! 🎉");
}

// CHARACTER COUNTER

document.getElementById("postInput").addEventListener("input", function() {
    document.getElementById("charCount").textContent =
        this.value.length + "/400";
});

// DISPLAY POSTS

function renderPosts() {
    const container = document.getElementById("posts");

    let filtered = [...posts];

    if (currentView === "saved") {
        filtered = filtered.filter(post => post.saved);
    }

    if (currentView === "profile") {
        filtered = filtered.filter(post => post.isMine);
    }

    if (currentView === "explore") {
        filtered = filtered.filter(post =>
            post.text.toLowerCase().includes(searchTerm) ||
            post.name.toLowerCase().includes(searchTerm)
        );
    }

    if (currentView === "home" && searchTerm) {
        filtered = filtered.filter(post =>
            post.text.toLowerCase().includes(searchTerm) ||
            post.name.toLowerCase().includes(searchTerm)
        );
    }

    if (document.getElementById("sort").value === "popular") {
        filtered.sort((a, b) => b.likes - a.likes);
    } else {
        filtered.sort((a, b) => b.id - a.id);
    }

    container.innerHTML = filtered.map(post => `
        <article class="post">

            <div class="post-header">
                <div class="avatar">${safeText(post.initial)}</div>

                <div>
                    <strong>${safeText(post.name)}</strong>
                    <p>Connectly Community · Just now</p>
                </div>

                <span class="mood">${safeText(post.mood)}</span>
            </div>

            <div class="post-content">
                ${safeText(post.text).replace(
                    /(^|\s)(#[a-zA-Z0-9_]+)/g,
                    '$1<span class="hashtag" data-tag="$2">$2</span>'
                )}
            </div>

            <div class="post-info">
                ${post.comments.length} Comments · Community Post
            </div>

            <div class="post-actions">
                <button class="${post.liked ? "liked" : ""}"
                    onclick="likePost(${post.id})">
                    ${post.liked ? "❤️" : "🤍"} ${post.likes} Like
                </button>

                <button onclick="toggleComments(${post.id})">
                    💬 Comment
                </button>

                <button onclick="savePost(${post.id})">
                    ${post.saved ? "🔖 Saved" : "📌 Save"}
                </button>
            </div>

            <div id="comments-${post.id}" class="comments" hidden>

                ${post.comments.map(comment => `
                    <div class="comment">
                        <strong>${safeText(comment.user)}</strong>:
                        ${safeText(comment.text)}
                    </div>
                `).join("")}

                <form class="comment-form"
                    onsubmit="addComment(event, ${post.id})">

                    <input name="comment"
                        placeholder="Write a comment..."
                        maxlength="180"
                        required>

                    <button type="submit">Send</button>
                </form>

            </div>
        </article>
    `).join("");

    document.getElementById("postCount").textContent =
        posts.filter(post => post.isMine).length;
}

// LIKE FEATURE

function likePost(id) {
    const post = posts.find(p => p.id === id);

    post.liked = !post.liked;
    post.likes += post.liked ? 1 : -1;

    saveData();
    renderPosts();
}

// SAVE POST FEATURE

function savePost(id) {
    const post = posts.find(p => p.id === id);

    post.saved = !post.saved;

    saveData();
    renderPosts();

    showToast(post.saved ? "Post saved! 🔖" : "Post removed from saved posts.");
}

// COMMENT FEATURE

function toggleComments(id) {
    const area = document.getElementById("comments-" + id);
    area.hidden = !area.hidden;
}

function addComment(event, id) {
    event.preventDefault();

    const input = event.target.elements.comment;
    const text = input.value.trim();

    if (!text) return;

    const post = posts.find(p => p.id === id);

    post.comments.push({
        user: "Bhavashree",
        text: text
    });

    saveData();
    renderPosts();

    showToast("Comment added successfully!");
}

// FOLLOW FEATURE

function renderPeople() {
    document.getElementById("people").innerHTML =
        people.map((person, index) => `
            <div class="person">
                <span>
                    <strong>${safeText(person.name)}</strong><br>
                    ${safeText(person.handle)}
                </span>

                <button class="follow-btn ${person.following ? "following" : ""}"
                    onclick="toggleFollow(${index})">
                    ${person.following ? "Following" : "+ Follow"}
                </button>
            </div>
        `).join("");

    document.getElementById("followingCount").textContent =
        64 + people.filter(p => p.following).length;
}

function toggleFollow(index) {
    people[index].following = !people[index].following;

    saveData();
    renderPeople();

    showToast(
        people[index].following
            ? "You are now following " + people[index].name
            : "You unfollowed " + people[index].name
    );
}

// TRENDING HASHTAGS

function renderTrending() {
    const counts = {};

    posts.forEach(post => {
        const tags = post.text.match(/#[a-zA-Z0-9_]+/g) || [];

        tags.forEach(tag => {
            counts[tag] = (counts[tag] || 0) + 1;
        });
    });

    const trending = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    document.getElementById("trending").innerHTML =
        trending.length
        ? trending.map(([tag, count]) => `
            <div class="trend">
                <strong>${safeText(tag)}</strong>
                <button onclick="searchTag('${tag}')">Explore</button>
                <p>${count} community posts</p>
            </div>
        `).join("")
        : "<p>No trending topics yet.</p>";
}

// SEARCH FEATURE

function searchPosts() {
    searchTerm = document.getElementById("search")
        .value.trim().toLowerCase();

    if (currentView !== "saved" && currentView !== "profile") {
        currentView = "home";
    }

    renderPosts();
}

function searchTag(tag) {
    document.getElementById("search").value = tag;
    searchTerm = tag.toLowerCase();

    showFeed("explore");
}

// NAVIGATION

function showFeed(view) {
    currentView = view;
    searchTerm = "";

    document.getElementById("search").value = "";

    const titles = {
        home: "Community Feed",
        explore: "Explore Community",
        saved: "Your Saved Posts",
        profile: "My Posts"
    };

    document.getElementById("feedTitle").textContent = titles[view];

    renderPosts();
}

// DARK MODE

function toggleTheme() {
    document.body.classList.toggle("dark");

    localStorage.setItem(
        "connectlyTheme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
}

// DAILY PROMPT

function usePrompt() {
    document.getElementById("postInput").value =
        "One small thing that made me happy today was... ";

    document.getElementById("charCount").textContent =
        document.getElementById("postInput").value.length + "/400";

    document.getElementById("postInput").focus();
}

// HASHTAG CLICK

document.getElementById("posts").addEventListener("click", function(event) {
    const tag = event.target.closest("[data-tag]");

    if (tag) {
        searchTag(tag.dataset.tag);
    }
});

// INITIALIZE WEBSITE

if (localStorage.getItem("connectlyTheme") === "dark") {
    document.body.classList.add("dark");
}

renderPosts();
renderPeople();
renderTrending();