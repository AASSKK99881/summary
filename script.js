
document.addEventListener('DOMContentLoaded', () => {
    // 卡片加载动画
    const cards = document.querySelectorAll('.app-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        

        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    document.querySelectorAll('.card-link').forEach(link => {
        link.addEventListener('click', function(e) {

            const card = this.querySelector('.app-card');
            card.style.transform = 'translateY(-4px)';
            card.style.boxShadow = '0 8px 16px rgba(0, 0, 0, 0.1)';

            setTimeout(() => {
                window.location.href = this.href;
            }, 150);
            
            e.preventDefault();
        });
    });
});