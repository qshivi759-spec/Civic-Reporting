document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.portal-card');

    // Add interactive glow effect on mouse move
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });

        // Click handlers for prototype navigation
        card.addEventListener('click', (e) => {
            e.preventDefault();
            const id = card.getAttribute('id');
            console.log(`Navigating to ${id}...`);

            // Adding a simple pulse animation before navigation
            card.style.transform = 'scale(0.95)';
            setTimeout(() => {
                card.style.transform = '';
                window.location.href = `${id.replace('-portal', '')}.html`;
            }, 150);
        });
    });
});
