document.addEventListener('DOMContentLoaded', () => {
    
    // Animations for sections and cards
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('section, .card').forEach(el => observer.observe(el));
});

// Payment selection function
function selectPayment(method) {
    alert(`You selected ${method}. Payment gateway flow will start.`);
}