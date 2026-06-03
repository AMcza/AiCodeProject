// 文章数据
const articles = [
    {id: 1, title: "Web开发趋势", content: "## Web开发趋势\n现代Web开发越来越注重...", tags: ["前端", "技术"], date: "2023-10-01"},
    {id: 2, title: "JavaScript技巧", content: "## JavaScript技巧\n分享一些实用的JS技巧...", tags: ["JavaScript"], date: "2023-09-28"}
];

// 页面切换
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        document.getElementById(e.target.dataset.page).classList.add('active');
    });
});

// 渲染文章列表
function renderArticles() {
    const container = document.getElementById('article-list');
    container.innerHTML = articles.map(article => `
        <div class="article-card" data-id="${article.id}">
            <h3>${article.title}</h3>
            <p>${article.date} | ${article.tags.join(', ')}</p>
        </div>
    `).join('');
    
    // 文章点击事件
    document.querySelectorAll('.article-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = card.dataset.id;
            const article = articles.find(a => a.id == id);
            document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
            document.getElementById('article-detail').innerHTML = `
                <h2>${article.title}</h2>
                <p><small>${article.date} | ${article.tags.join(', ')}</small></p>
                <div>${article.content}</div>
                <textarea placeholder="添加评论..." id="comment"></textarea>
                <button onclick="addComment()">提交评论</button>
            `;
            document.getElementById('article-detail').classList.add('active');
        });
    });
}

// 搜索功能
document.getElementById('search').addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = articles.filter(a => 
        a.title.toLowerCase().includes(term) || 
        a.tags.some(t => t.toLowerCase().includes(term))
    );
    document.getElementById('article-list').innerHTML = filtered.map(article => `
        <div class="article-card" data-id="${article.id}">
            <h3>${article.title}</h3>
            <p>${article.date} | ${article.tags.join(', ')}</p>
        </div>
    `).join('');
});

// 初始化
document.addEventListener('DOMContentLoaded', () => {
    renderArticles();
    document.getElementById('about').innerHTML = "<h2>个人简介</h2><p>一名热爱技术的开发者...</p>";
    document.getElementById('categories').innerHTML = "<h2>分类</h2><p>前端开发, JavaScript, CSS</p>";
});