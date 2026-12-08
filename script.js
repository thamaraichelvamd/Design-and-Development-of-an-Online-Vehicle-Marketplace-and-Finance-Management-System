// 1. Open and close the mobile navigation menu
const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("mainNav");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");
});

// Close the menu after clicking a navigation link
const menuLinks = navigation.querySelectorAll("a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("open");
    });
});


// 2. Calculate the monthly EMI
function calculateEMI() {
    // Get values entered by the customer
    const loanAmount = Number(document.getElementById("loanAmount").value);
    const interestRate = Number(document.getElementById("interestRate").value);
    const years = Number(document.getElementById("loanTenure").value);

    // Convert years into months
    const months = years * 12;

    // Check whether the entered values are valid
    if (loanAmount <= 0 || years <= 0 || interestRate < 0) {
        document.getElementById("emiValue").textContent = "Enter valid values";
        document.getElementById("emiBreakdown").textContent = "Please check the loan amount, interest rate and tenure.";
        return;
    }

    // Convert annual interest rate into monthly interest rate
    const monthlyRate = interestRate / 12 / 100;

    let emi;

    // If interest is zero, divide the loan equally by the months
    if (monthlyRate === 0) {
        emi = loanAmount / months;
    } else {
        // EMI formula
        const ratePower = Math.pow(1 + monthlyRate, months);
        emi = loanAmount * monthlyRate * ratePower / (ratePower - 1);
    }

    // Find total payment and total interest
    const totalPayment = emi * months;
    const totalInterest = totalPayment - loanAmount;

    // Show money in Indian Rupees
    const rupees = new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0
    });

    document.getElementById("emiValue").textContent = rupees.format(emi);
    document.getElementById("emiBreakdown").textContent =
        "Total payment: " + rupees.format(totalPayment) +
        " | Interest: " + rupees.format(totalInterest);
}

// Calculate EMI when the button is clicked
const calculateButton = document.getElementById("calculateEmi");
calculateButton.addEventListener("click", calculateEMI);

// Also recalculate when the customer changes an input
 document.getElementById("loanAmount").addEventListener("input", calculateEMI);
 document.getElementById("interestRate").addEventListener("input", calculateEMI);
 document.getElementById("loanTenure").addEventListener("input", calculateEMI);

// Show the current year in the footer
 document.getElementById("year").textContent = new Date().getFullYear();


// 3. Show a demo message when a form is submitted
function showFormMessage(formId, messageId, message) {
    const form = document.getElementById(formId);

    form.addEventListener("submit", function (event) {
        // Stop the page from refreshing
        event.preventDefault();

        // Display a message to the customer
        document.getElementById(messageId).textContent = message +
            " This is only a demo. The details are not saved.";

        // Clear the form fields
        form.reset();
    });
}

// Contact form message
showFormMessage(
    "contactForm",
    "contactMessage",
    "Thank you! Your contact enquiry is ready."
);

// Sell or exchange form message
showFormMessage(
    "sellForm",
    "sellMessage",
    "Thank you! Your vehicle enquiry is ready."
);

// Calculate the EMI once when the website opens
calculateEMI();


// 4. Search and filter vehicles
const vehicleSearch = document.getElementById("vehicleSearch");
const vehicleTypeFilter = document.getElementById("vehicleTypeFilter");
const vehicleCards = document.querySelectorAll(".vehicle-card");
const vehicleMessage = document.getElementById("vehicleMessage");

function filterVehicles() {
    // Read the search text and selected vehicle type
    const searchText = vehicleSearch.value.toLowerCase();
    const selectedType = vehicleTypeFilter.value;

    let visibleCount = 0;

    // Check each vehicle
    vehicleCards.forEach(function (card) {
        const vehicleDetails = card.textContent.toLowerCase();
        const vehicleType = card.getAttribute("data-type");

        const matchesSearch = vehicleDetails.includes(searchText);
        const matchesType = selectedType === "all" || vehicleType === selectedType;

        if (matchesSearch && matchesType) {
            card.style.display = "block";
            visibleCount = visibleCount + 1;
        } else {
            card.style.display = "none";
        }
    });

    // Display the number of matching vehicles
    if (visibleCount === 0) {
        vehicleMessage.textContent = "No vehicles found. Try another search.";
    } else {
        vehicleMessage.textContent = "Vehicles found: " + visibleCount;
    }
}

// Search when the customer types
vehicleSearch.addEventListener("input", filterVehicles);

// Filter when the customer selects Cars, Bikes or All
vehicleTypeFilter.addEventListener("change", filterVehicles);
