GIFTORA WEBSITE
================

Open index.html in a browser, or use VS Code with Live Server.

PAGES
- index.html: Home
- login.html: Login
- signup.html: Create account
- products.html: Product listing, search and sorting
- cart.html: Shopping cart with + / - quantity controls
- wishlist.html: Saved products
- checkout.html: Delivery and payment preference form
- about.html: About Giftora
- contact.html: Contact form
- style.css: Shared design
- app.js: Shared website functionality

SHOPPING
- Visitors can browse products without an account, but must log in or create an account to add products to the cart, view the cart, or open checkout.
- If a visitor selects a product while signed out, the product is added after they log in or create an account.

REVIEWS
- The homepage includes starter customer testimonials and a form for visitors to submit a name, star rating, and review.
- Submitted reviews and the displayed average are saved in that visitor's browser only; this does not publish reviews to a shared website database.
- The Google button searches for Giftora reviews. Replace its URL in index.html with the verified Google Business Profile review link to send visitors directly to the correct listing.

IMPORTANT PRODUCTION NOTES
This package is a complete multi-page front-end starter. It removes demo wording from the customer-facing website, but it is not yet a production e-commerce system.
- Login/signup currently store account details in browser localStorage. This is not secure authentication and must be replaced with a server-side authentication system before real customers use it.
- Checkout currently records order details in this browser only. It does not submit orders to a store server.
- UPI/online/card options are payment preferences only. Integrate a payment gateway (for example, Razorpay or another provider) on a secure backend before collecting payments.
- Product names, prices, reviews, and stock are starter catalogue content. Replace them with your actual approved store catalogue and genuine customer reviews.
- Contact form needs a backend or form service to deliver messages.
