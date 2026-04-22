const fs = require("fs");

function randomWord() {
    const words = [
        "money", "health", "brain", "focus", "success",
        "habit", "growth", "learning", "mindset", "wealth",
        "discipline", "productivity", "energy", "life"
    ];
    return words[Math.floor(Math.random() * words.length)];
}

function generateContent(wordCount = 300) {
    let content = [];
    for (let i = 0; i < wordCount; i++) {
        content.push(randomWord());
    }
    return content.join(" ");
}

let posts = [];

for (let i = 1; i <= 500; i++) {
    posts.push({
        title: `Post ${i} about ${randomWord()}`,
        url: `/posts/post-${i}`,
        content: generateContent(300)
    });
}

fs.writeFileSync("data/search.json", JSON.stringify(posts, null, 2));

console.log("search.json generated!");