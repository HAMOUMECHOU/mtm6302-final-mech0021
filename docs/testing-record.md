
# Deadstock Log — Testing Record

Developer: Hamou Mechou
Course: MTM6302
Date: December 17, 2026

## Testing Environment

- Browser: Microsoft Edge
- Local development: VS Code Live Server
- Desktop and responsive mobile view (400px)
- Technologies: HTML, CSS and vanilla JavaScript

## Functional Testing

| ID | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| T01 | Empty inventory | Open application | Empty state and zero totals | Empty state displayed correctly | Pass |
| T02 | Empty inventory | Add Bomber Jacket for $14 with resale price $55 | Item added successfully | Item displayed with projected margin of $41 | Pass |
| T03 | Jacket in closet | Select Sold filter | No matching items | Filter empty state displayed | Pass |
| T04 | Jacket in closet | Change status to Sold | Earned $55 and profit $41 | Financial totals updated correctly | Pass |
| T05 | Saved sold jacket | Refresh page | Item and status restored | Inventory and totals preserved | Pass |
| T06 | One saved item | Confirm Remove | Item removed and totals reset | Empty inventory and success message displayed | Pass |
| T07 | Empty inventory | Add Nike Hoodie and Vintage Jeans | Spent $30, earned $60, profit $30 | All totals calculated correctly | Pass |
| T08 | Two saved items | Confirm Clear Archive and refresh | Empty inventory and zero totals | Inventory remained empty after refresh | Pass |
| T09 | Empty form | Submit without item name | Validation error | Error message and highlighted input displayed | Pass |
| T10 | Valid name and negative cost | Submit cost of -10 | Reject invalid cost | Error displayed and no item added | Pass |
| T11 | Valid name and zero cost | Submit Test Shirt with resale price $50 | Accept zero acquisition cost | Item added successfully | Pass |
| T12 | Existing inventory | Add shoes with zero cost and zero resale price | Accept zero-dollar amounts | Item added with $0 margin | Pass |
| T13 | Existing inventory | Submit missing monetary input | Reject incomplete form | Cost validation error displayed | Pass |
| T14 | Test Shirt in closet | Change to Sold, then Listed | Revenue increases to $50 and returns to $0 | Revenue updated correctly | Pass |
| T15 | Two saved items | Cancel Clear Archive | Preserve inventory | Existing items remained | Pass |

## Responsive and Accessibility Testing

| ID | Starting Conditions | Action | Expected Result | Actual Result | Outcome |
|---|---|---|---|---|---|
| T16 | Desktop viewport | Inspect interface | Readable desktop layout | Dashboard, form and inventory displayed correctly | Pass |
| T17 | 400px mobile viewport | Inspect interface | Responsive single-column layout | Content displayed correctly | Pass |
| T18 | Mobile inventory | Select Sold filter | Hide unsold items | Correct filtered empty state displayed | Pass |
| T19 | Mobile filter selected | Return to desktop | Preserve selected filter | Desktop filter remained synchronized | Pass |
| T20 | Desktop interface | Navigate using Tab and activate filter | Visible focus and keyboard interaction | Focus outline and filter selection worked | Pass |

## Console and Deployment Testing

The application was successfully deployed to GitHub Pages.

Both the live application URL and the GitHub repository
URL were opened successfully.

During local testing, a WebSocket connection error
appeared, likely related to VS Code Live Server.

Published functionality and console checks remain
to be confirmed.

## Additional Checks

The following cases have not yet been independently
confirmed:

- Cancellation of individual item removal.
- Monetary input with more than two decimal places.
- Recovery from corrupted Local Storage data.
- Verification of the latest published version.

## Testing Conclusion

The five core application features were successfully
tested locally. Financial calculations, data persistence,
validation, responsive layouts and keyboard interactions
worked during the completed tests.

Final deployment verification remains pending.
