// 非博文页在 content/comment-threads.json 登记。改路径时保留编号，不按展示顺序重新编号。
var pageThreads = fetch("content/comment-threads.json").then(function (response) {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
}).then(function (threads) {
    if (!Array.isArray(threads)) throw new Error("评论索引格式错误");
    return threads;
}).catch(function (error) {
    console.error("无法读取评论索引", error);
    return [];
});

// 页面加载和通知链接 /articles/@编号 使用同一份映射。博文沿用原有的文章编号。
async function findCommentThread(matches) {
    for (var article of articleList) {
        var thread = { id: article.id, path: pathArticles + "/" + article.fileName };
        if (matches(thread)) return thread;
    }
    return (await pageThreads).find(matches);
}

var dwComment = null;

document.addEventListener("DOMContentLoaded", function () {
    var node = document.getElementById("DwComment");
    if (typeof DwComment !== "function") {
        node.textContent = "评论加载失败，请刷新重试";
        return;
    }
    dwComment = new DwComment("https://comment.dwscdv3.com", node);
});

function renderComment(thread) {
    // 同页切换章节只移动视口，不重建表单，以免丢掉草稿。
    if (thread && dwComment.threadId === thread.id && dwComment.node.querySelector("form")) {
        focusComment();
        return;
    }
    dwComment.threadId = thread ? thread.id : 0;
    dwComment.load(function (e) {
        if (e.success) focusComment();
    });
}

function focusComment() {
    var url = getURLParts();
    if (!url.hash && !url.options.Comment) return;
    var target = document.getElementById(url.hash || "comment-" + url.options.Comment);
    if (!target || !document.getElementById("comment").contains(target)) return;
    if (target.classList.contains("dwcomment-comment")) target.style.backgroundColor = "rgba(255, 191, 0, 0.3)";
    // 等表单排版后再定位，避免长页面的滚动动画停在动态展开的正文中。
    target.scrollIntoView({ block: target.id === "comment-header" ? "start" : "center" });
}
