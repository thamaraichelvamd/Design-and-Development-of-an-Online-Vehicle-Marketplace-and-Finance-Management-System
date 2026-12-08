ARR FINANCE
Your One-Stop Car Marketplace

Live Website:https://radiant-panda-8c57f1.netlify.app/


PROJECT TITLE
Design and Development of an Online Vehicle Marketplace and Finance Management System

1. PROJECT OVERVIEW
ARR Finance is a frontend web application that brings vehicle browsing and basic
vehicle-finance tools together in one website. Visitors can explore sample cars
and bikes, search for vehicles, filter listings by vehicle type, calculate an
estimated monthly EMI, and view finance, sell/exchange and contact sections.

The current project is a frontend prototype built with HTML, CSS and JavaScript.
It does not currently connect to a server or database.

2. PROJECT OBJECTIVES

- Build a simple and user-friendly vehicle marketplace website.
- Display sample car and bike listings.
- Allow visitors to search vehicle names and details.
- Filter the listings by Cars, Bikes or All vehicles.
- Estimate monthly loan EMI, total repayment and interest.
- Provide finance-related information and enquiry sections.
- Provide sell/exchange and contact forms for demonstration.
- Make the website usable on desktop and mobile screens.

3. TECHNOLOGIES USED

HTML5       - Defines the website content and structure.
CSS3        - Controls colours, layout, spacing, typography and responsive design.
JavaScript  - Adds vehicle search/filter, EMI calculation, menu behaviour and
              demonstration form responses.
Google Fonts - Supplies the selected website fonts.
VS Code     - Can be used to edit the project files.
Web browser - Used to open and test the website.

4. PROJECT FILES

index.html  - Main webpage. Contains the navigation, home section, services,
              vehicle listings, search/filter controls, EMI calculator,
              finance information, gallery, blog, sell/exchange form,
              contact form and footer.
style.css   - Website appearance. Contains styling for sections, cards,
              navigation, forms, calculator and responsive screen layouts.
script.js   - Website behaviour. Handles the mobile menu, EMI calculation,
              form demonstration messages, current year and vehicle search/filter.
README.txt  - Project explanation and instructions.

Keep index.html, style.css and script.js in the same folder. The HTML file
loads the CSS and JavaScript files by their filenames.

5. MAIN MODULES

A. Home page
   Introduces ARR Finance and provides navigation links to the main sections.

B. Services
   Shows the available service areas: finding a vehicle, vehicle finance,
   EMI calculation and selling/exchanging a vehicle.

C. Vehicle listings
   Displays example cars and bikes with a name, short description, sample
   price and enquiry link. These are demonstration listings, not verified stock.

D. Vehicle search and filter
   The search box checks the text shown in each vehicle card. The dropdown
   filters listings by car, bike or all. The page displays the number of
   matching listings or a message if no listing matches.

E. EMI calculator
   Accepts the loan amount, annual interest rate and loan duration in years.
   JavaScript converts the annual rate to a monthly rate and calculates the
   estimated monthly instalment. It also displays estimated total payment
   and total interest. A zero-interest calculation is handled separately.

F. Finance section
   Presents the finance-related area of the website and directs visitors
   towards making an enquiry.

G. Gallery and blog
   Provides visual vehicle content and a section reserved for vehicle/finance
   articles or updates.

H. Sell or exchange form
   Collects a name, mobile number, vehicle type and vehicle make/model.
   In this prototype, submitting the form displays a demonstration message.

I. Contact form
   Collects a name, email address, optional mobile number and message.
   In this prototype, submitting the form displays a demonstration message.

6. HOW TO RUN THE PROJECT

METHOD 1: Open directly
1. Extract the project ZIP file, if you downloaded it as a ZIP.
2. Open the extracted project folder.
3. Find the file named index.html.
4. Double-click index.html.
5. The website should open in your default web browser.

METHOD 2: Use Visual Studio Code
1. Open Visual Studio Code.
2. Select File > Open Folder.
3. Choose the ARR_Finance_Simple_Updated folder.
4. Open index.html.
5. If you have the Live Server extension, right-click index.html.
6. Select "Open with Live Server".
7. The website will open in your browser. Changes can be viewed after saving.

7. HOW TO TEST THE FEATURES

Vehicle search:
1. Scroll to Featured vehicles.
2. Type a word such as "SUV", "sedan" or "bike".
3. Check which vehicle cards remain visible.

Vehicle type filter:
1. Open the Vehicle type dropdown.
2. Select Cars, Bikes or All vehicles.
3. Check the displayed listings and result message.

EMI calculator:
1. Scroll to Quick EMI calculator.
2. Enter a loan amount.
3. Enter an annual interest rate.
4. Enter the loan tenure in years.
5. Select Calculate EMI, or change a value to update the estimate.
6. Read the monthly EMI, total payment and interest shown.

Forms:
1. Open the Sell or Exchange or Contact section.
2. Enter the required information.
3. Submit the form.
4. A demonstration response appears on the page.

8. IMPORTANT NOTES AND LIMITATIONS

- Vehicle names, descriptions, images and prices are sample/demo content.
- Sample prices are illustrative and must not be treated as current offers.
- The contact and sell/exchange forms do not send or store information.
- There is no PHP, Node.js or other backend in this version.
- There is no MySQL or other database connection.
- There is no user account, login or administrator panel.
- The EMI calculator provides an estimate only. Actual lender calculations,
  fees, eligibility and loan terms may differ.
- Some images and fonts are loaded from external services. An internet
  connection is needed for those external resources to appear.

9. FUTURE SCOPE

The project can be extended with:
- A backend using PHP and MySQL.
- User registration and secure login.
- An admin dashboard for managing vehicle listings.
- Database storage for vehicles and customer enquiries.
- Real vehicle availability, specifications and verified prices.
- Vehicle comparison and favourite/wishlist features.
- Price-range and additional vehicle filters.
- Customer enquiry tracking and notifications.

10. CONCLUSION

ARR Finance demonstrates how HTML, CSS and JavaScript can be used to build
an interactive vehicle marketplace frontend. It combines sample vehicle
browsing, search and filtering, an EMI estimate tool and enquiry sections
within one responsive website. Backend and database integration would be
required to turn this prototype into a complete online marketplace.

