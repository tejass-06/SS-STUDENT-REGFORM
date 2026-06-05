// Get the form and modal elements
const form = document.querySelector('form');
const modal = document.getElementById('successModal');
const closeBtn = document.querySelector('.close');

// Handle form submission
form.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    
    // Get all required input fields
    const requiredInputs = form.querySelectorAll('[required]');
    let allFilled = true;
    
    // Check if all required fields are filled
    requiredInputs.forEach(input => {
        // Skip radio buttons and checkboxes with required attribute (they have different validation)
        if (input.type === 'radio' || input.type === 'checkbox') {
            const name = input.name;
            const isChecked = form.querySelector(`input[name="${name}"]:checked`);
            if (!isChecked) {
                allFilled = false;
            }
        } else if (input.value.trim() === '') {
            allFilled = false;
        }
    });
    
    // Show success message if all fields are filled
    if (allFilled) {
        modal.style.display = 'block';
    } else {
        alert('Please fill all required fields!');
    }
});

// Close modal when X button is clicked
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
    form.reset(); // Optional: Reset form after successful submission
});

// Close modal when clicking outside of it
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
        form.reset(); // Optional: Reset form after successful submission
    }
});
