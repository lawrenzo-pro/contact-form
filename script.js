document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const toast = document.getElementById("success-toast");

    // Helper function to toggle error states
    const setError = (id, hasError) => {
        const input = document.getElementById(id);
        const errorText = document.getElementById(`${id}-error`) || document.getElementById(input.name === 'queryType' ? 'query-error' : `${input.name}-error`);
        
        if (hasError) {
            if (input.type !== 'radio' && input.type !== 'checkbox') input.classList.add("error-border");
            if (errorText) errorText.classList.remove("hidden");
            // Set aria-invalid for screen readers
            input.setAttribute("aria-invalid", "true");
        } else {
            if (input.type !== 'radio' && input.type !== 'checkbox') input.classList.remove("error-border");
            if (errorText) errorText.classList.add("hidden");
            input.removeAttribute("aria-invalid");
        }
    };

    form.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop hardware reload
        
        // Load DOM state into a FormData object
        const formData = new FormData(form);
        let isValid = true;

        // 1. Text Validations (Check for empty strings)
        const textFields = ['firstName', 'lastName', 'message'];
        textFields.forEach(field => {
            if (!formData.get(field) || formData.get(field).trim() === "") {
                setError(field, true);
                isValid = false;
            } else {
                setError(field, false);
            }
        });

        // 2. Email Validation (Regex match)
        const email = formData.get("email");
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !emailRegex.test(email)) {
            setError("email", true);
            isValid = false;
        } else {
            setError("email", false);
        }

        // 3. Radio Group Validation
        if (!formData.get("queryType")) {
            setError("general", true); // Pass an ID to trigger the shared error message
            isValid = false;
        } else {
            setError("general", false);
        }

        // 4. Checkbox Validation
        if (!formData.get("consent")) {
            setError("consent", true);
            isValid = false;
        } else {
            setError("consent", false);
        }

        // 5. Success Execution
        if (isValid) {
            // Un-hide toast
            toast.classList.remove("hidden");
            
            // Reset the form state
            form.reset();

            // Hide toast after 4 seconds
            setTimeout(() => {
                toast.classList.add("hidden");
            }, 4000);
        }
    });
});