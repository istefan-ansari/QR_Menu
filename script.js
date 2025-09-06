// ----- Sample Data: 50+ Items -----
const menuItems = [
  // Starters
  {type: "starters", name: "Paneer Tikka", price: 250, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Classic marinated paneer grilled with peppers.", ingredients: ["Paneer", "Yogurt", "Spices"]},
  {type: "starters", name: "Spring Rolls", price: 180, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&w=400&q=80", about: "Crispy veg rolls with tangy dip.", ingredients: ["Cabbage", "Carrot", "Flour"]},
  {type: "starters", name: "Vegetable Pakoda", price: 140, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "Fritters made from mixed veggies.", ingredients: ["Potato", "Spinach", "Gram Flour"]},
  {type: "starters", name: "Corn Cheese Balls", price: 195, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Cheesy golden fried balls.", ingredients: ["Corn", "Cheese", "Breadcrumbs"]},
  {type: "starters", name: "Masala Papad", price: 80, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&w=400&q=80", about: "Crispy papad layered with spicy salsa.", ingredients: ["Papad", "Onion", "Tomato"]},
  {type: "starters", name: "Crispy Chicken", price: 260, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&w=400&q=80", about: "Fried chicken strips in secret batter.", ingredients: ["Chicken", "Spices", "Flour"]},
  {type: "starters", name: "Honey Chilli Potato", price: 165, image: "https://images.unsplash.com/photo-1504674900247-1a7819791e44?auto=format&w=400&q=80", about: "Crispy potatoes tossed in honey-chilli glaze.", ingredients: ["Potato", "Honey", "Chilli"]},
  {type: "starters", name: "Tandoori Mushroom", price: 180, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Charred mushrooms marinated in spice.", ingredients: ["Mushroom", "Yogurt", "Spices"]},
  {type: "starters", name: "Chicken Malai Tikka", price: 270, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Succulent chicken in creamy marinade.", ingredients: ["Chicken", "Cream", "Cheese"]},
  {type: "starters", name: "Chilli Paneer", price: 210, image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&w=400&q=80", about: "Paneer tossed with peppers & chilli.", ingredients: ["Paneer", "Capsicum", "Soy Sauce"]},
  {type: "starters", name: "Hara Bhara Kebab", price: 170, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Spinach & peas kebabs, pan fried.", ingredients: ["Spinach", "Peas", "Potato"]},
  {type: "starters", name: "Fish Amritsari", price: 295, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&w=400&q=80", about: "Fried fish with carom and spices.", ingredients: ["Fish", "Ajwain", "Gram Flour"]},
  {type: "starters", name: "Cheese Garlic Bread", price: 150, image: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&w=400&q=80", about: "Oven toasted rich garlic bread.", ingredients: ["Bread", "Cheese", "Garlic"]},
  {type: "starters", name: "Dahi ke Kebab", price: 175, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&w=400&q=80", about: "Rich hung curd kebabs.", ingredients: ["Yogurt", "Gram Flour", "Spices"]},

  // Main Course
  {type: "main", name: "Paneer Butter Masala", price: 320, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "Soft paneer cubes in creamy tomato gravy.", ingredients: ["Paneer", "Tomato", "Butter"]},
  {type: "main", name: "Dal Makhani", price: 220, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Slow-cooked black lentils, rich & hearty.", ingredients: ["Lentils", "Cream", "Butter"]},
  {type: "main", name: "Veg Biryani", price: 270, image: "https://images.unsplash.com/photo-1504674900247-1a7819791e44?auto=format&w=400&q=80", about: "Aromatic rice dish with spices & veggies.", ingredients: ["Rice", "Vegetables", "Spices"]},
  {type: "main", name: "Chicken Curry", price: 350, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&w=400&q=80", about: "North Indian style chicken with gravy.", ingredients: ["Chicken", "Spices", "Tomato"]},
  {type: "main", name: "Rogan Josh", price: 410, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Rich, bold Kashmiri mutton curry.", ingredients: ["Mutton", "Yogurt", "Spices"]},
  {type: "main", name: "Chole Bhature", price: 170, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&w=400&q=80", about: "Spiced chickpeas with fluffy bhatura.", ingredients: ["Chickpeas", "Flour", "Spices"]},
  {type: "main", name: "Veg Kolhapuri", price: 230, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Spicy mixed veg in Kolhapuri masala.", ingredients: ["Vegetables", "Spices", "Oil"]},
  {type: "main", name: "Butter Chicken", price: 380, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&w=400&q=80", about: "Creamy, famous chicken specialty.", ingredients: ["Chicken", "Tomato", "Cream"]},
  {type: "main", name: "Palak Paneer", price: 270, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Soft paneer in spinach gravy.", ingredients: ["Spinach", "Paneer", "Spices"]},
  {type: "main", name: "Chicken Biryani", price: 360, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Dum cooked chicken, aromatic rice.", ingredients: ["Chicken", "Rice", "Spices"]},
  {type: "main", name: "Shahi Paneer", price: 300, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Paneer cubes in cashew tomato gravy.", ingredients: ["Paneer", "Cashew", "Tomato"]},
  {type: "main", name: "Fish Curry", price: 370, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Spicy fish in tangy curry.", ingredients: ["Fish", "Tamarind", "Spices"]},
  {type: "main", name: "Mutton Korma", price: 440, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&w=400&q=80", about: "Mughlai mutton curry, rich sauce.", ingredients: ["Mutton", "Yogurt", "Masala"]},
  {type: "main", name: "Kadai Vegetable", price: 225, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "Mixed veggies in tangy spiced sauce.", ingredients: ["Vegetables", "Capsicum", "Onion"]},
  {type: "main", name: "Egg Curry", price: 210, image: "https://images.unsplash.com/photo-1504674900247-1a7819791e44?auto=format&w=400&q=80", about: "Eggs cooked in aromatic spicy gravy.", ingredients: ["Egg", "Tomato", "Spices"]},

  // Drinks
  {type: "drinks", name: "Masala Chai", price: 55, image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?auto=format&w=400&q=80", about: "Indian tea with milky masala.", ingredients: ["Tea", "Milk", "Spices"]},
  {type: "drinks", name: "Cold Coffee", price: 110, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Chilled, frothy coffee brew.", ingredients: ["Coffee", "Milk", "Ice"]},
  {type: "drinks", name: "Fresh Lime Soda", price: 60, image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?auto=format&w=400&q=80", about: "Soda with fresh lime and hint of salt.", ingredients: ["Lime", "Soda", "Salt"]},
  {type: "drinks", name: "Sweet Lassi", price: 90, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Punjabi sweet yogurt drink.", ingredients: ["Yogurt", "Sugar", "Cardamom"]},
  {type: "drinks", name: "Salted Lassi", price: 80, image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?auto=format&w=400&q=80", about: "Salty tangy buttermilk blend.", ingredients: ["Yogurt", "Salt", "Spices"]},
  {type: "drinks", name: "Virgin Mojito", price: 140, image: "https://images.unsplash.com/photo-1504674900247-1a7819791e44?auto=format&w=400&q=80", about: "Mint, lemon, soda—refreshment guaranteed.", ingredients: ["Mint", "Lime", "Soda"]},
  {type: "drinks", name: "Orange Juice", price: 95, image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?auto=format&w=400&q=80", about: "Fresh pressed oranges.", ingredients: ["Orange"]},
  {type: "drinks", name: "Water Bottle", price: 30, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Mineral Water 1L.", ingredients: ["Water"]},
  {type: "drinks", name: "Iced Tea", price: 85, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&w=400&q=80", about: "Lemon flavoured cool iced tea.", ingredients: ["Tea", "Lemon", "Sugar"]},
  {type: "drinks", name: "Buttermilk (Chaas)", price: 60, image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&w=400&q=80", about: "Spiced refreshing buttermilk.", ingredients: ["Yogurt", "Spices", "Water"]},
  {type: "drinks", name: "Pineapple Juice", price: 100, image: "https://images.unsplash.com/photo-1458642849426-cfb724f15ef7?auto=format&w=400&q=80", about: "Fresh pineapple juice.", ingredients: ["Pineapple"]},
  {type: "drinks", name: "Black Coffee", price: 70, image: "https://images.unsplash.com/photo-1464306076886-debca5e8a6b0?auto=format&w=400&q=80", about: "Strong and hot.", ingredients: ["Coffee","Water"]},
  {type: "drinks", name: "Lemonade", price: 65, image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&w=400&q=80", about: "Classic cool sipper.", ingredients: ["Lemon", "Sugar", "Water"]},

  // Desserts
  {type: "desserts", name: "Gulab Jamun", price: 120, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Milk balls in sugar syrup.", ingredients: ["Milk", "Sugar", "Cardamom"]},
  {type: "desserts", name: "Rasgulla", price: 95, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "Soft cottage cheese balls in syrup.", ingredients: ["Chhena", "Sugar", "Water"]},
  {type: "desserts", name: "Moong Dal Halwa", price: 105, image: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&w=400&q=80", about: "Rich lentil sweet with ghee.", ingredients: ["Moong Dal", "Ghee", "Sugar"]},
  {type: "desserts", name: "Ice Cream (Scoop)", price: 70, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&w=400&q=80", about: "Assorted flavours.", ingredients: ["Milk", "Flavour"]},
  {type: "desserts", name: "Fruit Custard", price: 90, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Chilled custard and mixed fruit.", ingredients: ["Milk", "Fruit", "Custard Powder"]},
  {type: "desserts", name: "Brownie with Ice Cream", price: 145, image: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&w=400&q=80", about: "Warm chocolate brownie, vanilla scoop.", ingredients: ["Chocolate", "Milk", "Ice Cream"]},
  {type: "desserts", name: "Kheer", price: 85, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&w=400&q=80", about: "Traditional North Indian rice pudding.", ingredients: ["Rice", "Milk", "Sugar"]},
  {type: "desserts", name: "Jalebi", price: 70, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "Crispy, syrupy delight.", ingredients: ["Flour", "Sugar", "Ghee"]},
  {type: "desserts", name: "Rabri", price: 110, image: "https://images.unsplash.com/photo-1499028344343-cd173ffc68a9?auto=format&w=400&q=80", about: "Thick sweet condensed milk.", ingredients: ["Milk", "Sugar", "Saffron"]},
  {type: "desserts", name: "Malpua", price: 120, image: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&w=400&q=80", about: "Sweet pancakes glazed in syrup.", ingredients: ["Flour", "Sugar", "Milk"]},
  {type: "desserts", name: "Phirni", price: 90, image: "https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?auto=format&w=400&q=80", about: "Ground rice pudding flavoured with kewra.", ingredients: ["Rice", "Milk", "Cardamom"]},
  {type: "desserts", name: "Chocolate Mousse", price: 150, image: "https://images.unsplash.com/photo-1505250469679-203ad9ced0cb?auto=format&w=400&q=80", about: "Creamy chocolate indulgence.", ingredients: ["Chocolate", "Cream", "Sugar"]},
  {type: "desserts", name: "Gajar ka Halwa", price: 95, image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80", about: "North Indian carrot dessert.", ingredients: ["Carrot", "Milk", "Ghee"]},
];

// Section mapping for order & display names
const menuSections = [
  {type: "starters", label: "Starters"},
  {type: "main", label: "Main Course"},
  {type: "drinks", label: "Drinks"},
  {type: "desserts", label: "Desserts"}
];


// Generate QR Code (link to your menu page or same page)
document.addEventListener("DOMContentLoaded", () => {
  const qrCanvas = document.getElementById("qrcode");
  QRCode.toCanvas(qrCanvas, window.location.href, function (error) {
    if (error) console.error(error);
  });

  // Button to open menu
  document.getElementById("openMenuBtn").addEventListener("click", () => {
    document.getElementById("qr-screen").style.display = "none";
    document.getElementById("menu-book").style.display = "block";
  });
});




// ---------- RENDER MENU ----------
function renderMenu() {
  const container = document.getElementById('menu-sections');
  container.innerHTML = '';
  
  let tipAdded = false; // Flag for tip insertion

  menuSections.forEach(sec => {
    // Section header container
    const secDiv = document.createElement('section');
    secDiv.className = "menu-section";

    // Create section headline element
    const headline = document.createElement('h2');
    headline.className = 'menu-headline';
    headline.textContent = sec.label;

    // Add tip only once, just above the "Starters" headline
    if (!tipAdded && sec.type === "starters") {
      const tip = document.createElement('p');
      tip.className = 'menu-tip';
      tip.textContent = 'Tip: Click on any item to view its details!';
      
      // Append tip AND headline, tip comes BEFORE headline using insertBefore
      secDiv.appendChild(tip);
      secDiv.appendChild(headline);

      tipAdded = true;
    } else {
      // For other sections, just append headline
      secDiv.appendChild(headline);
    }

    // Section list
    const ul = document.createElement('ul');
    ul.className = "menu-list";

    menuItems
      .filter(item => item.type === sec.type)
      .forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'menu-item';
        li.addEventListener('click', () =>
          openModal(item)
        );
        li.innerHTML = `
          <span class="menu-item-name">${item.name}</span>
          <span class="menu-item-price">₹${item.price}</span>
        `;
        ul.appendChild(li);
      });

    secDiv.appendChild(ul);
    container.appendChild(secDiv);
  });
}


// ---------- MODAL LOGIC ----------
function openModal(item) {
  document.getElementById('modal-img').src = item.image;
  document.getElementById('modal-title').textContent = item.name;
  document.getElementById('modal-desc').textContent = item.about;
  document.getElementById('modal-price').textContent = "Price: ₹" + item.price;
  const ingUl = document.getElementById('modal-ingredients');
  ingUl.innerHTML = '';
  item.ingredients.forEach(ing => {
    ingUl.innerHTML += `<li>${ing}</li>`;
  });
  document.getElementById('modal').style.display = 'block';
}

// Modal Close
document.addEventListener('DOMContentLoaded', () => {
  renderMenu();
  document.querySelector('.close').onclick = function() {
    document.getElementById('modal').style.display = 'none';
  };
  window.onclick = function(event) {
    if (event.target == document.getElementById('modal')) {
      document.getElementById('modal').style.display = 'none';
    }
  };
});
