document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const decreaseBtn = document.getElementById('decrease-servings');
    const increaseBtn = document.getElementById('increase-servings');
    const servingsInput = document.getElementById('servings-input');
    const servingDisplay = document.getElementById('serving-display');
    const amounts = document.querySelectorAll('.amount');

    // State
    let currentServings = 2;

    // Functions
    function updateServings(newServings) {
        if (newServings < 1 || newServings > 20) return;

        const ratio = newServings / 2; // Base recipe is for 2 servings

        amounts.forEach(amountSpan => {
            const baseAmount = parseFloat(amountSpan.getAttribute('data-base'));
            if (!isNaN(baseAmount)) {
                let newAmount = baseAmount * ratio;
                // Format nicely: rounded to 2 decimals if needed, or keeping it simple
                // Convert 0.5 to '1/2' can be complex, so we stick to decimals or simple math
                // Let's use clean rounding
                newAmount = Math.round(newAmount * 100) / 100;
                amountSpan.textContent = newAmount;
            }
        });

        currentServings = newServings;
        servingsInput.value = currentServings;
        servingDisplay.textContent = currentServings;
    }

    // Event Listeners
    decreaseBtn.addEventListener('click', () => {
        updateServings(currentServings - 1);
    });

    increaseBtn.addEventListener('click', () => {
        updateServings(currentServings + 1);
    });

    // Optional: Add interactivity to checkboxes for a satisfying "done" state
    const checkboxes = document.querySelectorAll('.checkbox-container input[type="checkbox"]');
    checkboxes.forEach(box => {
        box.addEventListener('change', function () {
            const listItem = this.closest('li');
            if (this.checked) {
                listItem.style.opacity = '0.7';
            } else {
                listItem.style.opacity = '1';
            }
        });
    });
});
