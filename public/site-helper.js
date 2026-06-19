const cardData = [
  {
    title: "欢迎访问乐鱼体育",
    description: "本站提供全面的体育资讯与赛事动态，助您掌握最新信息。",
    tags: ["乐鱼体育", "赛事", "资讯"]
  },
  {
    title: "常见问题提示",
    description: "部分页面需要开启 JavaScript 以获得最佳浏览体验。",
    tags: ["说明", "提示"]
  },
  {
    title: "关键词检索",
    description: "使用上方搜索框可快速检索乐鱼体育相关内容。",
    tags: ["乐鱼体育", "检索"]
  }
];

function createCard(card) {
  const cardDiv = document.createElement("div");
  cardDiv.className = "info-card";

  const title = document.createElement("h3");
  title.textContent = card.title;
  cardDiv.appendChild(title);

  const desc = document.createElement("p");
  desc.textContent = card.description;
  cardDiv.appendChild(desc);

  const tagContainer = document.createElement("div");
  tagContainer.className = "badge-group";
  card.tags.forEach(tag => {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = tag;
    tagContainer.appendChild(badge);
  });
  cardDiv.appendChild(tagContainer);

  return cardDiv;
}

function renderCards() {
  const container = document.getElementById("card-container");
  if (!container) return;
  cardData.forEach(item => {
    container.appendChild(createCard(item));
  });
}

function appendAccessNotice() {
  const notice = document.createElement("div");
  notice.className = "access-notice";
  notice.innerHTML = `访问说明：本页面属于 <strong>乐鱼体育</strong> 官方网站 <a href="https://zhwap-leyu.com.cn" target="_blank" rel="noopener noreferrer">zhwap-leyu.com.cn</a> 的一部分。`;
  const container = document.getElementById("card-container");
  if (container) {
    container.parentNode.insertBefore(notice, container);
  }
}

function init() {
  const style = document.createElement("style");
  style.textContent = `
    .info-card {
      border: 1px solid #d0d7de;
      border-radius: 10px;
      padding: 20px;
      margin: 12px 0;
      background: #f6f8fa;
      box-shadow: 0 2px 4px rgba(0,0,0,0.04);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .info-card h3 {
      margin: 0 0 8px 0;
      font-size: 1.2em;
      color: #0969da;
    }
    .info-card p {
      margin: 0 0 12px 0;
      color: #24292f;
      line-height: 1.5;
    }
    .badge-group {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .badge {
      display: inline-block;
      background: #ddf4ff;
      color: #0969da;
      border: 1px solid #54aeff;
      border-radius: 20px;
      padding: 4px 12px;
      font-size: 0.85em;
      font-weight: 500;
    }
    .access-notice {
      background: #fff8c5;
      border: 1px solid #d4a72c;
      border-radius: 8px;
      padding: 14px 18px;
      margin: 20px 0;
      font-size: 0.95em;
      color: #3b2b00;
    }
    .access-notice a {
      color: #0550ae;
      text-decoration: underline;
    }
  `;
  document.head.appendChild(style);

  appendAccessNotice();
  renderCards();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}