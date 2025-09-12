// ----- Language Setup -----
let currentLang = "en"; // default English

const translations = {
  en: {
    title: "Welcome to The Taste Journal",
    subtitle: "A Gourmet Experience",
    tip: "Tip: Click on any item to view its details!",
    price: "Price",
    sections: {
      starters: "Starters",
      main: "Main Course",
      drinks: "Drinks",
      desserts: "Desserts"
    }
  },
  hi: {
    title: "द टेस्ट जर्नल में आपका स्वागत है",
    subtitle: "एक बढ़िया अनुभव",
    tip: "सलाह: विवरण देखने के लिए किसी भी आइटम पर क्लिक करें!",
    price: "कीमत",
    sections: {
      starters: "स्टार्टर",
      main: "मुख्य भोजन",
      drinks: "पेय",
      desserts: "मिठाइयाँ"
    }
  }
};

const menuItems = [
  // ⭐ Starters
  {
    type: "starters",
    name: { en: "Paneer Tikka", hi: "पनीर टिक्का" },
    price: 250,
    image: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQ4WPcEMBznpu8pefQz_M9q1HztuUBZKlRIU5YatnGAlpQQuDfM2O2NNf3URvv31CTb5YxuSxCHwHNLwFGJcO3l9EJh8Y4E3lTsMMvnCa48fg",
    about: {
      en: "Classic marinated paneer grilled with peppers.",
      hi: "क्लासिक मैरिनेटेड पनीर शिमला मिर्च के साथ ग्रिल्ड।"
    },
    ingredients: {
      en: ["Paneer", "Yogurt", "Spices"],
      hi: ["पनीर", "दही", "मसाले"]
    }
  },
  {
    type: "starters",
    name: { en: "Spring Rolls", hi: "स्प्रिंग रोल्स" },
    price: 180,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&w=400&q=80",
    about: {
      en: "Crispy veg rolls with tangy dip.",
      hi: "कुरकुरे वेज रोल्स खट्टे डिप के साथ।"
    },
    ingredients: {
      en: ["Cabbage", "Carrot", "Flour"],
      hi: ["पत्ता गोभी", "गाजर", "आटा"]
    }
  },
  {
    type: "starters",
    name: { en: "Vegetable Pakoda", hi: "सब्जी पकौड़ा" },
    price: 140,
    image: "https://images.unsplash.com/photo-1512058564366-c9e6d620b981?auto=format&w=400&q=80",
    about: {
      en: "Fritters made from mixed veggies.",
      hi: "मिक्स सब्जियों से बने पकौड़े।"
    },
    ingredients: {
      en: ["Potato", "Spinach", "Gram Flour"],
      hi: ["आलू", "पालक", "बेसन"]
    }
  },
  {
    type: "starters",
    name: { en: "Chicken Kebab", hi: "चिकन कबाब" },
    price: 300,
    image: "https://images.unsplash.com/photo-1604908176997-125f3c23711b?auto=format&w=400&q=80",
    about: {
      en: "Juicy grilled chicken skewers with spices.",
      hi: "मसालों के साथ रसदार ग्रिल्ड चिकन कबाब।"
    },
    ingredients: {
      en: ["Chicken", "Spices", "Onion"],
      hi: ["चिकन", "मसाले", "प्याज"]
    }
  },

  // 🍛 Main Course
  {
    type: "main",
    name: { en: "Dal Makhani", hi: "दाल मखनी" },
    price: 220,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT69FeaPjtsF4HJ5FnURAZmRg8MhZTWaW9mRg&s",
    about: {
      en: "Creamy black lentils cooked overnight.",
      hi: "क्रीमी काली दाल रात भर पकी हुई।"
    },
    ingredients: {
      en: ["Black Lentils", "Butter", "Cream"],
      hi: ["काली दाल", "मक्खन", "क्रीम"]
    }
  },
  {
    type: "main",
    name: { en: "Butter Chicken", hi: "बटर चिकन" },
    price: 350,
    image: "https://images.unsplash.com/photo-1604908553486-02d2dbb45752?auto=format&w=400&q=80",
    about: {
      en: "Rich creamy tomato-based chicken curry.",
      hi: "गाढ़ी क्रीमी टमाटर आधारित चिकन करी।"
    },
    ingredients: {
      en: ["Chicken", "Butter", "Tomato"],
      hi: ["चिकन", "मक्खन", "टमाटर"]
    }
  },
  {
    type: "main",
    name: { en: "Shahi Paneer", hi: "शाही पनीर" },
    price: 280,
    image: "https://images.unsplash.com/photo-1622015663315-b26e7992a03d?auto=format&w=400&q=80",
    about: {
      en: "Royal cottage cheese curry with cream.",
      hi: "क्रीम के साथ शाही पनीर की करी।"
    },
    ingredients: {
      en: ["Paneer", "Cream", "Cashew"],
      hi: ["पनीर", "क्रीम", "काजू"]
    }
  },
  {
    type: "main",
    name: { en: "Veg Biryani", hi: "वेज बिरयानी" },
    price: 240,
    image: "https://images.unsplash.com/photo-1629720608269-77491e30a17f?auto=format&w=400&q=80",
    about: {
      en: "Fragrant rice with mixed vegetables.",
      hi: "सुगंधित चावल और मिक्स सब्जियों की बिरयानी।"
    },
    ingredients: {
      en: ["Rice", "Vegetables", "Spices"],
      hi: ["चावल", "सब्जियां", "मसाले"]
    }
  },

  // 🥤 Drinks
  {
    type: "drinks",
    name: { en: "Masala Chai", hi: "मसाला चाय" },
    price: 50,
    image: "https://cdn.shopify.com/s/files/1/0758/6929/0779/files/Masala_Tea_-_Annams_Recipes_Shop_2_480x480.jpg?v=1732347934",
    about: {
      en: "Indian spiced tea with milk.",
      hi: "भारतीय मसालों वाली दूध की चाय।"
    },
    ingredients: {
      en: ["Tea", "Milk", "Spices"],
      hi: ["चाय", "दूध", "मसाले"]
    }
  },
  {
    type: "drinks",
    name: { en: "Mango Lassi", hi: "मैंगो लस्सी" },
    price: 90,
    image: "https://images.unsplash.com/photo-1621243434118-7c7b1fdf88ec?auto=format&w=400&q=80",
    about: {
      en: "Refreshing mango yogurt drink.",
      hi: "ताज़गी भरा आम और दही का पेय।"
    },
    ingredients: {
      en: ["Mango", "Yogurt", "Sugar"],
      hi: ["आम", "दही", "चीनी"]
    }
  },
  {
    type: "drinks",
    name: { en: "Cold Coffee", hi: "कोल्ड कॉफी" },
    price: 120,
    image: "https://images.unsplash.com/photo-1621827972971-1906c5be45e3?auto=format&w=400&q=80",
    about: {
      en: "Chilled coffee with ice cream.",
      hi: "आइसक्रीम के साथ ठंडी कॉफी।"
    },
    ingredients: {
      en: ["Coffee", "Milk", "Ice Cream"],
      hi: ["कॉफी", "दूध", "आइसक्रीम"]
    }
  },
  {
    type: "drinks",
    name: { en: "Fresh Lime Soda", hi: "फ्रेश लाइम सोडा" },
    price: 70,
    image: "https://images.unsplash.com/photo-1590080876150-d2e6b1e8b06b?auto=format&w=400&q=80",
    about: {
      en: "Sparkling soda with lemon and salt.",
      hi: "नींबू और नमक के साथ स्पार्कलिंग सोडा।"
    },
    ingredients: {
      en: ["Lemon", "Soda", "Salt"],
      hi: ["नींबू", "सोडा", "नमक"]
    }
  },

  // 🍨 Desserts
  {
    type: "desserts",
    name: { en: "Gulab Jamun", hi: "गुलाब जामुन" },
    price: 100,
    image: "https://talodfoods.com/cdn/shop/files/Gulab-Jamun-Creative_img_4f2bd570-4f11-4dba-8386-fa5a26392cd0.webp?v=1725262395&width=1500",
    about: {
      en: "Soft fried milk balls in sugar syrup.",
      hi: "चीनी की चाशनी में नरम तले हुए दूध के गोले।"
    },
    ingredients: {
      en: ["Milk Powder", "Flour", "Sugar Syrup"],
      hi: ["मिल्क पाउडर", "आटा", "चीनी की चाशनी"]
    }
  },
  {
    type: "desserts",
    name: { en: "Rasmalai", hi: "रस मलाई" },
    price: 150,
    image: "https://images.unsplash.com/photo-1632823463254-364a7e06e5cc?auto=format&w=400&q=80",
    about: {
      en: "Soft paneer soaked in flavored milk.",
      hi: "फ्लेवर वाले दूध में डूबा हुआ नरम पनीर।"
    },
    ingredients: {
      en: ["Paneer", "Milk", "Saffron"],
      hi: ["पनीर", "दूध", "केसर"]
    }
  },
  {
    type: "desserts",
    name: { en: "Ice Cream Sundae", hi: "आइसक्रीम संडे" },
    price: 180,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&w=400&q=80",
    about: {
      en: "Vanilla ice cream with toppings.",
      hi: "टॉपिंग्स के साथ वनीला आइसक्रीम।"
    },
    ingredients: {
      en: ["Ice Cream", "Chocolate Syrup", "Nuts"],
      hi: ["आइसक्रीम", "चॉकलेट सिरप", "मेवे"]
    }
  },
  {
    type: "desserts",
    name: { en: "Jalebi", hi: "जलेबी" },
    price: 80,
    image: "https://images.unsplash.com/photo-1604908553486-02d2dbb45752?auto=format&w=400&q=80",
    about: {
      en: "Crispy fried sweet spirals.",
      hi: "कुरकुरी तली हुई मीठी जलेबी।"
    },
    ingredients: {
      en: ["Flour", "Sugar Syrup", "Oil"],
      hi: ["आटा", "चीनी की चाशनी", "तेल"]
    }
  }
];


// ----- Section Mapping -----
const menuSections = [
  {type: "starters"},
  {type: "main"},
  {type: "drinks"},
  {type: "desserts"}
];

// ----- QR Code -----
document.addEventListener("DOMContentLoaded", () => {
  const qrCanvas = document.getElementById("qrcode");
  QRCode.toCanvas(qrCanvas, window.location.href, function (error) {
    if (error) console.error(error);
  });

  document.getElementById("openMenuBtn").addEventListener("click", () => {
    document.getElementById("qr-screen").style.display = "none";
    document.getElementById("menu-book").style.display = "block";
  });

  // Language toggle button
  document.getElementById("langToggle").addEventListener("click", () => {
    currentLang = currentLang === "en" ? "hi" : "en";
    document.getElementById("langToggle").textContent =
      currentLang === "en" ? "हिंदी" : "English";
    renderMenu();
  });

  renderMenu();

  // Modal close
  document.querySelector(".close").onclick = function() {
    document.getElementById("modal").style.display = "none";
  };
  window.onclick = function(event) {
    if (event.target == document.getElementById("modal")) {
      document.getElementById("modal").style.display = "none";
    }
  };
});

// ----- Render Menu -----
function renderMenu() {
  const t = translations[currentLang];
  document.getElementById("title").textContent = t.title;
  document.getElementById("subtitle").textContent = t.subtitle;

  const container = document.getElementById("menu-sections");
  container.innerHTML = "";

  let tipAdded = false;

  menuSections.forEach(sec => {
    const secDiv = document.createElement("section");
    secDiv.className = "menu-section";

    const headline = document.createElement("h2");
    headline.className = "menu-headline";
    headline.textContent = t.sections[sec.type];

    if (!tipAdded && sec.type === "starters") {
      const tip = document.createElement("p");
      tip.className = "menu-tip";
      tip.textContent = t.tip;
      secDiv.appendChild(tip);
      secDiv.appendChild(headline);
      tipAdded = true;
    } else {
      secDiv.appendChild(headline);
    }

    const ul = document.createElement("ul");
    ul.className = "menu-list";

    menuItems
      .filter(item => item.type === sec.type)
      .forEach(item => {
        const li = document.createElement("li");
        li.className = "menu-item";
        li.addEventListener("click", () => openModal(item));

        li.innerHTML = `
          <span class="menu-item-name">${item.name[currentLang]}</span>
          <span class="menu-item-price">₹${item.price}</span>
        `;
        ul.appendChild(li);
      });

    secDiv.appendChild(ul);
    container.appendChild(secDiv);
  });
}

// ----- Modal -----
function openModal(item) {
  const t = translations[currentLang];
  document.getElementById("modal-img").src = item.image;
  document.getElementById("modal-title").textContent = item.name[currentLang];
  document.getElementById("modal-desc").textContent = item.about[currentLang];
  document.getElementById("modal-price").textContent = `${t.price}: ₹${item.price}`;

  const ingUl = document.getElementById("modal-ingredients");
  ingUl.innerHTML = "";
  item.ingredients[currentLang].forEach(ing => {
    ingUl.innerHTML += `<li>${ing}</li>`;
  });

  document.getElementById("modal").style.display = "block";
}
