
# Deadstock Log — Technical Summary

Developer: Hamou Mechou
Course: MTM6302

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Local Storage
- GitHub Pages

## Required JavaScript Concepts

### 1. Variables

The application uses const and let to manage DOM references,
allowed statuses, tags, inventory data and the active filter.

Examples: pieces, activeFilter and STORAGE_KEY.

### 2. Objects

Each clothing item is represented by an object containing
an ID, name, tag, status, acquisition cost and resale price.

The pieces array stores these objects.

### 3. Functions

The application uses named functions to organize and reuse
its behaviour.

Examples:
- handleAddPiece()
- calculateTotals()
- validatePiece()
- createItemCard()
- render()
- commitChange()

### 4. Logic

Conditional statements and comparisons validate form inputs,
filter inventory, calculate revenue and manage empty states.

Examples: validatePiece(), getVisiblePieces() and
calculateTotals().

### 5. DOM Updates

The render() and renderDashboard() functions dynamically
update inventory cards, financial totals, filter controls
and empty states.

User-entered text is displayed using textContent.

### 6. DOM Events

The attachEventListeners() function uses addEventListener()
to respond to form submissions, clicks and selection changes.

Event delegation handles dynamically generated inventory
controls.

### 7. Local Storage

The application uses the project-specific storage key
"mtm6302-deadstock-log".

The loadPieces() and persistPieces() functions use
JSON.parse() and JSON.stringify() to restore and save data.

Clear Archive removes only the application's own storage key.

## Financial Calculations

Monetary values are stored as integer cents.

Total Spent represents the acquisition cost of all items.
Total Earned includes only items marked as Sold.
Net Profit is calculated as Total Earned minus Total Spent.

Unsold items display a projected margin.

## Implementation Decisions

The application starts with an empty inventory.
Duplicate item names are allowed because each item has
a unique ID.

Adding an item resets the active filter to All.

Changes are saved before updating the interface to preserve
the previous application state if storage fails.

## Data Sources

All inventory data is entered by the user.
No external API, database or server is required.

## Known Limitations

Data is stored locally in the current browser.
Inventory is not synchronized between devices.
Clearing browser storage may remove saved inventory.
