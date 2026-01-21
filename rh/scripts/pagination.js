document.addEventListener('DOMContentLoaded', function() {
    const paginationLinks = document.querySelectorAll('.pagination a, .pagination span');

    paginationLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            paginationLinks.forEach(l => l.classList.remove('active'));

            this.classList.add('active');
        });
    });
});