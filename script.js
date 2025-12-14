// Get all form elements
const form = document.getElementById('registrationForm');
const submitBtn = document.getElementById('submitBtn');
const summarySection = document.getElementById('summarySection');
const summaryContent = document.getElementById('summaryContent');
const getStartedBtn = document.getElementById('getStartedBtn');
const resetBtn = document.getElementById('resetBtn');

// Get all input fields
const fields = {
    firstName: document.getElementById('firstName'),
    lastName: document.getElementById('lastName'),
    surname: document.getElementById('surname'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirmPassword: document.getElementById('confirmPassword'),
    country: document.getElementById('country'),
    terms: document.getElementById('terms')
};

// Validation state object
const validationState = {
    firstName: false,
    lastName: false,
    surname: false,
    email: false,
    password: false,
    confirmPassword: false,
    gender: false,
    country: false,
    terms: false
};

// Function to show error message using DOM methods
function showError(field, message) {
    const parent = field.parentElement.parentElement;
    let errorDiv = parent.querySelector('.error-message');
    
    // Create error div if it doesn't exist
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.classList.add('error-message');
        parent.appendChild(errorDiv);
    }
    
    // Set error message text
    errorDiv.textContent = message;
    field.classList.add('error');
    field.classList.remove('valid');
}

// Function to clear error message using DOM methods
function clearError(field) {
    const parent = field.parentElement.parentElement;
    const errorDiv = parent.querySelector('.error-message');
    
    // Remove error div if it exists
    if (errorDiv) {
        errorDiv.remove();
    }
    
    field.classList.remove('error');
    field.classList.add('valid');
}

// Validation function for First Name (at least 5 characters)
function validateFirstName() {
    const value = fields.firstName.value.trim();
    if (value.length < 5) {
        showError(fields.firstName, 'First name must be at least 5 characters');
        validationState.firstName = false;
    } else {
        clearError(fields.firstName);
        validationState.firstName = true;
    }
    updateSubmitButton();
}

// Validation function for Last Name
function validateLastName() {
    const value = fields.lastName.value.trim();
    if (value.length === 0) {
        showError(fields.lastName, 'Last name is required');
        validationState.lastName = false;
    } else {
        clearError(fields.lastName);
        validationState.lastName = true;
    }
    updateSubmitButton();
}

// Validation function for Surname
function validateSurname() {
    const value = fields.surname.value.trim();
    if (value.length === 0) {
        showError(fields.surname, 'Surname/Family name is required');
        validationState.surname = false;
    } else {
        clearError(fields.surname);
        validationState.surname = true;
    }
    updateSubmitButton();
}

// Validation function for Email (must contain "@")
function validateEmail() {
    const value = fields.email.value.trim();
    if (!value.includes('@')) {
        showError(fields.email, 'Email must contain "@"');
        validationState.email = false;
    } else {
        clearError(fields.email);
        validationState.email = true;
    }
    updateSubmitButton();
}

// Validation function for Password (8 characters + 1 uppercase)
function validatePassword() {
    const value = fields.password.value;
    const hasUppercase = /[A-Z]/.test(value);
    
    if (value.length < 8) {
        showError(fields.password, 'Password must be at least 8 characters');
        validationState.password = false;
    } else if (!hasUppercase) {
        showError(fields.password, 'Password must contain at least one uppercase letter');
        validationState.password = false;
    } else {
        clearError(fields.password);
        validationState.password = true;
    }
    
    // Re-validate confirm password if it has value
    if (fields.confirmPassword.value) {
        validateConfirmPassword();
    }
    updateSubmitButton();
}

// Validation function for Confirm Password (must match password)
function validateConfirmPassword() {
    const password = fields.password.value;
    const confirmPassword = fields.confirmPassword.value;
    
    if (confirmPassword !== password) {
        showError(fields.confirmPassword, 'Passwords do not match');
        validationState.confirmPassword = false;
    } else if (confirmPassword.length === 0) {
        showError(fields.confirmPassword, 'Please confirm your password');
        validationState.confirmPassword = false;
    } else {
        clearError(fields.confirmPassword);
        validationState.confirmPassword = true;
    }
    updateSubmitButton();
}

// Validation function for Gender (one must be selected)
function validateGender() {
    const radios = document.querySelectorAll('input[name="gender"]');
    const parent = radios[0].parentElement.parentElement.parentElement;
    let errorDiv = parent.querySelector('.error-message');
    
    const isChecked = Array.from(radios).some(radio => radio.checked);
    
    if (!isChecked) {
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.classList.add('error-message');
            parent.appendChild(errorDiv);
        }
        errorDiv.textContent = 'Please select a gender';
        validationState.gender = false;
    } else {
        if (errorDiv) {
            errorDiv.remove();
        }
        validationState.gender = true;
    }
    updateSubmitButton();
}

// Validation function for Country (must not be default option)
function validateCountry() {
    const value = fields.country.value;
    if (value === '') {
        showError(fields.country, 'Please select a country');
        validationState.country = false;
    } else {
        clearError(fields.country);
        validationState.country = true;
    }
    updateSubmitButton();
}

// Validation function for Terms (must be checked)
function validateTerms() {
    const parent = fields.terms.parentElement;
    let errorDiv = parent.querySelector('.error-message');
    
    if (!fields.terms.checked) {
        if (!errorDiv) {
            errorDiv = document.createElement('div');
            errorDiv.classList.add('error-message');
            parent.appendChild(errorDiv);
        }
        errorDiv.textContent = 'You must accept the terms and conditions';
        validationState.terms = false;
    } else {
        if (errorDiv) {
            errorDiv.remove();
        }
        validationState.terms = true;
    }
    updateSubmitButton();
}

// Function to update submit button state
function updateSubmitButton() {
    const allValid = Object.values(validationState).every(val => val === true);
    submitBtn.disabled = !allValid;
}

// Add live validation event listeners
fields.firstName.addEventListener('input', validateFirstName);
fields.lastName.addEventListener('input', validateLastName);
fields.surname.addEventListener('input', validateSurname);
fields.email.addEventListener('input', validateEmail);
fields.password.addEventListener('input', validatePassword);
fields.confirmPassword.addEventListener('input', validateConfirmPassword);
fields.country.addEventListener('change', validateCountry);
fields.terms.addEventListener('change', validateTerms);

// Add gender radio button listeners
document.querySelectorAll('input[name="gender"]').forEach(radio => {
    radio.addEventListener('change', validateGender);
});

// Handle form submission
form.addEventListener('submit', function(e) {
    // Prevent default form submission
    e.preventDefault();
    
    // Get selected gender
    const selectedGender = document.querySelector('input[name="gender"]:checked').value;
    
    // Clear previous summary content
    summaryContent.innerHTML = '';
    
    // Create summary items using DOM methods
    
    // Name item - ONLY First Name and Last Name combined
    const nameItem = document.createElement('div');
    nameItem.classList.add('summary-item');
    const nameStrong = document.createElement('strong');
    nameStrong.textContent = 'Full Name';
    const nameSpan = document.createElement('span');
    nameSpan.textContent = `${fields.firstName.value} ${fields.lastName.value}`;
    nameItem.appendChild(nameStrong);
    nameItem.appendChild(nameSpan);
    summaryContent.appendChild(nameItem);
    
    // Email item
    const emailItem = document.createElement('div');
    emailItem.classList.add('summary-item');
    const emailStrong = document.createElement('strong');
    emailStrong.textContent = 'Email';
    const emailSpan = document.createElement('span');
    emailSpan.textContent = fields.email.value;
    emailItem.appendChild(emailStrong);
    emailItem.appendChild(emailSpan);
    summaryContent.appendChild(emailItem);
    
    // Country item
    const countryItem = document.createElement('div');
    countryItem.classList.add('summary-item');
    const countryStrong = document.createElement('strong');
    countryStrong.textContent = 'Country';
    const countrySpan = document.createElement('span');
    countrySpan.textContent = fields.country.value;
    countryItem.appendChild(countryStrong);
    countryItem.appendChild(countrySpan);
    summaryContent.appendChild(countryItem);
    
    // Gender item
    const genderItem = document.createElement('div');
    genderItem.classList.add('summary-item');
    const genderStrong = document.createElement('strong');
    genderStrong.textContent = 'Gender';
    const genderSpan = document.createElement('span');
    genderSpan.textContent = selectedGender;
    genderItem.appendChild(genderStrong);
    genderItem.appendChild(genderSpan);
    summaryContent.appendChild(genderItem);
    
    // Show summary section and hide form
    summarySection.classList.add('show');
    form.style.display = 'none';
});

// Get Started Button - Scroll to form
getStartedBtn.addEventListener('click', function() {
    form.scrollIntoView({ behavior: 'smooth' });
});

// Reset Button - Show form again and reset everything
resetBtn.addEventListener('click', function() {
    // Hide summary section
    summarySection.classList.remove('show');
    
    // Show form again
    form.style.display = 'block';
    
    // Reset form
    form.reset();
    
    // Reset validation state
    Object.keys(validationState).forEach(key => {
        validationState[key] = false;
    });
    
    // Remove all error/valid classes and messages
    Object.values(fields).forEach(field => {
        field.classList.remove('error', 'valid');
        const parent = field.parentElement.parentElement;
        const errorDiv = parent.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.remove();
        }
    });
    
    // Clear gender error if exists
    const genderParent = document.querySelector('.gender-group').parentElement;
    const genderError = genderParent.querySelector('.error-message');
    if (genderError) {
        genderError.remove();
    }
    
    // Disable submit button
    submitBtn.disabled = true;
    
    // Scroll to top of form
    form.scrollIntoView({ behavior: 'smooth' });
});