
const wishlistForm = document.getElementById("wishlistForm");
const giftList = document.getElementById("giftList");
const totalBudget = document.getElementById("totalBudget");

const filterCategory = document.getElementById("filterCategory");
const sortWishlist = document.getElementById("sortWishlist");

let gifts = [];

// Add a gift
wishlistForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("giftName").value.trim();
    const price = parseFloat(document.getElementById("giftPrice").value);
    const category = document.getElementById("giftCategory").value;
    const priority = document.getElementById("giftPriority").value;

    if (!name || !Number.isFinite(price) || price < 0 ||
        !category || !priority) {
        alert("Please enter valid gift details!");
        return;
    }

    const gift = {
        id: Date.now(),
        name: name,
        price: price,
        category: category,
        priority: priority,
        favorite: false
    };

    gifts.push(gift);

    displayGifts();
    wishlistForm.reset();
});

// Sorting and filtering controls
filterCategory.addEventListener("change", displayGifts);
sortWishlist.addEventListener("change", displayGifts);

// Display wishlist
function displayGifts() {

    giftList.innerHTML = "";

    // Show message if wishlist is empty
    if (gifts.length === 0) {
        giftList.innerHTML =
            "<p>Your wishlist is waiting for gifts!</p>";
    }

    // Filter gifts by category
    let filteredGifts = gifts.filter(function(gift) {
        return filterCategory.value === "All" ||
               gift.category === filterCategory.value;
    });

    // Sort gifts
    if (sortWishlist.value === "low") {
        filteredGifts.sort((a, b) => a.price - b.price);
    }

    else if (sortWishlist.value === "high") {
        filteredGifts.sort((a, b) => b.price - a.price);
    }

    else if (sortWishlist.value === "priority") {

        const priorityOrder = {
            High: 1,
            Medium: 2,
            Low: 3
        };

        filteredGifts.sort((a, b) =>
            priorityOrder[a.priority] - priorityOrder[b.priority]
        );
    }

    // Check if selected category has no gifts
    if (gifts.length > 0 && filteredGifts.length === 0) {
        giftList.innerHTML =
            "<p>No gifts found in this category!</p>";
    }

    // Display filtered and sorted gifts
    filteredGifts.forEach(function(gift) {

        const card = document.createElement("div");
        card.className = "gift-card";

        const title = document.createElement("h3");
        title.textContent = "🎁 " + gift.name;

        const price = document.createElement("p");
        price.textContent = "💰 Price: ₹" + gift.price.toFixed(2);

        const category = document.createElement("p");
        category.textContent = "📂 Category: " + gift.category;

        const priority = document.createElement("p");
        priority.textContent = "⭐ Priority: " + gift.priority;

        // Most Wanted button
        const favoriteBtn = document.createElement("button");

        favoriteBtn.textContent = gift.favorite
            ? "⭐ Most Wanted"
            : "☆ Mark Most Wanted";

        favoriteBtn.className = "favorite-btn";

        favoriteBtn.addEventListener("click", function() {
            gift.favorite = !gift.favorite;
            displayGifts();
        });

        // Edit button
        const editBtn = document.createElement("button");

        editBtn.textContent = "✏️ Edit";
        editBtn.className = "edit-btn";

        editBtn.addEventListener("click", function() {
            editGift(gift.id);
        });

        // Delete button
        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "🗑️ Delete";
        deleteBtn.className = "delete-btn";

        deleteBtn.addEventListener("click", function() {
            deleteGift(gift.id);
        });

        // Add elements to card
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(category);
        card.appendChild(priority);
        card.appendChild(favoriteBtn);
        card.appendChild(editBtn);
        card.appendChild(deleteBtn);

        giftList.appendChild(card);

    });

    updateBudget();
}

// Edit a gift
function editGift(id) {

    const gift = gifts.find(item => item.id === id);

    const newName = prompt("Enter new gift name:", gift.name);

    if (newName === null) return;

    if (newName.trim() === "") {
        alert("Gift name cannot be empty!");
        return;
    }

    const newPrice = prompt("Enter new price:", gift.price);

    if (newPrice === null) return;

    if (newPrice.trim() === "" ||
        !Number.isFinite(Number(newPrice)) ||
        Number(newPrice) < 0) {

        alert("Please enter a valid price!");
        return;
    }

    gift.name = newName.trim();
    gift.price = Number(newPrice);

    displayGifts();
}

// Delete a gift
function deleteGift(id) {

    const confirmDelete = confirm(
        "Are you sure you want to remove this gift?"
    );

    if (confirmDelete) {
        gifts = gifts.filter(item => item.id !== id);
        displayGifts();
    }
}

// Calculate total budget
function updateBudget() {

    const total = gifts.reduce(function(sum, gift) {
        return sum + gift.price;
    }, 0);

    totalBudget.textContent = total.toFixed(2);
}

// SEND WISHLIST TO SANTA

const sendButton = document.getElementById("sendButton");

sendButton.addEventListener("click", function() {

    // Check whether wishlist is empty
    if (gifts.length === 0) {
        alert("Your wishlist is empty! Add some gifts first. 🎁");
        return;
    }

    // Prepare gift details
    let wishlistDetails = "";

    gifts.forEach(function(gift, index) {

        wishlistDetails += `
            <div class="sent-gift">
                <strong>${index + 1}. ${escapeHTML(gift.name)}</strong>
                <p>Price: ₹${gift.price.toFixed(2)}</p>
                <p>Category: ${escapeHTML(gift.category)}</p>
                <p>Priority: ${escapeHTML(gift.priority)}</p>
                ${gift.favorite ? "<p>⭐ Most Wanted</p>" : ""}
            </div>
        `;

    });

    // Calculate total
    const total = gifts.reduce(function(sum, gift) {
        return sum + gift.price;
    }, 0);

    // Create confirmation popup
    const confirmation = document.createElement("div");

    confirmation.className = "santa-popup";

    confirmation.innerHTML = `
        <div class="santa-content">

            <button class="close-popup">✖</button>

            <div class="santa-emoji">🎅🎄</div>

            <h2>Ho Ho Ho!</h2>

            <h3>Your Wishlist Has Been Sent!</h3>

            <p>Santa is delighted to receive your wishes! 🎁</p>

            <div class="sent-gifts-list">
                ${wishlistDetails}
            </div>

            <h3>Total Budget: ₹${total.toFixed(2)}</h3>

            <p class="santa-message">
                Keep spreading kindness and Christmas cheer!
                See you on Christmas Eve! ❤️
            </p>

            <button class="close-main">Wonderful! 🎄</button>

        </div>
    `;

    document.body.appendChild(confirmation);

    // Close popup
    confirmation.querySelector(".close-popup").addEventListener("click", function() {
        confirmation.remove();
    });

    confirmation.querySelector(".close-main").addEventListener("click", function() {
        confirmation.remove();
    });

});


// Prevent HTML injection in gift names
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        }[char];
    });
}

// NICE OR NAUGHTY METER

const niceChecks = document.querySelectorAll(".nice-check");
const meterFill = document.getElementById("meterFill");
const meterScore = document.getElementById("meterScore");
const behaviorMessage = document.getElementById("behaviorMessage");

function updateNiceMeter() {

    let niceCount = 0;

    niceChecks.forEach(function(check) {
        if (check.checked) {
            niceCount++;
        }
    });

    const percentage = Math.round((niceCount / niceChecks.length) * 100);

    meterFill.style.width = percentage + "%";

    meterScore.textContent =
        "Nice List Progress: " + percentage + "%";

    if (percentage === 100) {
        behaviorMessage.textContent =
            "🎅 Amazing! You're on Santa's Nice List!";
    }

    else if (percentage >= 66) {
        behaviorMessage.textContent =
            "🌟 Wonderful! Santa is impressed!";
    }

    else if (percentage >= 33) {
        behaviorMessage.textContent =
            "😊 You're getting there! Keep spreading kindness!";
    }

    else {
        behaviorMessage.textContent =
            "🎄 Let's spread some Christmas kindness!";
    }
}

niceChecks.forEach(function(check) {
    check.addEventListener("change", updateNiceMeter);
});

updateNiceMeter();
