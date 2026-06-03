// 博客网站交互功能

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 移动端菜单切换
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            // 切换菜单图标
            this.textContent = nav.classList.contains('active') ? '✕' : '☰';
        });
    }
    
    // 文章卡片点击效果
    const articleCards = document.querySelectorAll('.article-card');
    
    articleCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 防止点击链接时触发卡片点击
            if (e.target.tagName === 'A') return;
            
            // 添加点击效果
            this.style.backgroundColor = '#f5f9ff';
            
            // 1秒后恢复原色
            setTimeout(() => {
                this.style.backgroundColor = '';
            }, 1000);
            
            // 获取文章ID
            const articleId = this.getAttribute('data-id');
            console.log(`点击了文章ID: ${articleId}`);
        });
    });
    
    // 订阅表单处理
    const subscribeForm = document.querySelector('.subscribe-form');
    
    if (subscribeForm) {
        subscribeForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const email = emailInput.value.trim();
            
            if (!email) {
                alert('请输入有效的邮箱地址');
                return;
            }
            
            // 简单验证邮箱格式
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('请输入有效的邮箱地址');
                return;
            }
            
            // 模拟订阅成功
            alert(`感谢订阅！确认邮件已发送至 ${email}`);
            emailInput.value = '';
            
            // 在实际应用中，这里会发送AJAX请求到服务器
            console.log(`用户订阅邮箱: ${email}`);
        });
    }
    
    // 标签点击效果
    const tags = document.querySelectorAll('.tag');
    
    tags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagName = this.textContent;
            console.log(`点击了标签: ${tagName}`);
            
            // 添加视觉反馈
            this.style.backgroundColor = '#3498db';
            this.style.color = 'white';
            
            // 1秒后恢复原色
            setTimeout(() => {
                this.style.backgroundColor = '';
                this.style.color = '';
            }, 1000);
        });
    });
    
    // 导航链接点击效果
    const navLinks = document.querySelectorAll('.nav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // 移除所有链接的active类
            navLinks.forEach(l => l.classList.remove('active'));
            
            // 为当前点击的链接添加active类
            this.classList.add('active');
            
            // 如果是移动端，点击后关闭菜单
            if (window.innerWidth <= 768) {
                nav.classList.remove('active');
                menuToggle.textContent = '☰';
            }
        });
    });
    
    // 控制台欢迎信息
    console.log('欢迎访问技术博客！');
});