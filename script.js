
// =============================================
// Deadstock Log
// MTM6302 - Final Project
// Developer: Hamou Mechou
// =============================================

"use strict";

// =============================================
// 1. Variables and application data
// =============================================

const STORAGE_KEY = "mtm6302-deadstock-log";

const allowedTags = [
    "Y2K",
    "Vintage",
    "Upcycled",
    "Designer"
];

const allowedStatuses = [
    "In Closet",
    "Listed",
    "Sold"
];

const allowedFilters = ["All", ...allowedStatuses];

let pieces = [];
let activeFilter = "All";
let storageBlocked = false;

// =============================================
// 2. DOM elements
// =============================================

const pieceForm = document.querySelector("#piece-form");
const itemName = document.querySelector("#item-name");
const itemTag = document.querySelector("#item-tag");
const itemStatus = document.querySelector("#item-status");
const itemCost = document.querySelector("#item-cost");
const itemPrice = document.querySelector("#item-price");

const totalSpent = document.querySelector("#total-spent");
const totalEarned = document.querySelector("#total-earned");
const netProfit = document.querySelector("#net-profit");

const inventoryList = document.querySelector("#inventory-list");
const clearArchive = document.querySelector("#clear-archive");

const formFeedback = document.querySelector("#form-feedback");
const listFeedback = document.querySelector("#list-feedback");

const emptyState = document.querySelector("#empty-state");
const filterEmptyState = document.querySelector("#filter-empty-state");

const mobileFilter = document.querySelector("#mobile-status-filter");
const filterButtons = document.querySelectorAll(".filter-button");

const formFields = [
    itemName,
    itemTag,
    itemStatus,
    itemCost,
    itemPrice
];

// =============================================
// 3. Feedback and validation helpers
// =============================================

function showFeedback(region, message, type = "") {
    region.classList.remove("success", "error");
    region.textContent = message;

    if (type) {
        region.classList.add(type);
    }
}

function clearValidation() {
    formFields.forEach(function (field) {
        field.removeAttribute("aria-invalid");
    });
}

function validationError(field, message) {
    field.setAttribute("aria-invalid", "true");
    showFeedback(formFeedback, message, "error");
    field.focus();

    return null;
}

// Convert valid dollar amounts into integer cents.
function parseMoney(value) {
    const cleanedValue = value.trim();

    if (!/^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/.test(cleanedValue)) {
        return null;
    }

    const amount = Number(cleanedValue);
    const cents = Math.round(amount * 100);

    if (!Number.isSafeInteger(cents) || cents < 0) {
        return null;
    }

    return cents;
}

function formatCurrency(cents) {
    return new Intl.NumberFormat("en-CA", {
        style: "currency",
        currency: "CAD",
        minimumFractionDigits: 2
    }).format(cents / 100);
}

// =============================================
// 4. Local Storage
// =============================================

function isValidSavedPiece(piece) {
    return (
        piece !== null &&
        typeof piece === "object" &&
        typeof piece.id === "string" &&
        piece.id.trim() !== "" &&
        typeof piece.name === "string" &&
        piece.name.trim() !== "" &&
        allowedTags.includes(piece.tag) &&
        allowedStatuses.includes(piece.status) &&
        Number.isSafeInteger(piece.costCents) &&
        Number.isSafeInteger(piece.priceCents) &&
        piece.costCents >= 0 &&
        piece.priceCents >= 0
    );
}

function loadPieces() {
    try {
        const savedData = localStorage.getItem(STORAGE_KEY);

        if (savedData === null) {
            return [];
        }

        const savedPieces = JSON.parse(savedData);

        if (!Array.isArray(savedPieces)) {
            throw new Error("Invalid saved collection.");
        }

        const uniqueIds = new Set();

        for (const piece of savedPieces) {
            if (!isValidSavedPiece(piece) || uniqueIds.has(piece.id)) {
                throw new Error("Invalid saved item.");
            }

            uniqueIds.add(piece.id);
        }

        const totals = calculateTotals(savedPieces);

        if (
            !Number.isSafeInteger(totals.spent) ||
            !Number.isSafeInteger(totals.earned) ||
            !Number.isSafeInteger(totals.resaleTotal)
        ) {
            throw new Error("Invalid saved financial totals.");
        }

        return savedPieces;

    } catch (error) {
        storageBlocked = true;

        showFeedback(
            listFeedback,
            "Saved data could not be loaded. Clear Archive to reset the application.",
            "error"
        );

        return [];
    }
}

function persistPieces(candidatePieces, clearStorage = false) {
    try {
        if (clearStorage) {
            localStorage.removeItem(STORAGE_KEY);
        } else {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(candidatePieces)
            );
        }

        return true;

    } catch (error) {
        return false;
    }
}

// Save first, then update the interface.
// This preserves previous data if saving fails.
function commitChange(
    candidatePieces,
    filter = activeFilter,
    clearStorage = false,
    feedbackRegion = listFeedback
) {
    if (storageBlocked && !clearStorage) {
        showFeedback(
            feedbackRegion,
            "Saved data is unavailable. Clear Archive before making changes.",
            "error"
        );

        return false;
    }

    const totals = calculateTotals(candidatePieces);

    if (
        !Number.isSafeInteger(totals.spent) ||
        !Number.isSafeInteger(totals.earned) ||
        !Number.isSafeInteger(totals.resaleTotal)
    ) {
        showFeedback(
            feedbackRegion,
            "The combined financial amounts are too large.",
            "error"
        );

        return false;
    }

    if (!persistPieces(candidatePieces, clearStorage)) {
        showFeedback(
            feedbackRegion,
            "Unable to save changes. Your previous data was preserved.",
            "error"
        );

        return false;
    }

    pieces = candidatePieces;
    activeFilter = filter;
    storageBlocked = false;

    render();

    return true;
}

// =============================================
// 5. F1 - Add a Piece
// =============================================

function readForm() {
    return {
        name: itemName.value.trim(),
        tag: itemTag.value,
        status: itemStatus.value,
        cost: itemCost.value,
        price: itemPrice.value
    };
}

function validatePiece(values) {
    clearValidation();

    if (values.name === "") {
        return validationError(
            itemName,
            "Please enter an item name."
        );
    }

    if (!allowedTags.includes(values.tag)) {
        return validationError(
            itemTag,
            "Please select a valid tag."
        );
    }

    if (!allowedStatuses.includes(values.status)) {
        return validationError(
            itemStatus,
            "Please select a valid status."
        );
    }

    const costCents = parseMoney(values.cost);

    if (costCents === null) {
        return validationError(
            itemCost,
            "Enter a valid non-negative cost with up to two decimal places."
        );
    }

    const priceCents = parseMoney(values.price);

    if (priceCents === null) {
        return validationError(
            itemPrice,
            "Enter a valid non-negative resale price with up to two decimal places."
        );
    }

    return {
        name: values.name,
        tag: values.tag,
        status: values.status,
        costCents: costCents,
        priceCents: priceCents
    };
}

function generateId() {
    let id;

    do {
        id = "piece-" + Date.now() + "-" +
            Math.random().toString(36).slice(2, 10);
    } while (pieces.some(function (piece) {
        return piece.id === id;
    }));

    return id;
}

function handleAddPiece(event) {
    event.preventDefault();

    const values = readForm();
    const validatedPiece = validatePiece(values);

    if (validatedPiece === null) {
        return;
    }

    const newPiece = {
        id: generateId(),
        ...validatedPiece
    };

    const candidatePieces = [newPiece, ...pieces];

    if (!commitChange(
        candidatePieces,
        "All",
        false,
        formFeedback
    )) {
        return;
    }

    pieceForm.reset();
    clearValidation();

    showFeedback(listFeedback, "");

    showFeedback(
        formFeedback,
        "Piece added successfully.",
        "success"
    );

    itemName.focus();
}

// =============================================
// 6. Financial calculations
// =============================================

function calculateTotals(collection) {
    let spent = 0;
    let earned = 0;
    let resaleTotal = 0;

    for (const piece of collection) {
        spent += piece.costCents;
        resaleTotal += piece.priceCents;

        if (piece.status === "Sold") {
            earned += piece.priceCents;
        }
    }

    return {
        spent: spent,
        earned: earned,
        profit: earned - spent,
        resaleTotal: resaleTotal
    };
}

function getMargin(piece) {
    return piece.priceCents - piece.costCents;
}

function renderDashboard() {
    const totals = calculateTotals(pieces);

    totalSpent.textContent = formatCurrency(totals.spent);
    totalEarned.textContent = formatCurrency(totals.earned);
    netProfit.textContent = formatCurrency(totals.profit);

    netProfit.closest(".stat-card").classList.toggle(
        "negative",
        totals.profit < 0
    );
}

// =============================================
// 7. F2 - Filter by Status
// =============================================

function getVisiblePieces(collection, filter) {
    if (filter === "All") {
        return collection;
    }

    return collection.filter(function (piece) {
        return piece.status === filter;
    });
}

function updateFilterControls() {
    filterButtons.forEach(function (button) {
        const isActive = button.dataset.filter === activeFilter;

        button.classList.toggle("active", isActive);

        button.setAttribute(
            "aria-pressed",
            String(isActive)
        );
    });

    mobileFilter.value = activeFilter;
}

function handleFilterChange(selectedFilter) {
    if (!allowedFilters.includes(selectedFilter)) {
        return;
    }

    activeFilter = selectedFilter;

    if (!storageBlocked) {
        showFeedback(listFeedback, "");
    }

    render();
}

function focusInventoryControl() {
    if (mobileFilter.getClientRects().length > 0) {
        mobileFilter.focus();
    } else {
        const activeButton = document.querySelector(
            ".filter-button.active"
        );

        if (activeButton) {
            activeButton.focus();
        }
    }
}

function focusPieceStatus(itemId) {
    const statusControl = document.getElementById(
        "status-" + itemId
    );

    if (statusControl) {
        statusControl.focus();
    } else {
        focusInventoryControl();
    }
}

// =============================================
// 8. F3 - Update Item Status
// =============================================

function handleStatusChange(itemId, newStatus) {
    const selectedPiece = pieces.find(function (piece) {
        return piece.id === itemId;
    });

    if (
        !selectedPiece ||
        !allowedStatuses.includes(newStatus)
    ) {
        render();

        showFeedback(
            listFeedback,
            "Unable to update this item.",
            "error"
        );

        focusInventoryControl();
        return;
    }

    if (selectedPiece.status === newStatus) {
        return;
    }

    const candidatePieces = pieces.map(function (piece) {
        if (piece.id === itemId) {
            return {
                ...piece,
                status: newStatus
            };
        }

        return piece;
    });

    if (!commitChange(candidatePieces)) {
        render();
        focusPieceStatus(itemId);
        return;
    }

    showFeedback(formFeedback, "");

    showFeedback(
        listFeedback,
        "Status updated.",
        "success"
    );

    focusPieceStatus(itemId);
}

// =============================================
// 9. F4 - Delete an Item
// =============================================

function handleRemovePiece(itemId) {
    const selectedPiece = pieces.find(function (piece) {
        return piece.id === itemId;
    });

    if (!selectedPiece) {
        showFeedback(
            listFeedback,
            "This item could not be found.",
            "error"
        );

        return;
    }

    const confirmed = window.confirm(
        'Remove "' + selectedPiece.name + '" from your inventory?'
    );

    if (!confirmed) {
        return;
    }

    const candidatePieces = pieces.filter(function (piece) {
        return piece.id !== itemId;
    });

    if (!commitChange(candidatePieces)) {
        return;
    }

    showFeedback(formFeedback, "");

    showFeedback(
        listFeedback,
        "Piece removed.",
        "success"
    );

    focusInventoryControl();
}

// =============================================
// 10. F5 - Clear Archive
// =============================================

function handleClearArchive() {
    if (pieces.length === 0 && !storageBlocked) {
        return;
    }

    const confirmed = window.confirm(
        "Clear your entire archive? All saved clothing items will be permanently removed."
    );

    if (!confirmed) {
        return;
    }

    if (!commitChange([], "All", true)) {
        return;
    }

    showFeedback(formFeedback, "");

    showFeedback(
        listFeedback,
        "Archive cleared.",
        "success"
    );

    focusInventoryControl();
}

// =============================================
// 11. Create inventory cards
// =============================================

function createItemCard(piece) {
    const card = document.createElement("article");
    card.className = "item-card";
    card.dataset.id = piece.id;

    const details = document.createElement("div");
    details.className = "item-details";

    const heading = document.createElement("h3");
    heading.textContent = piece.name;

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = piece.tag;

    const finances = document.createElement("div");
    finances.className = "item-finances";

    const paid = document.createElement("span");
    paid.textContent =
        "Paid: " + formatCurrency(piece.costCents);

    const price = document.createElement("span");
    price.textContent =
        "Price: " + formatCurrency(piece.priceCents);

    const margin = document.createElement("span");
    margin.className = "margin";

    const marginValue = getMargin(piece);

    const marginLabel = piece.status === "Sold"
        ? "Margin: "
        : "Projected margin: ";

    margin.textContent =
        marginLabel + formatCurrency(marginValue);

    margin.classList.toggle(
        "negative",
        marginValue < 0
    );

    finances.append(paid, price, margin);
    details.append(heading, tag, finances);

    // Item actions
    const actions = document.createElement("div");
    actions.className = "item-actions";

    const statusGroup = document.createElement("div");
    statusGroup.className = "form-group";

    const statusLabel = document.createElement("label");
    statusLabel.htmlFor = "status-" + piece.id;
    statusLabel.textContent = "Status";

    const statusSelect = document.createElement("select");
    statusSelect.id = "status-" + piece.id;
    statusSelect.className = "status-select";

    statusSelect.setAttribute(
        "aria-label",
        "Status of " + piece.name
    );

    allowedStatuses.forEach(function (status) {
        const option = document.createElement("option");

        option.value = status;
        option.textContent = status;

        statusSelect.appendChild(option);
    });

    statusSelect.value = piece.status;

    statusGroup.append(statusLabel, statusSelect);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-button";
    removeButton.textContent = "Remove";

    removeButton.setAttribute(
        "aria-label",
        "Remove " + piece.name
    );

    actions.append(statusGroup, removeButton);
    card.append(details, actions);

    return card;
}

// =============================================
// 12. Rendering and DOM updates
// =============================================

function render() {
    renderDashboard();
    updateFilterControls();

    const visiblePieces = getVisiblePieces(
        pieces,
        activeFilter
    );

    inventoryList.replaceChildren();

    visiblePieces.forEach(function (piece) {
        const card = createItemCard(piece);
        inventoryList.appendChild(card);
    });

    emptyState.hidden =
        pieces.length !== 0 || storageBlocked;

    filterEmptyState.hidden =
        pieces.length === 0 || visiblePieces.length !== 0;

    clearArchive.disabled =
        pieces.length === 0 && !storageBlocked;

    pieceForm.querySelector(
        'button[type="submit"]'
    ).disabled = storageBlocked;
}

// =============================================
// 13. Event listeners
// =============================================

function attachEventListeners() {
    pieceForm.addEventListener(
        "submit",
        handleAddPiece
    );

    formFields.forEach(function (field) {
        field.addEventListener("input", function () {
            field.removeAttribute("aria-invalid");

            if (formFeedback.classList.contains("error")) {
                showFeedback(formFeedback, "");
            }
        });
    });

    filterButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            handleFilterChange(button.dataset.filter);
        });
    });

    mobileFilter.addEventListener("change", function () {
        handleFilterChange(mobileFilter.value);
    });

    // Event delegation for dynamically generated selectors.
    inventoryList.addEventListener("change", function (event) {
        if (event.target.matches(".status-select")) {
            const card = event.target.closest(".item-card");

            if (card) {
                handleStatusChange(
                    card.dataset.id,
                    event.target.value
                );
            }
        }
    });

    // Event delegation for dynamically generated buttons.
    inventoryList.addEventListener("click", function (event) {
        const button = event.target.closest(".remove-button");

        if (button) {
            const card = button.closest(".item-card");

            if (card) {
                handleRemovePiece(card.dataset.id);
            }
        }
    });

    clearArchive.addEventListener(
        "click",
        handleClearArchive
    );
}

// =============================================
// 14. Application startup
// =============================================

function initApp() {
    pieces = loadPieces();
    activeFilter = "All";

    render();
    attachEventListeners();
}

initApp();
