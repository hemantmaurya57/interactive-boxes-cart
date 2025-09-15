    // Prices for each option
    const prices = {
        0: 10.00,
        1: 18.00,
        2: 24.00
    };

    // Initialize with the second option selected
    let selectedOption = 1;

    // Function to select an option
    function selectOption(index, event) {
        // Prevent event bubbling if clicking on inner elements
        if (event) {
            event.stopPropagation();
        }

        // Get all price options and radio inputs
        const options = document.querySelectorAll('.price-option');
        const radios = document.querySelectorAll('.radio-input');
        
        // Remove active class from all options
        options.forEach((option, i) => {
            if (i === index) {
                option.classList.add('active');
                radios[i].checked = true;
            } else {
                option.classList.remove('active');
                radios[i].checked = false;
            }
        });

        // Update selected option
        selectedOption = index;

        // Update total price
        updateTotal();
    }

    // Function to update total price
    function updateTotal() {
        const totalElement = document.getElementById('totalAmount');
        totalElement.textContent = `$${prices[selectedOption].toFixed(2)} USD`;
    }

    // Function to handle add to cart
    function addToCart() {
        let message = '';
        
        if (selectedOption === 0) {
            message = '1 Unit added to cart!';
        } else if (selectedOption === 1) {
            // Get selected options for 2 units
            const size1 = document.getElementById('size1').value;
            const color1 = document.getElementById('color1').value;
            const size2 = document.getElementById('size2').value;
            const color2 = document.getElementById('color2').value;
            
            message = `2 Units added to cart!\nUnit 1: Size ${size1.toUpperCase()}, Color ${color1}\nUnit 2: Size ${size2.toUpperCase()}, Color ${color2}`;
        } else if (selectedOption === 2) {
            message = '3 Units added to cart with selected options!';
        }
        
        // Show confirmation with custom alert
        showCustomAlert(message);
        
        // Add button animation
        animateButton();
    }

    // Function to animate the button
    function animateButton() {
        const button = document.querySelector('.add-to-cart');
        button.style.transform = 'scale(0.95)';
        setTimeout(() => {
            button.style.transform = 'scale(1)';
        }, 200);
    }

    // Custom alert function (optional - can use regular alert)
    function showCustomAlert(message) {
        // For now using standard alert, but you can create custom modal here
        alert(message);
        
        // Optional: Create a custom notification
        // const notification = document.createElement('div');
        // notification.className = 'notification';
        // notification.textContent = message;
        // document.body.appendChild(notification);
        // setTimeout(() => notification.remove(), 3000);
    }

    // Initialize event listeners when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        // Handle radio button clicks directly
        document.querySelectorAll('.radio-input').forEach((radio, index) => {
            radio.addEventListener('click', (e) => {
                e.stopPropagation();
                selectOption(index);
            });
        });

        // Prevent select dropdowns from triggering option selection
        document.querySelectorAll('select').forEach(select => {
            select.addEventListener('click', (e) => {
                e.stopPropagation();
            });
            
            // Optional: Add change event listener to update something when selection changes
            select.addEventListener('change', (e) => {
                console.log('Selection changed:', e.target.value);
                // You can add more functionality here if needed
            });
        });

        // Initialize with option 2 (index 1) selected
        selectOption(1);
        
        // Add smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    });

    // Optional: Add keyboard navigation
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowUp' && selectedOption > 0) {
            selectOption(selectedOption - 1);
        } else if (e.key === 'ArrowDown' && selectedOption < 2) {
            selectOption(selectedOption + 1);
        } else if (e.key === 'Enter') {
            addToCart();
        }
    });

    // Optional: Track user interactions for analytics
    function trackEvent(action, label) {
        console.log('Event tracked:', action, label);
        // You can integrate with analytics services here
    }

    // Example usage of tracking
    document.querySelector('.add-to-cart').addEventListener('click', () => {
        trackEvent('button_click', 'add_to_cart');
    });