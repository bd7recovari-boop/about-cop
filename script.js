document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('.sen .button');
    if (!btn) return;
    btn.addEventListener('click', function() {
        btn.classList.add('clicked');
        setTimeout(() => btn.classList.remove('clicked'), 180);
    });
});