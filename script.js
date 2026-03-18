document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const contents = document.querySelectorAll('.content');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);

            // Remove active class from all links and contents
            navLinks.forEach(l => l.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));

            // Add active class to clicked link and corresponding content
            this.classList.add('active');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // Add some interactive elements
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.transition = 'transform 0.3s';
        });
        section.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Simple scroll animation for nav
    window.addEventListener('scroll', function() {
        const nav = document.querySelector('nav');
        if (window.scrollY > 50) {
            nav.style.backgroundColor = 'rgba(44, 62, 80, 0.9)';
        } else {
            nav.style.backgroundColor = '#2c3e50';
        }
    });

    // JavaScript - 文字轮播 + 交互效果
    const texts = document.querySelectorAll('.rotating-text span');
    let current = 0;

    function rotateText() {
        // 移除当前active
        texts[current].classList.remove('active');

        // 计算下一个
        current = (current + 1) % texts.length;

        // 添加新的active
        texts[current].classList.add('active');

        // 每轮播一次，随机改变动画速度增加趣味性
        if (current === 0) {
            const randomDelay = 2500 + Math.random() * 1000;
            clearInterval(rotationInterval);
            rotationInterval = setInterval(rotateText, randomDelay);
        }
    }

    // 初始启动
    let rotationInterval = setInterval(rotateText, 3000);

    // 鼠标悬停暂停轮播
    document.querySelector('.rotating-text').addEventListener('mouseenter', () => {
        clearInterval(rotationInterval);
    });

    // 鼠标离开恢复轮播
    document.querySelector('.rotating-text').addEventListener('mouseleave', () => {
        rotationInterval = setInterval(rotateText, 3000);
    });

    // 点击链接统计（可选）
    document.querySelectorAll('.jj-link').forEach(link => {
        link.addEventListener('click', (e) => {
            console.log('JJ 20 link clicked:', link.textContent);
            // 这里可以添加 Google Analytics 或其他统计代码
        });
    });
});
