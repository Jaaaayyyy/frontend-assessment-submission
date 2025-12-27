## Setup

Assignment 1

1. Right click on index.html inside the folder named "assignment-1-html-css", right click it and click on "Open in browser".

Assignment 2

1. Git clone the repo or corresponding branch.
2. In root folder, run "cd assignment-2-react-cart/shopping-cart-assessment"
3. Type "npm install" to install
4. Type "npm run dev" to run the app.
5. For testing, run "npm test".

## Technical Assignment

Make sure to document your **technical decisions and assumptions** you have made during this technical assignment. **e.g. why did you choose to use a particular heavy js package, reasoning behind the choice of state management technique etc.**

- Do not forget to add instructions on how to build and run the code.
- Put your code on a public repository on e.g. github, gitlab for us to clone.
- You are allowed to use as many assumptions as you like, but don't forget to explain it.

### Assignment 1

Implement given design (`design.png`) in HTML and CSS.

Try to come up with your own solution and do not use any CSS framework. The content can be hardcoded and you can use any font and images.

### Assignment 2

(`Create a shopping cart`)

Shopping Cart Requirements

- A ​main page​ that show multiple products
- When product page is clicked, it will go to a separate product ​detail page​
- Product ​detail page​ will have add to cart
- When "​Add to cart button​" is clicked, it will update the cart icon to have number of the product in the cart
- A ​cart page​ will list the products which are added to the cart
- Cart page will calculate the total amount needed to be paid
- Cart will allow the change of quantity and removal of products
- Please use ReactJs for this assignment
- Please use https://fakestoreapi.com for retrieval of products

Bonus

- Write meaningful test cases only on cart page using jest and react-testing-library. (DONE)
- Persist data of shopping cart even when browser is closed and reopen. (DONE)
- Beautify the UI using tailwindcss framework (NOT DONE)
- Surprise Us :) (Mobile responsive design for both assignment 1 and 2, sorting and filtering of products for assignment 2)

Assignment 1:

- Pure HTML CSS with own fonts and colours.
- Made it responsive, added a mobile design.
- Added hover cursor as if its a real app.

Assignment 2:
Used React with Vite as the build tool.
Most of the components and pages are coded in pure HTML CSS.

Assumptions:

- Does not require SEO and Server Side Rendering since its a small assignment
- The current cart implementation persists data using localStorage, which limits cart persistence to the same device and browser. Cross-device or cross-session synchronization would require associating the cart with a user account and persisting it via backend APIs. Since it was not stated to implement user authentication, my focus was placed on implementing core cart functionalities, having good/reasonable state management as well as making the UI mobile responsive.

  State Management & Decisions:

useState to store product list as well as to handle loading or to set error message so UI can respond appropriately.

Used useContext combined with useReducer for managing of my global Cart state.
useReducer as the cart operations (Adding to cart, incrementing quantity, decrementing quantity, removing from cart) are basically state transitions that are all working on the state essentially. Reducer helps to centralise logic based on action type.

useEffect is used for the initial loading of product data on the Home page and Product Detail page, as well as synchronizing cart state with localStorage. It is responsible for retrieving any previously persisted cart data on initial load and updating localStorage whenever the cart state changes, ensuring the stored data always mirrors the current cart state.

useMemo in homepage - Although the API currently returns only a small dataset (21 products), useMemo is used to memoize derived values such as filtered and sorted product lists, ensuring these computations run only when their dependencies change and will be easier to scale/prepare for larger datasets. (Can be swaped with useState since this is a small project - Just wanted to use this for good practice)

useMemo in my useReducer - As the API does not contain the stock of the items, in an event if the user spams too much adding/incrementing of items, it might get computationally expensive. In addition, memoizing the values here helps the reducer be scalable (Adding tax computation, currency conversion etc.) as it prevents recomputation on unrelated renders (In an event whereby Parent component re-renders, as long as the dependencies are not affected, this wouldn't be recomputed). Keeps the computation logic out of the UI components as well.

Libraries used:
React-router-dom - (Standard way of handling navigation in react-apps)
Material-UI - (Solely for the rating display. MUI star-rating compoenent allows for more accurate display when the rating contains decimals)

What i store as payload for my cart items : id, title, img, price, qty

Testing - Done using react-testing-library and vitest as Jest isn't compatible with vite. I believe i've covered the basics cases of incrementing, decrement, removal of an item completely from cart as well as case whereby cart is empty.

- Added a sorting and filter by category feature as well.

Enhancements/Things that can be added as well:

- Refactor some re-used code/css
- Add clearcart feature
- Add to cart feature from homepage in the product cart
- Currency conversion and checker
- Checkout
- Potential discounts
- Summary of the calculation
- User auth
- Persist cart data via user login
- Pagination
