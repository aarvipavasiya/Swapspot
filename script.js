
// Array containing sample items

let items = [

    {
        name: "Engineering Mathematics",
        category: "Books",
        type: "Exchange",
        claimed: false
    },

    {
        name: "Java Programming Notes",
        category: "Notes",
        type: "Free",
        claimed: false
    },

    {
        name: "Scientific Calculator",
        category: "Stationery",
        type: "Exchange",
        claimed: false
    }

];


// Function to display items

function displayItems(list) {

    let output = document.getElementById("itemList");

    output.innerHTML = "";

    for (let i = 0; i < list.length; i++) {

        let item = list[i];

        let card = document.createElement("div");
        card.className = "card";

        let name = document.createElement("h3");
        name.textContent = item.name;

        let category = document.createElement("p");
        category.textContent = "Category: " + item.category;

        let type = document.createElement("p");
        type.textContent = "Offer: " + item.type;

        let status = document.createElement("p");

        status.textContent = item.claimed
            ? "Status: Claimed"
            : "Status: Available";

        let button = document.createElement("button");

        button.textContent = item.claimed
            ? "Claimed"
            : "Mark as Claimed";

        button.disabled = item.claimed;

        // Claim button event

        button.addEventListener("click", function() {

            item.claimed = true;

            searchItems();

        });

        card.appendChild(name);
        card.appendChild(category);
        card.appendChild(type);
        card.appendChild(status);
        card.appendChild(button);

        output.appendChild(card);

    }

    // Update available item count

    let available = items.filter(function(item) {
        return item.claimed === false;
    });

    document.getElementById("count").textContent =
        available.length;

    document.getElementById("emptyMessage").textContent =
        list.length === 0 ? "No items found!" : "";

}


// Add new item

document.getElementById("itemForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    let name = document.getElementById("itemName").value.trim();

    let category = document.getElementById("category").value;

    let type = document.getElementById("type").value;

    if (name.length < 2) {

        alert("Please enter a valid item name!");

        return;
    }

    // Add item to array

    items.push({

        name: name,
        category: category,
        type: type,
        claimed: false

    });

    displayItems(items);

    this.reset();

    alert("Item added successfully!");

});


// Search Function

function searchItems() {

    let keyword = document.getElementById("search")
    .value.toLowerCase().trim();

    let filtered = items.filter(function(item) {

        return item.name.toLowerCase().includes(keyword) ||
               item.category.toLowerCase().includes(keyword);

    });

    displayItems(filtered);

}


// Search event listener

document.getElementById("search")
.addEventListener("input", searchItems);


// Display initial items

displayItems(items);
