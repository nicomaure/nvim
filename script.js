document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('search-input');
    const commandsContainer = document.getElementById('commands-container');
    const categoryLinks = document.querySelectorAll('.category-link');

    const allSections = commandsContainer.querySelectorAll('section');

    // Function to apply search filter
    const applySearchFilter = (searchTerm) => {
        allSections.forEach(section => {
            let hasVisibleCards = false;
            const cardsInSection = Array.from(section.querySelectorAll('.command-card'));

            cardsInSection.forEach(card => {
                const cardText = card.textContent.toLowerCase();
                if (cardText.includes(searchTerm)) {
                    card.style.display = 'block';
                    hasVisibleCards = true;
                } else {
                    card.style.display = 'none';
                }
            });

            if (hasVisibleCards) {
                section.style.display = 'block';
            } else {
                section.style.display = 'none';
            }
        });
    };

    // Function to apply category filter
    const applyCategoryFilter = (targetId) => {
        allSections.forEach(section => {
            if (section.id === targetId || targetId === 'all') { // 'all' category to show everything
                section.style.display = 'block';
                // Ensure all cards in the visible section are also visible
                Array.from(section.querySelectorAll('.command-card')).forEach(card => {
                    card.style.display = 'block';
                });
            } else {
                section.style.display = 'none';
            }
        });
    };

    // Event listener for search input
    searchInput.addEventListener('input', (event) => {
        const searchTerm = event.target.value.toLowerCase();
        applySearchFilter(searchTerm);
    });

    // Event listener for category links
    categoryLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            const targetId = event.target.getAttribute('href').substring(1); // Get section ID

            // Clear search input
            searchInput.value = '';

            // Apply category filter
            applyCategoryFilter(targetId);
        });
    });

});
