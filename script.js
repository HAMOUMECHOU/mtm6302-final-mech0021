
// =============================================
// Deadstock Log
// MTM6302 - Milestone 3
// Developer: Hamou Mechou
// =============================================

// PROJECT STATUS
// HTML and CSS interface prepared.
// The following sections describe planned JavaScript behaviour.
// Application functionality will be implemented for the final milestone.


// =============================================
// 1. VARIABLES AND APPLICATION DATA
// =============================================

// Create an empty array called pieces to store clothing items.

// Create an activeFilter variable with the default value "All".

// Define the allowed tags:
// Y2K, Vintage, Upcycled, Designer.

// Define the allowed statuses:
// In Closet, Listed, Sold.

// Define the Local Storage key:
// "mtm6302-deadstock-log"

// Each clothing item will contain:
// id: unique identifier
// name: clothing item name
// tag: selected tag or era
// status: current inventory status
// costCents: acquisition cost in cents
// priceCents: resale price in cents

// Example item:
// {
//     id: "piece-001",
//     name: "Bomber Jacket",
//     tag: "Y2K",
//     status: "Sold",
//     costCents: 1400,
//     priceCents: 5500
// }

// Store monetary values as integer cents to avoid
// floating-point rounding errors.

// The example item is for the prototype only.
// New users will start with an empty inventory.


// =============================================
// 2. DOM ELEMENTS
// =============================================

// Select the following elements using their IDs:

// piece-form
// item-name
// item-tag
// item-status
// item-cost
// item-price
// total-spent
// total-earned
// net-profit
// inventory-list
// clear-archive
// form-feedback
// list-feedback
// empty-state
// filter-empty-state
// mobile-status-filter

// Select all desktop filter buttons using ".filter-button".

// Use event delegation on the inventory list to handle
// dynamically created status selectors and Remove buttons.

// Keep DOM references separate from saved application data.


// =============================================
// 3. APPLICATION STARTUP
// =============================================

// Function: initApp()

// 1. Select all required DOM elements.
// 2. Initialize the pieces array and active filter.
// 3. Call loadPieces() to retrieve saved inventory.
// 4. Restore valid saved items when available.
// 5. Set the active filter to "All".
// 6. Remove the static prototype example.
// 7. Render the current inventory and financial totals.
// 8. Attach all required event listeners.
// 9. Remove the prototype notice once functionality is complete.

// If no saved data exists, display an empty inventory
// and financial totals of $0.00.


// =============================================
// 4. LOAD SAVED DATA
// =============================================

// Function: loadPieces()

// 1. Read the project's Local Storage key.
// 2. If no saved data exists, return an empty array.
// 3. Parse the saved JSON inside a try/catch block.
// 4. Verify that the saved value is an array.
// 5. Validate each item's fields, unique ID, tag,
//    status and non-negative monetary values.
// 6. Return the valid collection.

// If saved data is invalid or unavailable:
// - Display a storage error message.
// - Do not silently overwrite the existing saved data.
// - Prevent mutations until storage can be used safely
//   or the user explicitly confirms clearing the archive.


// =============================================
// 5. F1 - ADD A PIECE
// =============================================

// Function: readForm()

// Read the name, tag, status, cost and resale price
// from the form controls.

// Function: validatePiece()

// 1. Trim whitespace from the item name.
// 2. Reject empty names or names containing only spaces.
// 3. Verify that the tag and status are allowed values.
// 4. Check that both monetary fields contain numbers.
// 5. Reject negative values and more than two decimal places.
// 6. Convert valid dollar amounts into integer cents.
// 7. Return validated fields or specific error messages.

// Function: handleAddPiece(event)

// 1. Prevent the form from reloading the page.
// 2. Read the form values using readForm().
// 3. Validate the values using validatePiece().
// 4. If validation fails:
//    - Display a specific error below the form.
//    - Mark the invalid field with aria-invalid.
//    - Focus the first invalid field.
//    - Keep the entered values and existing inventory.
//    - Stop the operation.
// 5. Generate a unique ID for the new piece.
// 6. Create an object containing the validated values.
// 7. Create a candidate array with the new item at the top.
// 8. Call commitChange() with the candidate array.
// 9. Reset the active filter to "All" on success.
// 10. Recalculate totals and display the new inventory.
// 11. Clear the name and monetary input fields.
// 12. Keep or reset the default tag and status selections.
// 13. Display "Piece added successfully."
// 14. Return focus to the item name field.

// Duplicate item names are allowed because each piece
// has its own unique identifier.

// Repeated submission with empty required fields
// must not create another item.


// =============================================
// 6. FINANCIAL CALCULATIONS
// =============================================

// Function: calculateTotals(pieces)

// Initialize totalSpent and totalEarned to zero.

// Loop through every piece in the complete inventory.

// Add each item's costCents to totalSpent.

// If the item's status is "Sold":
// Add its priceCents to totalEarned.

// Calculate netProfit:
// netProfit = totalEarned - totalSpent.

// Return the three calculated totals.

// Negative net profit is valid.

// Financial totals must always represent the complete
// inventory, regardless of the active filter.

// Function: getMargin(piece)

// Calculate the item's margin:
// priceCents - costCents.

// For unsold items, identify this as a projected margin.

// Function: formatCurrency(cents)

// Convert cents to dollars.
// Format the amount as CAD with two decimal places.


// =============================================
// 7. F2 - FILTER BY STATUS
// =============================================

// Function: getVisiblePieces(pieces, activeFilter)

// If activeFilter is "All", return every piece.

// Otherwise, return only pieces whose status
// matches the selected filter.

// Function: handleFilterChange(selectedFilter)

// 1. Validate the selected filter.
// 2. Update activeFilter.
// 3. Update the active desktop button and aria-pressed values.
// 4. Synchronize the mobile filter selection.
// 5. Render the matching inventory cards.
// 6. If no items match, display:
//    "No pieces under this status."

// Filtering must not modify the original inventory,
// financial totals or saved data.

// Selecting the same filter again leaves the
// inventory unchanged.


// =============================================
// 8. F3 - UPDATE ITEM STATUS
// =============================================

// Function: handleStatusChange(itemId, newStatus)

// 1. Read the ID of the selected clothing item.
// 2. Find the matching item in the pieces array.
// 3. Verify that the item exists.
// 4. Validate the selected status.
// 5. If the status is unchanged, stop the operation.
// 6. Create an updated copy of the collection.
// 7. Change only the selected item's status.
// 8. Call commitChange() with the updated collection.
// 9. Recalculate financial totals.
// 10. Apply the current filter again.
// 11. Display "Status updated" after success.

// Changing an item to "Sold" increases earned revenue.

// Changing a sold item back to "Listed" or "In Closet"
// removes its resale price from earned revenue.

// If the item no longer matches the active filter,
// remove its card from the visible list.

// If the item disappears, move keyboard focus
// to a logical remaining inventory control.

// If the ID or status is invalid, display an error
// and leave the inventory unchanged.


// =============================================
// 9. F4 - DELETE AN ITEM
// =============================================

// Function: handleRemovePiece(itemId)

// 1. Find the selected piece using its unique ID.
// 2. If the item does not exist, stop and show an error.
// 3. Ask the user to confirm the removal.
// 4. If the user cancels, leave everything unchanged.
// 5. Create a candidate array without the selected item.
// 6. Call commitChange() with the candidate array.
// 7. Recalculate the financial totals.
// 8. Render the updated inventory.
// 9. Display "Piece removed" after success.
// 10. Move focus to a remaining inventory control.

// If the last item is removed, display:
// "No pieces logged yet."

// Repeated deletion of the same ID must not
// remove another item.


// =============================================
// 10. F5 - CLEAR ARCHIVE
// =============================================

// Function: handleClearArchive()

// 1. Check whether the inventory contains any items
//    or whether invalid saved data needs to be cleared.
// 2. Ask the user to confirm clearing the entire archive.
// 3. If the user cancels, preserve all existing data.
// 4. Prepare an empty candidate array.
// 5. Call commitChange() with the clear-storage option.
// 6. Remove only the Deadstock Log Local Storage key.
// 7. Reset the active filter to "All".
// 8. Update the financial totals to $0.00.
// 9. Display the empty inventory message.
// 10. Disable the Clear Archive button when appropriate.
// 11. Display "Archive cleared."

// Clear all items, including items hidden by a filter.

// Do not recreate the storage key immediately after clearing.

// Refreshing the page after clearing must display
// an empty inventory.


// =============================================
// 11. RENDERING AND DOM UPDATES
// =============================================

// Function: render()

// 1. Calculate totals from the complete pieces array.
// 2. Update the three financial summary elements.
// 3. Get the visible pieces using the active filter.
// 4. Remove previously displayed inventory cards.
// 5. Create an article element for each visible item.
// 6. Display the name, tag, cost, price and margin.
// 7. Create a labelled status selector with valid options.
// 8. Create a Remove button with an accessible label.
// 9. Associate each card with its unique item ID.
// 10. Append the cards to the inventory list.
// 11. Update the active desktop and mobile filters.
// 12. Show or hide the appropriate empty state.
// 13. Update the Clear Archive button state.

// Use textContent for user-entered text rather than
// inserting raw user input as HTML.

// If the complete inventory is empty:
// Show "No pieces logged yet."

// If inventory exists but no pieces match the filter:
// Show "No pieces under this status."

// Otherwise, hide both empty-state messages.


// =============================================
// 12. LOCAL STORAGE AND SAVING
// =============================================

// Function: persistPieces(candidatePieces, clearStorage)

// Use a try/catch block for storage operations.

// If clearStorage is true:
// Remove only the project's Local Storage key.

// Otherwise:
// 1. Convert candidatePieces to JSON.
// 2. Save the JSON under the project's storage key.

// Return whether the storage operation succeeded.

// Save after successful additions, status changes
// and individual removals.

// Do not save when the user only changes the filter.


// Function: commitChange(candidatePieces, filter, clearStorage)

// 1. Preserve the previous inventory and active filter.
// 2. Apply the candidate inventory and requested filter.
// 3. Render the candidate state.
// 4. Attempt to persist the candidate data.
// 5. If saving succeeds, keep the new state.
// 6. If saving fails:
//    - Restore the previous inventory and filter.
//    - Render the previous state again.
//    - Display a storage error message.
// 7. Return whether the operation succeeded.

// This shared function keeps the interface and
// saved inventory consistent.


// =============================================
// 13. SUCCESS AND ERROR FEEDBACK
// =============================================

// Function: showFeedback(region, message, type)

// 1. Select the appropriate feedback region.
// 2. Remove the previous success or error class.
// 3. Insert the new message using textContent.
// 4. Apply the appropriate feedback class.
// 5. Allow the live region to announce the message.

// Example success messages:
// "Piece added successfully."
// "Status updated."
// "Piece removed."
// "Archive cleared."

// Example error messages:
// "Please enter an item name."
// "Enter a valid non-negative cost."
// "Enter a valid resale price."
// "Unable to save changes. Your previous data was preserved."

// Remove outdated validation feedback when appropriate.

// Feedback must use readable text, not colour alone.


// =============================================
// 14. EVENT LISTENERS
// =============================================

// Add a submit event listener to piece-form.
// Call handleAddPiece().

// Add click event listeners to desktop filter buttons.
// Read their data-filter values.
// Call handleFilterChange().

// Add a change event listener to mobile-status-filter.
// Call handleFilterChange().

// Add a delegated change event listener to inventory-list.
// Detect status-select controls.
// Read the corresponding item ID and selected status.
// Call handleStatusChange().

// Add a delegated click event listener to inventory-list.
// Detect remove-button controls.
// Read the corresponding item ID.
// Call handleRemovePiece().

// Add a click event listener to clear-archive.
// Call handleClearArchive().

// Call initApp() after the DOM is available.
// The script is linked at the bottom of index.html.


// =============================================
// 15. API AND LOADING STATES
// =============================================

// No external API is required.

// All clothing information is entered by the user
// and stored locally in the browser.

// Network loading indicators are not required.

// Local Storage errors will be handled through
// the feedback and recovery procedures described above.


// =============================================
// 16. FINAL IMPLEMENTATION AND TESTING
// =============================================

// Planned implementation order:

// 1. Data structure and validation.
// 2. Add Piece functionality.
// 3. Financial calculations and rendering.
// 4. Local Storage saving and restoration.
// 5. Update Status functionality.
// 6. Desktop and mobile filtering.
// 7. Individual item removal.
// 8. Clear Archive functionality.
// 9. Success and error feedback.
// 10. Accessibility and responsive testing.

// Planned tests:

// Add a valid clothing item.
// Reject an empty or whitespace-only name.
// Reject invalid and negative monetary values.
// Accept valid zero-dollar amounts.
// Verify item margin and financial totals.
// Change an item to Sold and back again.
// Verify that filters do not change financial totals.
// Remove only the selected item.
// Cancel and confirm Clear Archive.
// Refresh the page and verify saved inventory.
// Refresh after clearing the archive.
// Handle invalid saved data safely.
// Check keyboard navigation.
// Check narrow and wide screen layouts.
// Check the browser console for errors.

// End of Milestone 3 JavaScript implementation plan.
