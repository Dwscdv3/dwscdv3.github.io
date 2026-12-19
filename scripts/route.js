var mainTitle = "Dwscdv3";

var useHashbang = ["dwscdv3.github.io", "www2.dwscdv3.com", "gh-pages.dwscdv3.com"].indexOf(location.hostname) >= 0;

var path404 = "/404";
var pathHomePage = "/about";
var pathIndex = "/index";
var pathArticles = "/articles";

var routePipeline = [{
    regex: /(^$|^\/$)/,
    callback: function (args) {
        args.redirect = pathHomePage;
    }
}, {
    regex: new RegExp("^" + pathIndex + "(/(\\d+)?)?$"),
    callback: function (args) {
        if (!args.match[2]) {
            args.redirect = pathIndex + "/1";
            return;
        }
        var page = parseInt(args.match[2]);
        if (page > 0) {
            renderIndex(page);
        } else {
            args.redirect = path404;
        }
    }
}, {
    regex: new RegExp("^" + pathArticles + "/@(\\d+)$"),
    callback: async function (args) {
        var id = Number(args.match[1]);
        var thread = await findCommentThread(function (item) { return item.id === id; });
        args.redirect = thread ? thread.path : path404;
    }
}];

document.addEventListener("DOMContentLoaded", route);
if (useHashbang) {
    window.addEventListener("hashchange", route);
} else {
    window.addEventListener("popstate", route);
}
document.addEventListener("DOMContentLoaded", getIndex);
document.addEventListener("DOMContentLoaded", setLinkForPushStateSPA);

// 标记为替换当前页的游戏入口不保留项目页。修饰键和中键仍交给浏览器。
document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest("a[external][data-replace]");
    if (!link || link.origin !== location.origin || link.target || link.hasAttribute("download")) return;
    e.preventDefault();
    location.replace(link.href);
});

var routeVersion = 0;
var currentPath = null;

function route() {
    var version = ++routeVersion;
    var path = getURLParts().path.replace(/\/+$/, "");
    var handled = false;
    waitForIndex(async function () {
        if (version !== routeVersion) return;
        if (window.dwComment && path !== currentPath) dwComment.reset();
        currentPath = path;
        for (var i = 0; i < routePipeline.length; i++) {
            var rule = routePipeline[i];
            var match = path.match(rule.regex);
            if (match != null) {
                var args = {
                    handled: true,
                    match: match,
                    redirect: null
                };
                await rule.callback(args);
                if (version !== routeVersion) return;
                if (args.handled) {
                    handled = true;
                    if (args.redirect) {
                        goTo(args.redirect, true, true);
                        return;
                    }
                    break;
                }
            }
        }
        if (!handled) {
            if (path.startsWith("/")) {
                $("#loading").classList.add("show");
                ajaxGet("/content" + path + ".md", async function () {
                    if (this.readyState !== XMLHttpRequest.DONE || version !== routeVersion) return;
                    renderMarkdown.call(this);
                    if (!window.dwComment) return;
                    // 正文会重置滚动位置，渲染后再定位通知链接里的评论。
                    var thread = this.status >= 200 && this.status < 400
                        ? await findCommentThread(function (item) { return item.path === path; })
                        : null;
                    if (version === routeVersion) renderComment(thread);
                });
            } else {
                goTo(path404);
                return;
            }
        } else {
            $("#loading").classList.remove("show");
            if (window.dwComment) renderComment(null);
        }

        if (window.innerWidth < AltLayoutWidth) {
            $("#navCollapse").click();
        }
    });
}

/**
 * path: "/xxx" (URL decoded, with leading '/')  
 * options: { key1: "value1", key2: "value2", ... }  
 * rawOptions: "?key1=value1&key2=value2&..."  
 * hash: "xxx" (URL decoded, without leading '#')  
 */
function getURLParts() {
    if (useHashbang) {
        var options = "", hash = "";
        var hashIndex = location.hash.lastIndexOf("#");
        if (hashIndex > 1) {  // location.hash[0] is always '#', [1] is always path
            hash = decodeURIComponent(location.hash.substring(hashIndex + 1));
        } else {
            hashIndex = 0x7FFFFFFF;
        }
        var optIndex = location.hash.indexOf("?");
        if (optIndex > 1) {
            options = location.hash.substring(optIndex, hashIndex);
        } else {
            optIndex = 0x7FFFFFFF;
        }
        return {
            path: decodeURIComponent(location.hash.substring(1, Math.min(hashIndex, optIndex))),
            options: getOptions(options),
            rawOptions: options,
            hash: hash,
        };
    } else {
        return {
            path: decodeURIComponent(location.pathname),
            options: getOptions(location.search),
            rawOptions: location.search,
            hash: decodeURIComponent(location.hash.substring(1)),
        }
    }
}

function getOptions(query) {
    if (!query) return {};
    var obj = {};
    query.substring(1).split("&").forEach(function (elem) {
        var pair = elem.split("=");
        obj[decodeURIComponent(pair[0])] = decodeURIComponent(pair[1]);
    });
    return obj;
}

function goTo(path, preserveOptions, replaceState) {
    var options = preserveOptions ? getURLParts().rawOptions : "";
    if (useHashbang) {
        location.hash = "#" + path + options;
    } else {
        if (replaceState) {
            history.replaceState(null, path, path + options);
        } else {
            history.pushState(null, path, path + options);
        }
        route();
    }
}

var articleList = null;

function getIndex() {
    ajaxGet("/articles/index.json", function () {
        if (this.readyState == XMLHttpRequest.DONE) {
            var _articleList = JSON.parse(this.responseText);
            _articleList.forEach(function (article) {
                article.date = new Date(Date.parse(article.dateString));
            });

            _articleList.sort(function (a, b) {
                return b.id - a.id;
            });

            articleList = _articleList;

            renderRecentArticlesList();
        }
    });
}

function waitForIndex(callback) {
    if (articleList != null) {
        callback();
    } else {
        var i = setInterval(function () {
            if (articleList != null) {
                clearInterval(i);
                callback();
            }
        }, 50);
    }
}

var itemsPerPage = 10;

function renderIndex(page) {
    if (!page) {
        page = 1;
    }

    document.title = "文章索引" + " - " + mainTitle;
    $article.innerHTML = "<h1>文章索引</h1><br>";

    for (var i = (page - 1) * itemsPerPage; i < min(page * itemsPerPage, articleList.length); i++) {
        var index = document.createElement("div");
        index.className = "index-row";
        var title = document.createElement("div");
        title.className = "index-title";
        var anchor = document.createElement("a");
        anchor.appendChild(document.createTextNode(articleList[i].title));
        anchor.href = "#/articles/" + articleList[i].fileName;
        title.appendChild(anchor);
        index.appendChild(title);
        var date = document.createElement("div");
        date.className = "index-date";
        date.appendChild(document.createTextNode(formatAlignedDate(articleList[i].date, "　")));
        index.appendChild(date);
        $article.appendChild(index);
    }

    var pageControl = document.createElement("div");
    pageControl.classList.add("page-control");

    var prevPage = document.createElement("a");
    if (page <= 1) {
        prevPage.classList.add("anchor-disabled");
    }
    prevPage.addEventListener("click", function () {
        if (!this.classList.contains("anchor-disabled")) {
            if (page > 1) {
                goTo(pathIndex + "/" + (page - 1), true);
            }
        }
    });
    prevPage.appendChild(document.createTextNode("← 上一页 "));
    pageControl.appendChild(prevPage);

    var nextPage = document.createElement("a");
    if (page >= Math.ceil(articleList.length / itemsPerPage)) {
        nextPage.classList.add("anchor-disabled");
    }
    nextPage.addEventListener("click", function () {
        if (!this.classList.contains("anchor-disabled")) {
            goTo(pathIndex + "/" + (page + 1), true);
        }
    });
    nextPage.appendChild(document.createTextNode(" 下一页 →"));
    pageControl.appendChild(nextPage);

    $article.appendChild(pageControl);

    setLinkForPushStateSPA();

    window.scrollTo(0, 0);
}

function renderRecentArticlesList() {
    var recentPostsList = $("#recentPosts");
    recentPostsList.innerHTML = "";
    for (var i = 0; i < min(5, articleList.length); i++) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#/articles/" + articleList[i].fileName;
        a.appendChild(document.createTextNode(articleList[i].shortTitle ? articleList[i].shortTitle : articleList[i].title));
        li.appendChild(a);
        recentPostsList.appendChild(li);
    }
    setLinkForPushStateSPA();
    Ps.update();
}

function setLinkForPushStateSPA() {
    if (!useHashbang) {
        Array.from(document.querySelectorAll("a")).forEach(function (element) {
            if (element.getAttribute("href") && element.getAttribute("href").startsWith("#/")) {
                element.setAttribute("href", element.getAttribute("href").substring(1));
                element.dataset.fixed = "true"; // This attr is just for quick debug purpose
            }
            if (!element.dataset.hooked && element.origin === location.origin && !element.hasAttribute("external")) {
                element.addEventListener("click", function (e) {
                    e.preventDefault();
                    goTo(this.href);
                });
                element.dataset.hooked = "true";
            }
        });
    } else {
        Array.from(document.querySelectorAll("a")).forEach(function (element) {
            if (element.getAttribute("href")?.startsWith("/") && !element.getAttribute("href").startsWith("//")) {
                element.setAttribute("href", "#" + element.getAttribute("href"));
                element.dataset.fixed = "true";
            }
        });
    }
}