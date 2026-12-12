/**
 * Savitha Canteen - Complete Client-side Controller & AI Kitchen Engine
 * Developed & Architected by Parinitha.S, Pranathi Kurpad, Mohith M & Nithya N
 */

// =========================================================================
// 1. FOOD MENU CATALOG WITH AUTHENTIC PHOTOGRAPHY & DISH DATA
// =========================================================================
const DISHES = [
  {
    id: "todays_special_combo",
    name: "Today's Special: Royal Dum Biryani Combo",
    category: "lunch",
    price: 99,
    originalPrice: 149,
    isSpecialOffer: true,
    rating: 5.0,
    reviews: 380,
    isVeg: true,
    image: "assets/veg_biryani.jpg",
    desc: "⭐ SWIGGY & ZOMATO STYLE DEAL: Authentic Hyderabadi Dum Biryani + Golden Onion Pakoda + Chilled Fresh Lime Soda. Flat ₹99 Today Only!",
    demandStatus: "🔥 DEAL OF THE DAY • FLAT ₹99"
  },
  {
    id: "veg_biryani",
    name: "Veg Biryani",
    category: "lunch",
    price: 110,
    rating: 4.8,
    reviews: 142,
    isVeg: true,
    image: "assets/veg_biryani.jpg",
    desc: "Aromatic basmati rice layered with fresh vegetables, mint, and secret royal biryani masala. Served with cooling raita.",
    demandStatus: "🔥 High Demand Today (~195 portions cooking)"
  },
  {
    id: "chicken_biryani",
    name: "Chicken Biryani",
    category: "lunch",
    price: 150,
    rating: 4.9,
    reviews: 218,
    isVeg: false,
    image: "assets/chicken_biryani.jpg",
    desc: "Dum-cooked tender chicken pieces with fragrant saffron rice, fried onions and boiled egg. Served with mirchi ka salan.",
    demandStatus: "⚡ Campus Bestseller"
  },
  {
    id: "masala_dosa",
    name: "Masala Dosa",
    category: "breakfast",
    price: 80,
    rating: 4.7,
    reviews: 164,
    isVeg: true,
    image: "assets/masala_dosa.jpg",
    desc: "Crispy golden fermented crepe roasted in pure ghee, stuffed with seasoned potato filling. Served with piping hot sambar.",
    demandStatus: "🥞 Morning Rush Favorite"
  },
  {
    id: "idli_vada",
    name: "Idli Vada Combo",
    category: "breakfast",
    price: 65,
    rating: 4.8,
    reviews: 185,
    isVeg: true,
    image: "assets/idli_vada.jpg",
    desc: "Two fluffy steamed rice idlis paired with one crispy golden medu vada. Served with fresh coconut chutney and vegetable sambar.",
    demandStatus: "🥞 South Indian Classic"
  },
  {
    id: "puri_bhaji",
    name: "Golden Puri Bhaji",
    category: "breakfast",
    price: 75,
    rating: 4.8,
    reviews: 172,
    isVeg: true,
    image: "assets/puri_bhaji.jpg",
    desc: "Three hot, fluffy golden puffed puris served with aromatic spiced potato bhaji gravy, fried green chilies, and lemon pickle.",
    demandStatus: "🥞 Campus Breakfast Special"
  },
  {
    id: "paneer_thali",
    name: "Paneer Thali",
    category: "lunch",
    price: 130,
    rating: 4.8,
    reviews: 98,
    isVeg: true,
    image: "assets/paneer_thali.jpg",
    desc: "Wholesome lunch plate: Rich paneer butter masala, dal tadka, jeera rice, 2 soft butter rotis, salad and gulab jamun.",
    demandStatus: "🍱 Full Meal Favorite"
  },
  {
    id: "paneer_roti",
    name: "Paneer Butter Masala & Roti",
    category: "lunch",
    price: 125,
    rating: 4.8,
    reviews: 155,
    isVeg: true,
    image: "assets/paneer_roti.jpg",
    desc: "Tender cottage cheese cubes simmered in a luscious buttery tomato-cashew makhani gravy, served with 3 soft butter tawa rotis.",
    demandStatus: "🥘 North Indian Delight"
  },
  {
    id: "chole_bhature",
    name: "Chole Bhature",
    category: "lunch",
    price: 95,
    rating: 4.6,
    reviews: 112,
    isVeg: true,
    image: "assets/chole_bhature.jpg",
    desc: "Two fluffy puffed bhaturas served with spicy Punjabi chickpea masala, pickled carrots, and green chili salad.",
    demandStatus: "🫓 Brunch Special"
  },
  {
    id: "curd_rice",
    name: "South Indian Curd Rice",
    category: "lunch",
    price: 70,
    rating: 4.9,
    reviews: 128,
    isVeg: true,
    image: "assets/curd_rice.jpg",
    desc: "Cooling tempered yogurt rice with mustard seeds, fresh ginger, curry leaves, and juicy pomegranate pearls. Served with mango pickle.",
    demandStatus: "🌿 Healthy & Soothing"
  },
  {
    id: "fried_rice",
    name: "Veg Fried Rice",
    category: "lunch",
    price: 90,
    rating: 4.6,
    reviews: 84,
    isVeg: true,
    image: "assets/fried_rice.jpg",
    desc: "Wok-tossed long-grain basmati rice with crunchy capsicum, carrots, spring onions, and savory garlic-soy seasoning.",
    demandStatus: "🍚 Quick Hot Meal"
  },
  {
    id: "egg_fried_rice",
    name: "Egg Fried Rice",
    category: "lunch",
    price: 110,
    rating: 4.8,
    reviews: 146,
    isVeg: false,
    image: "assets/egg_fried_rice.jpg",
    desc: "Fragrant rice stir-fried in a fiery wok with scrambled egg ribbons, crisp vegetables, white pepper, and chili garlic glaze.",
    demandStatus: "🍳 High Protein Special"
  },
  {
    id: "hakka_noodles",
    name: "Veg Hakka Noodles",
    category: "lunch",
    price: 95,
    rating: 4.8,
    reviews: 215,
    isVeg: true,
    image: "assets/hakka_noodles.jpg",
    desc: "Slurp-worthy street-style noodles wok-tossed with julienned cabbage, bell peppers, carrots, toasted sesame, and scallions.",
    demandStatus: "🍜 Indo-Chinese Bestseller"
  },
  {
    id: "chicken_roll",
    name: "Chicken Kathi Roll",
    category: "lunch",
    price: 110,
    rating: 4.8,
    reviews: 195,
    isVeg: false,
    image: "assets/chicken_roll.jpg",
    desc: "Flaky paratha wrap loaded with grilled marinated chicken tikka chunks, crisp onions, green chilies, and tangy mint mayonnaise.",
    demandStatus: "⚡ Grab-and-Go Student Favorite"
  },
  {
    id: "paneer_roll",
    name: "Paneer Tikka Kathi Roll",
    category: "lunch",
    price: 100,
    rating: 4.8,
    reviews: 168,
    isVeg: true,
    image: "assets/paneer_roll.jpg",
    desc: "Crispy grilled paratha tightly rolled with smoky tandoori paneer cubes, crunchy peppers, sliced red onions, and chaat masala.",
    demandStatus: "🌯 Student Street Bite"
  },
  {
    id: "pav_bhaji",
    name: "Mumbai Pav Bhaji",
    category: "snacks",
    price: 90,
    rating: 4.9,
    reviews: 240,
    isVeg: true,
    image: "assets/pav_bhaji.jpg",
    desc: "Rich spiced mashed vegetable gravy topped with a dollop of pure Amul butter, served with two toasted soft pavs and lemon onion salad.",
    demandStatus: "🔥 Evening Campus Bestseller"
  },
  {
    id: "samosa_chai",
    name: "Samosa & Cutting Chai",
    category: "snacks",
    price: 40,
    rating: 4.9,
    reviews: 310,
    isVeg: true,
    image: "assets/samosa_chai.jpg",
    desc: "Two crispy hand-rolled potato & green pea samosas paired with steaming fragrant cardamom-infused cutting chai.",
    demandStatus: "☕ All-Time Snack Favorite"
  },
  {
    id: "onion_pakoda",
    name: "Crispy Onion Pakoda",
    category: "snacks",
    price: 50,
    rating: 4.8,
    reviews: 188,
    isVeg: true,
    image: "assets/onion_pakoda.jpg",
    desc: "Crunchy besan-battered spiced onion fritters fried crisp and golden. Served with spicy mint chutney and sweet tamarind dip.",
    demandStatus: "🌧️ Rainy Day Crunch"
  },
  {
    id: "masala_maggi",
    name: "Cheese Masala Maggi",
    category: "snacks",
    price: 55,
    rating: 4.9,
    reviews: 340,
    isVeg: true,
    image: "assets/masala_maggi.jpg",
    desc: "College-style double masala 2-minute noodles tossed with sweet corn, green peas, carrots, and topped with grated cheddar cheese.",
    demandStatus: "🍜 All-Time Late Snack Hit"
  },
  {
    id: "sandwich",
    name: "Grilled Cheese Sandwich",
    category: "snacks",
    price: 65,
    rating: 4.7,
    reviews: 130,
    isVeg: true,
    image: "assets/sandwich.jpg",
    desc: "Tri-layer toasted jumbo bread packed with mozzarella cheese, sweet corn, sliced tomatoes and spicy mint chutney.",
    demandStatus: "🥪 Exam Week Quick Bite"
  },
  {
    id: "cold_coffee",
    name: "Thick Cold Coffee",
    category: "snacks",
    price: 50,
    rating: 4.8,
    reviews: 275,
    isVeg: true,
    image: "assets/cold_coffee.jpg",
    desc: "Creamy iced blended coffee crafted with rich roasted espresso, chilled milk, and a decadent drizzle of Hershey's chocolate syrup.",
    demandStatus: "☕ Chilled Summer Sensation"
  },
  {
    id: "mango_lassi",
    name: "Royal Mango Lassi",
    category: "snacks",
    price: 60,
    rating: 4.9,
    reviews: 160,
    isVeg: true,
    image: "assets/mango_lassi.jpg",
    desc: "Traditional thick beaten yogurt lassi infused with natural Alphonso mango pulp, fragrant cardamom, and slivered pistachios.",
    demandStatus: "🥭 Refreshing Thirst Quencher"
  },
  {
    id: "lime_soda",
    name: "Fresh Sparkling Lime Soda",
    category: "snacks",
    price: 40,
    rating: 4.7,
    reviews: 145,
    isVeg: true,
    image: "assets/lime_soda.jpg",
    desc: "Zesty freshly squeezed lime juice with sparkling club soda, rock salt, mint leaves, and ice. Choose sweet, salted, or mixed.",
    demandStatus: "🍋 Instant Energy Drink"
  },
  {
    id: "gulab_jamun",
    name: "Hot Gulab Jamun (2 Pcs)",
    category: "snacks",
    price: 45,
    rating: 4.9,
    reviews: 210,
    isVeg: true,
    image: "assets/gulab_jamun.jpg",
    desc: "Two warm khoya dumplings fried to golden perfection and soaked in aromatic saffron and rose water sugar syrup.",
    demandStatus: "🍯 Sweet Tooth Special"
  },
  {
    id: "brownie_icecream",
    name: "Brownie with Ice Cream",
    category: "snacks",
    price: 95,
    rating: 4.9,
    reviews: 280,
    isVeg: true,
    image: "assets/brownie_icecream.jpg",
    desc: "Warm fudgy walnut brownie topped with a chilled vanilla ice cream scoop and drizzled with hot Belgian chocolate fudge sauce.",
    demandStatus: "🍫 Premium Campus Indulgence"
  },
  {
    id: "chicken_noodles",
    name: "Spicy Chicken Hakka Noodles",
    category: "lunch",
    price: 125,
    rating: 4.8,
    reviews: 176,
    isVeg: false,
    image: "assets/chicken_noodles.jpg",
    desc: "Wok-tossed fiery Hakka noodles loaded with shredded spiced chicken, crisp bell peppers, spring onions, and spicy schezwan sauce.",
    demandStatus: "🍜 Indo-Chinese Non-Veg Hit"
  },
  {
    id: "peri_peri_fries",
    name: "Crispy Peri Peri Fries",
    category: "snacks",
    price: 60,
    rating: 4.8,
    reviews: 204,
    isVeg: true,
    image: "assets/peri_peri_fries.jpg",
    desc: "Golden crinkle-cut potato fries dusted generously with zesty African bird's eye chili peri-peri seasoning. Served with garlic dip.",
    demandStatus: "🍟 Crunchy Anytime Snack"
  },
  {
    id: "campus_burger",
    name: "Crispy Veg Cheese Burger",
    category: "snacks",
    price: 75,
    rating: 4.7,
    reviews: 148,
    isVeg: true,
    image: "assets/campus_burger.jpg",
    desc: "Toasted sesame bun with a golden spiced vegetable patty, melted cheese slice, crisp lettuce, juicy tomato and mayo.",
    demandStatus: "🍔 Student Break Crunch"
  },
  {
    id: "chicken_burger",
    name: "Crispy Chicken Tikka Burger",
    category: "lunch",
    price: 95,
    rating: 4.9,
    reviews: 182,
    isVeg: false,
    image: "assets/campus_burger.jpg",
    desc: "Juicy marinated chicken tikka cutlet crowned with melted cheddar cheese, fresh coleslaw, and tandoori spread on a brioche bun.",
    demandStatus: "🍔 Campus Grill Favorite"
  },
  {
    id: "medu_vada_plate",
    name: "Crispy Medu Vada (2 Pcs)",
    category: "breakfast",
    price: 50,
    rating: 4.8,
    reviews: 135,
    isVeg: true,
    image: "assets/medu_vada.jpg",
    desc: "Two piping hot, crispy golden lentil vadas infused with whole peppercorns, ginger, and curry leaves. Served with coconut chutney and hot sambar.",
    demandStatus: "🥞 Morning South Classic"
  },
  {
    id: "ghee_podi_idli",
    name: "Mini Ghee Podi Idli (12 Pcs)",
    category: "breakfast",
    price: 70,
    rating: 4.9,
    reviews: 190,
    isVeg: true,
    image: "assets/idli_vada.jpg",
    desc: "Bite-sized soft steamed rice idlis tossed in aromatic clarified butter (desi ghee) and spicy gunpowder podi masala. Served with coconut chutney.",
    demandStatus: "🥞 Ghee Roasted Bestseller"
  },
  {
    id: "rava_masala_dosa",
    name: "Crispy Onion Rava Dosa",
    category: "breakfast",
    price: 85,
    rating: 4.8,
    reviews: 156,
    isVeg: true,
    image: "assets/masala_dosa.jpg",
    desc: "Ultra-crispy semolina crepe studded with finely chopped red onions, cumin, green chilies, and potato masala filling.",
    demandStatus: "🥞 Breakfast Crunch Master"
  },
  {
    id: "special_chicken_fried_rice",
    name: "Schezwan Chicken Fried Rice",
    category: "lunch",
    price: 130,
    rating: 4.8,
    reviews: 165,
    isVeg: false,
    image: "assets/egg_fried_rice.jpg",
    desc: "Fragrant basmati rice stir-fried on high flame with tender chicken bites, scrambled eggs, crispy veggies and hot red schezwan sauce.",
    demandStatus: "🍳 Spicy Wok Sensation"
  },
  {
    id: "south_executive_meal",
    name: "Executive South Meals Thali",
    category: "lunch",
    price: 120,
    rating: 4.9,
    reviews: 220,
    isVeg: true,
    image: "assets/paneer_thali.jpg",
    desc: "Complete South Indian feast: Steamed rice, poori, traditional sambar, rasam, kootu poriyal, appalam papad, curd and sweet semiya payasam.",
    demandStatus: "🍱 Wholesome Traditional Thali"
  },
  {
    id: "fresh_watermelon_juice",
    name: "Fresh Chilled Watermelon Juice",
    category: "snacks",
    price: 40,
    rating: 4.8,
    reviews: 142,
    isVeg: true,
    image: "assets/lime_soda.jpg",
    desc: "100% natural freshly cold-pressed watermelon juice served chilled with a hint of mint and black rock salt. No added artificial sugar.",
    demandStatus: "🍉 Natural Summer Cooler"
  },
  {
    id: "aloo_paratha_curd",
    name: "Stuffed Aloo Paratha & Curd",
    category: "breakfast",
    price: 70,
    rating: 4.9,
    reviews: 215,
    isVeg: true,
    image: "assets/puri_bhaji.jpg",
    desc: "Two flaky whole-wheat parathas stuffed with spiced mashed potatoes, topped with Amul butter and served with chilled curd & pickle.",
    demandStatus: "🥞 North Breakfast Hit"
  },
  {
    id: "ghee_masala_uttapam",
    name: "Onion Tomato Ghee Uttapam",
    category: "breakfast",
    price: 75,
    rating: 4.7,
    reviews: 138,
    isVeg: true,
    image: "assets/masala_dosa.jpg",
    desc: "Thick golden fermented rice pancake topped with diced onions, juicy tomatoes, coriander & pure ghee. Served with sambar & chutney.",
    demandStatus: "🥞 Fresh Tawa Special"
  },
  {
    id: "veg_pulao_raita",
    name: "Shahi Veg Pulao & Boondi Raita",
    category: "lunch",
    price: 95,
    rating: 4.8,
    reviews: 164,
    isVeg: true,
    image: "assets/veg_biryani.jpg",
    desc: "Fragrant basmati rice cooked with garden peas, sweet corn, cashews and mild whole spices. Paired with cool spiced boondi raita.",
    demandStatus: "🍛 Light & Aromatic Lunch"
  },
  {
    id: "chicken_65_biryani",
    name: "Hyderabadi Chicken 65 Biryani",
    category: "lunch",
    price: 165,
    rating: 4.9,
    reviews: 295,
    isVeg: false,
    image: "assets/chicken_biryani.jpg",
    desc: "Royal dum biryani rice crowned with crispy spicy South-style Chicken 65 bites, fried curry leaves, raita & mirchi salan.",
    demandStatus: "🔥 Top Campus Craving"
  },
  {
    id: "dal_makhani_naan",
    name: "Dal Makhani & Butter Naan (2 Pcs)",
    category: "lunch",
    price: 120,
    rating: 4.8,
    reviews: 184,
    isVeg: true,
    image: "assets/paneer_roti.jpg",
    desc: "Slow-simmered creamy black lentils finished with butter & fresh cream, served alongside two soft tandoori butter naans.",
    demandStatus: "🥘 Rich Punjabi Combo"
  },
  {
    id: "gobi_manchurian",
    name: "Crispy Gobi Manchurian",
    category: "snacks",
    price: 85,
    rating: 4.8,
    reviews: 245,
    isVeg: true,
    image: "assets/fried_rice.jpg",
    desc: "Crunchy cauliflower florets tossed in a glossy Indo-Chinese garlic-soy chili sauce with spring onions and bell peppers.",
    demandStatus: "🔥 Evening Fast-Food Hit"
  },
  {
    id: "egg_bhurji_pav",
    name: "Mumbai Masala Egg Bhurji & Pav",
    category: "snacks",
    price: 75,
    rating: 4.7,
    reviews: 152,
    isVeg: false,
    image: "assets/pav_bhaji.jpg",
    desc: "Spicy street-style scrambled eggs cooked with onions, tomatoes & buttered pav masala, served with 2 toasted Amul butter pavs.",
    demandStatus: "🍳 Protein Snack Favorite"
  },
  {
    id: "filter_coffee",
    name: "Authentic South Filter Coffee",
    category: "snacks",
    price: 30,
    rating: 4.9,
    reviews: 320,
    isVeg: true,
    image: "assets/samosa_chai.jpg",
    desc: "Frothy brass-davara South Indian filter kaapi brewed from freshly roasted Chikmagalur beans and farm-fresh milk.",
    demandStatus: "☕ Morning & Break Essential"
  },
  {
    id: "oreo_chocolate_shake",
    name: "Thick Belgian Oreo Shake",
    category: "snacks",
    price: 70,
    rating: 4.9,
    reviews: 262,
    isVeg: true,
    image: "assets/cold_coffee.jpg",
    desc: "Chilled creamy milkshake blended with crushed Oreo cookies, vanilla ice cream, and rich chocolate fudge drizzle.",
    demandStatus: "🥤 Student Chill Favorite"
  },
  {
    id: "paneer_cheese_sandwich",
    name: "Tandoori Paneer Club Sandwich",
    category: "snacks",
    price: 80,
    rating: 4.8,
    reviews: 174,
    isVeg: true,
    image: "assets/sandwich.jpg",
    desc: "Triple-decker grilled jumbo sandwich stuffed with smoky tandoori paneer, mozzarella cheese, crisp veggies & chipotle mayo.",
    demandStatus: "🥪 Filling Campus Bite"
  }
];

// =========================================================================
// 2. GLOBAL STATE & ORDER MANAGEMENT
// =========================================================================
let cart = {}; // { dishId: quantity }
let currentCategory = "all";
let isBackendConnected = false;
let historyRecords = [];
let feedbackList = [];
let currentUser = null; // { role: 'student' | 'worker', name: string, ... }
let currentThemeIndex = 0;
let currentSwiggyRating = 5;
let currentReviewFilter = "all";
let lastPlacedOrder = null;

const INITIAL_SAMPLE_LIVE_ORDERS = [
  {
    id: "ord_sample_1",
    token: "#B-14",
    customer: "Karthik R.",
    customerName: "Karthik R.",
    customer_name: "Karthik R.",
    customerYear: "3rd Year",
    customer_year: "3rd Year",
    customerPhone: "9840123456",
    customer_phone: "9840123456",
    items: [
      { dishId: "veg_biryani", name: "Veg Biryani", qty: 1, price: 110 },
      { dishId: "cold_coffee", name: "Thick Cold Coffee", qty: 1, price: 50 }
    ],
    total: 160,
    time: "01:15 PM",
    timestamp: Date.now() - 360000,
    status: "Cooking",
    prepTime: "6-8 mins"
  },
  {
    id: "ord_sample_2",
    token: "#A-09",
    customer: "Ananya Sharma",
    customerName: "Ananya Sharma",
    customer_name: "Ananya Sharma",
    customerYear: "2nd Year",
    customer_year: "2nd Year",
    customerPhone: "9712345678",
    customer_phone: "9712345678",
    items: [
      { dishId: "masala_dosa", name: "Masala Dosa", qty: 1, price: 80 },
      { dishId: "mango_lassi", name: "Royal Mango Lassi", qty: 1, price: 60 }
    ],
    total: 140,
    time: "01:22 PM",
    timestamp: Date.now() - 180000,
    status: "Cooking",
    prepTime: "4-6 mins"
  }
];

let liveOrders = [];
try {
  const savedOrders = localStorage.getItem("savitha_live_orders");
  if (savedOrders) {
    liveOrders = JSON.parse(savedOrders);
    // Sanitize any generic "Student" names from previous runs
    liveOrders.forEach((ord, idx) => {
      if (!ord.customer || ord.customer === "Student") {
        ord.customer = idx % 2 === 0 ? "Karthik R." : "Ananya Sharma";
        ord.customerName = ord.customer;
        ord.customer_name = ord.customer;
        if (!ord.customerYear) ord.customerYear = "2nd Year";
      }
    });
  } else {
    liveOrders = [...INITIAL_SAMPLE_LIVE_ORDERS];
  }
} catch (e) {
  liveOrders = [...INITIAL_SAMPLE_LIVE_ORDERS];
}

// Strict user-order isolation helper: matches order by user.id or 10-digit phone
function isOrderForUser(order, user) {
  if (!order || !user) return false;
  // Match on user id
  if (user.id && (order.userId === user.id || order.user_id === user.id)) return true;
  // Match on clean 10-digit phone
  const userPhone = String(user.phone || "").replace(/\D/g, '').slice(-10);
  const orderPhone = String(order.customerPhone || order.customer_phone || "").replace(/\D/g, '').slice(-10);
  if (userPhone && orderPhone && userPhone.length === 10 && userPhone === orderPhone) return true;
  // Match on username only if non-empty and non-guest
  if (typeof user.username === "string" && user.username.trim() && user.username.trim() !== "guest" &&
      typeof order.username === "string" && order.username.trim() && order.username.trim() !== "guest" &&
      user.username.trim().toLowerCase() === order.username.trim().toLowerCase()) {
    return true;
  }
  return false;
}

let myOrders = [];
try {
  const savedUser = localStorage.getItem("savitha_user");
  if (savedUser) {
    const u = JSON.parse(savedUser);
    if (u && u.id) {
      const savedMy = localStorage.getItem(`savitha_my_orders_${u.id}`);
      myOrders = savedMy ? JSON.parse(savedMy) : [];
    }
  }
} catch (e) {
  myOrders = [];
}

const API_BASE = (() => {
  if (typeof window === "undefined" || !window.location) return "http://127.0.0.1:5000";
  const proto = window.location.protocol || "";
  const port = String(window.location.port || "");
  const host = window.location.hostname || "127.0.0.1";
  if (proto === "file:" || ["5500", "5501", "3000", "5173", "8080"].includes(port)) {
    return `http://${host}:5000`;
  }
  if (window.location.origin && window.location.origin.startsWith("http")) {
    return window.location.origin;
  }
  return "http://127.0.0.1:5000";
})();

// =========================================================================
// 3. COLOR THEMES & PALETTE SWITCHER
// =========================================================================
const THEMES = [
  { id: "teal-coral", name: "Teal & Coral", icon: "🌊" },
  { id: "royal-violet", name: "Royal Violet", icon: "🌌" },
  { id: "midnight", name: "Midnight Dark", icon: "🌙" },
  { id: "ruby", name: "Ruby & Gold", icon: "🍷" }
];

function initTheme() {
  try {
    const savedTheme = localStorage.getItem("savitha_theme") || "teal-coral";
    const foundIdx = THEMES.findIndex(t => t.id === savedTheme);
    currentThemeIndex = foundIdx >= 0 ? foundIdx : 0;
  } catch (e) {
    currentThemeIndex = 0;
  }
  applyTheme(THEMES[currentThemeIndex]);
}

function cycleTheme() {
  currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
  const nextTheme = THEMES[currentThemeIndex];
  applyTheme(nextTheme);
  try {
    localStorage.setItem("savitha_theme", nextTheme.id);
  } catch (e) {}
  showToast(`Palette switched to ${nextTheme.name} ${nextTheme.icon}`, "info");
}

function applyTheme(theme) {
  if (theme.id === "teal-coral") {
    document.documentElement.removeAttribute("data-theme");
  } else {
    document.documentElement.setAttribute("data-theme", theme.id);
  }
  const nameEl = document.getElementById("theme-name");
  if (nameEl) nameEl.textContent = theme.name;
  const iconEl = document.getElementById("theme-icon");
  if (iconEl) iconEl.textContent = theme.icon;
}

// =========================================================================

// =========================================================================
// KITCHEN INVENTORY & STOCK MONITORING ENGINE
// =========================================================================
let inventory = [];
let currentInventoryCategory = "all";
let currentInventoryStatus = "all";
let inventorySearchQuery = "";

function initInventory() {
  try {
    const raw = localStorage.getItem("savitha_inventory");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        inventory = parsed;
        updateInventoryBadge();
        return inventory;
      }
    }
  } catch (e) {}

  inventory = DISHES.map(d => ({
    id: d.id,
    name: d.name,
    category: d.category,
    price: d.price,
    image: d.image,
    isVeg: d.isVeg,
    stock: d.id === "chicken_biryani" ? 45 : (d.id === "samosa_chai" ? 75 : (d.id === "veg_biryani" ? 60 : 40)),
    threshold: 10,
    status: "in_stock",
    lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }));
  saveInventory();
  updateInventoryBadge();
  return inventory;
}

function getInventory() {
  if (!inventory || inventory.length === 0) {
    initInventory();
  }
  return inventory;
}

function getInventoryItem(dishId) {
  const inv = getInventory();
  return inv.find(i => i.id === dishId) || null;
}

function saveInventory() {
  try {
    localStorage.setItem("savitha_inventory", JSON.stringify(inventory));
  } catch (e) {}
}

function updateInventoryBadge() {
  const badge = document.getElementById("inv-low-stock-badge");
  const inv = getInventory();
  const lowCount = inv.filter(i => i.status === "low_stock" || i.status === "out_of_stock").length;
  if (badge) {
    badge.textContent = lowCount;
    badge.style.display = lowCount > 0 ? "inline-block" : "none";
  }
}

function updateItemStock(dishId, newStock) {
  const item = getInventoryItem(dishId);
  if (!item) return;
  const num = Math.max(0, parseInt(newStock) || 0);
  item.stock = num;
  if (num === 0) {
    item.status = "out_of_stock";
  } else if (num <= item.threshold) {
    item.status = "low_stock";
  } else {
    item.status = "in_stock";
  }
  item.lastUpdated = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  saveInventory();
  renderInventoryDashboard();
  renderDishes();
  updateInventoryBadge();
  showToast(`Updated stock for ${item.name}: ${item.stock} portions`, "info");
}

function adjustItemStock(dishId, delta) {
  const item = getInventoryItem(dishId);
  if (!item) return;
  updateItemStock(dishId, item.stock + delta);
}

function toggleItemStatus(dishId) {
  const item = getInventoryItem(dishId);
  if (!item) return;
  if (item.status === "out_of_stock") {
    item.status = item.stock <= item.threshold ? (item.stock > 0 ? "low_stock" : "in_stock") : "in_stock";
    if (item.stock === 0) item.stock = 25;
  } else {
    item.status = "out_of_stock";
  }
  item.lastUpdated = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  saveInventory();
  renderInventoryDashboard();
  renderDishes();
  updateInventoryBadge();
  showToast(`${item.name} is now ${item.status === "out_of_stock" ? "Marked Sold Out 🔴" : "Available In Stock 🟢"}`, "info");
}

function restockAll(addedPortions = 20) {
  const inv = getInventory();
  inv.forEach(item => {
    item.stock += addedPortions;
    if (item.status === "out_of_stock" && item.stock > 0) {
      item.status = item.stock <= item.threshold ? "low_stock" : "in_stock";
    }
  });
  saveInventory();
  renderInventoryDashboard();
  renderDishes();
  updateInventoryBadge();
  showToast(`⚡ Restocked all items (+${addedPortions} portions)!`, "success");
}

function decrementOrderInventory(items) {
  if (!Array.isArray(items)) return;
  const inv = getInventory();
  let changed = false;
  items.forEach(orderItem => {
    const invItem = inv.find(i => i.id === orderItem.dishId);
    if (invItem) {
      invItem.stock = Math.max(0, invItem.stock - (orderItem.qty || 1));
      if (invItem.stock === 0) {
        invItem.status = "out_of_stock";
      } else if (invItem.stock <= invItem.threshold) {
        invItem.status = "low_stock";
      }
      changed = true;
    }
  });
  if (changed) {
    saveInventory();
    renderInventoryDashboard();
    renderDishes();
    updateInventoryBadge();
  }
}

function filterInventoryCategory(cat, btn) {
  currentInventoryCategory = cat;
  document.querySelectorAll(".inv-filter-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderInventoryDashboard();
}

function filterInventoryStatus(status, btn) {
  currentInventoryStatus = (currentInventoryStatus === status) ? "all" : status;
  document.querySelectorAll(".inv-filter-pill").forEach(p => p.classList.remove("active"));
  if (btn && currentInventoryStatus !== "all") btn.classList.add("active");
  renderInventoryDashboard();
}

function searchInventory(query) {
  inventorySearchQuery = (query || "").trim().toLowerCase();
  renderInventoryDashboard();
}

function renderInventoryDashboard() {
  const tableBody = document.getElementById("inventory-table-body");
  const statTotal = document.getElementById("inv-stat-total");
  const statInStock = document.getElementById("inv-stat-instock");
  const statLowStock = document.getElementById("inv-stat-lowstock");
  const statSoldOut = document.getElementById("inv-stat-soldout");
  const warningBanner = document.getElementById("inv-warning-banner");
  const warningText = document.getElementById("inv-warning-text");

  const inv = getInventory();

  const total = inv.length;
  const inStock = inv.filter(i => i.status === "in_stock").length;
  const lowStock = inv.filter(i => i.status === "low_stock").length;
  const soldOut = inv.filter(i => i.status === "out_of_stock").length;

  if (statTotal) statTotal.textContent = total;
  if (statInStock) statInStock.textContent = inStock;
  if (statLowStock) statLowStock.textContent = lowStock;
  if (statSoldOut) statSoldOut.textContent = soldOut;

  const lowItems = inv.filter(i => i.status === "low_stock");
  if (warningBanner && warningText) {
    if (lowItems.length > 0) {
      warningBanner.style.display = "block";
      const names = lowItems.slice(0, 3).map(i => `${i.name} (${i.stock} left)`).join(", ");
      warningText.textContent = `Low stock alert: ${names}. Restock soon.`;
    } else {
      warningBanner.style.display = "none";
    }
  }

  if (!tableBody) return;

  let filtered = inv;
  if (currentInventoryCategory !== "all") {
    filtered = filtered.filter(i => i.category === currentInventoryCategory);
  }
  if (currentInventoryStatus === "low_stock") {
    filtered = filtered.filter(i => i.status === "low_stock");
  } else if (currentInventoryStatus === "out_of_stock") {
    filtered = filtered.filter(i => i.status === "out_of_stock");
  }
  if (inventorySearchQuery) {
    filtered = filtered.filter(i => i.name.toLowerCase().includes(inventorySearchQuery));
  }

  if (filtered.length === 0) {
    tableBody.innerHTML = `
      <tr>
        <td colspan="6" style="text-align:center; padding:32px 16px; color:var(--text-muted); font-size:0.9rem;">
          No items match the selected filter.
        </td>
      </tr>
    `;
    return;
  }

  tableBody.innerHTML = filtered.map(item => {
    let badgeHtml = '';
    if (item.status === "in_stock") {
      badgeHtml = `<span class="badge-instock">🟢 In Stock (${item.stock})</span>`;
    } else if (item.status === "low_stock") {
      badgeHtml = `<span class="badge-lowstock">🟡 Low Stock (${item.stock} left)</span>`;
    } else {
      badgeHtml = `<span class="badge-outstock">🔴 Sold Out</span>`;
    }

    const typeIcon = item.isVeg ? '<span style="color:#10b981; font-size:0.8rem;">● Veg</span>' : '<span style="color:#e11d48; font-size:0.8rem;">▲ Non-Veg</span>';

    return `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:12px 16px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <img src="${item.image}" alt="${item.name}" style="width:40px; height:40px; border-radius:8px; object-fit:cover;" onerror="this.src='assets/hero_banner.jpg'">
            <div>
              <strong style="font-size:0.9rem; color:var(--text-main); display:block;">${item.name}</strong>
              <div style="font-size:0.75rem; color:var(--text-muted);">${typeIcon} • Updated ${item.lastUpdated || 'recently'}</div>
            </div>
          </div>
        </td>
        <td style="padding:12px 14px; text-transform:capitalize; font-size:0.85rem; color:var(--text-muted);">${item.category}</td>
        <td style="padding:12px 14px; font-weight:800; color:var(--text-main);">₹${item.price}</td>
        <td style="padding:12px 14px; text-align:center;">
          <div style="display:inline-flex; align-items:center; gap:4px;">
            <button type="button" class="btn-stock-adjust" onclick="adjustItemStock('${item.id}', -5)" title="Decrease 5">-5</button>
            <button type="button" class="btn-stock-adjust" onclick="adjustItemStock('${item.id}', -1)" title="Decrease 1">-1</button>
            <input type="number" min="0" value="${item.stock}" class="stock-input-field"
              onchange="updateItemStock('${item.id}', this.value)"
              onkeydown="if(event.key==='Enter') this.blur();">
            <button type="button" class="btn-stock-adjust" onclick="adjustItemStock('${item.id}', 1)" title="Increase 1">+1</button>
            <button type="button" class="btn-stock-adjust" onclick="adjustItemStock('${item.id}', 5)" title="Increase 5">+5</button>
            <button type="button" class="btn-stock-adjust" onclick="adjustItemStock('${item.id}', 10)" title="Increase 10">+10</button>
          </div>
        </td>
        <td style="padding:12px 14px;">${badgeHtml}</td>
        <td style="padding:12px 16px; text-align:right; white-space:nowrap;">
          <div style="display:inline-flex; align-items:center; gap:6px; justify-content:flex-end;">
            <button type="button" onclick="openEditDishModal('${item.id}')"
              style="padding:6px 11px; font-size:0.78rem; font-weight:800; border-radius:6px; cursor:pointer; border:1px solid #cbd5e1; background:#f8fafc; color:#1e293b;"
              title="Edit dish name, price, category or photo">
              ✏️ Edit
            </button>
            <button type="button" onclick="toggleItemStatus('${item.id}')"
              style="padding:6px 12px; font-size:0.78rem; font-weight:800; border-radius:6px; cursor:pointer; border:1px solid ${item.status === 'out_of_stock' ? '#86efac' : '#fca5a5'}; background:${item.status === 'out_of_stock' ? '#f0fdf4' : '#fef2f2'}; color:${item.status === 'out_of_stock' ? '#15803d' : '#b91c1c'};">
              ${item.status === 'out_of_stock' ? '✓ Mark Available' : '✕ Mark Sold Out'}
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

// 4. FOOD MENU & CART CONTROLLER
// =========================================================================
let currentSearchQuery = "";

function handleMenuSearch(val) {
  currentSearchQuery = String(val || "").trim();
  const clearBtn = document.getElementById("menu-search-clear-btn");
  if (clearBtn) clearBtn.style.display = currentSearchQuery ? "flex" : "none";
  renderDishes();
}

function executeMenuSearch() {
  const input = document.getElementById("menu-search-input");
  if (input) currentSearchQuery = input.value.trim();
  renderDishes();
}

function clearMenuSearch() {
  currentSearchQuery = "";
  const input = document.getElementById("menu-search-input");
  const clearBtn = document.getElementById("menu-search-clear-btn");
  if (input) input.value = "";
  if (clearBtn) clearBtn.style.display = "none";
  renderDishes();
}

function renderDishes() {
  const container = document.getElementById("dishes-grid");
  if (!container) return;

  let filtered = currentCategory === "all"
    ? DISHES
    : DISHES.filter(d => d.category === currentCategory);

  if (currentSearchQuery) {
    const q = currentSearchQuery.toLowerCase();
    filtered = filtered.filter(d =>
      d.name.toLowerCase().includes(q) ||
      (d.desc && d.desc.toLowerCase().includes(q)) ||
      (d.category && d.category.toLowerCase().includes(q))
    );
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:36px 16px; background:var(--bg-card); border:1.5px dashed var(--border); border-radius:16px;">
        <div style="font-size:2.2rem; margin-bottom:8px;">🍽️</div>
        <h3 style="margin:0 0 6px 0; font-size:1.1rem; color:var(--text-main);">No dishes found for "${escapeHtml(currentSearchQuery)}"</h3>
        <p style="margin:0 0 14px 0; font-size:0.85rem; color:var(--text-muted);">Try searching "Biryani", "Dosa", "Coffee", or clear your search filter.</p>
        <button type="button" class="btn-hero-primary" onclick="clearMenuSearch()" style="padding:8px 18px; border-radius:999px;">Show All Dishes</button>
      </div>
    `;
    return;
  }

  let html = "";
  filtered.forEach(dish => {
    const inv = getInventoryItem(dish.id);
    const isSoldOut = inv ? (inv.status === "out_of_stock" || inv.stock <= 0) : false;
    const isLowStock = inv ? (!isSoldOut && inv.stock <= inv.threshold) : false;
    const qty = cart[dish.id] || 0;
    const typeClass = dish.isVeg ? "veg" : "non-veg";
    let buttonHtml = "";

    if (isSoldOut) {
      buttonHtml = `
        <button type="button" class="btn-sold-out" disabled title="Currently Sold Out in kitchen">
          Sold Out
        </button>
      `;
    } else if (qty > 0) {
      buttonHtml = `
        <div style="display:flex; align-items:center; gap:6px;">
          <div class="qty-pill">
            <button type="button" class="qty-btn-minus" onclick="updateDishQty('${dish.id}', -1)" aria-label="Decrease quantity" title="Decrease quantity">−</button>
            <span class="qty-val">${qty}</span>
            <button type="button" class="qty-btn-plus" onclick="updateDishQty('${dish.id}', 1)" aria-label="Increase quantity" title="Increase quantity">+</button>
          </div>
          <button type="button" class="btn-order-now-selected" onclick="openCartModal()" title="View in cart & order now">
            Order Now
          </button>
        </div>
      `;
    } else {
      buttonHtml = `
        <button type="button" class="add-btn" onclick="updateDishQty('${dish.id}', 1)" title="Add to cart">
          ADD +
        </button>
      `;
    }

    // Compute 5-star visual representation for food items
    const fullStars = Math.floor(dish.rating);
    const hasHalf = (dish.rating - fullStars) >= 0.5;
    let starsStr = "★".repeat(fullStars);
    if (hasHalf && starsStr.length < 5) starsStr += "★";
    const emptyCount = Math.max(0, 5 - starsStr.length);
    const emptyStr = "☆".repeat(emptyCount);

    html += `
      <div class="dish-card ${isSoldOut ? 'out-of-stock' : ''}">
        <div class="dish-img-wrap">
          <img src="${dish.image}" alt="${dish.name}" class="dish-img" onerror="this.src='assets/hero_banner.jpg'">
          <div class="food-type-icon ${typeClass}"></div>
          <span class="rating-badge">★ ${dish.rating}</span>
          ${isSoldOut ? '<div style="position:absolute; top:12px; left:12px; z-index:4;"><span class="badge-sold-out">🔴 SOLD OUT</span></div>' : ''}
          <div class="dish-img-overlay"></div>
        </div>
        <div class="dish-body">
          <div class="dish-title-row">
            <h3 class="dish-name">${dish.name}</h3>
          </div>

          <!-- Prominent Star Rating for Food Item -->
          <div class="dish-star-rating-row" style="display:flex; align-items:center; gap:6px; margin:4px 0 8px 0;">
            <div class="dish-stars-graphic" style="color:#f59e0b; font-size:1.08rem; letter-spacing:1px; line-height:1;" title="${dish.rating} out of 5 stars">
              <span>${starsStr}</span><span style="color:#cbd5e1;">${emptyStr}</span>
            </div>
            <span class="dish-rating-score" style="font-size:0.88rem; font-weight:800; color:var(--text-main);">${dish.rating}</span>
            <span class="dish-reviews-count" style="font-size:0.75rem; color:var(--text-muted); font-weight:600;">(${dish.reviews} reviews)</span>
          </div>

          <p class="dish-desc">${dish.desc}</p>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:8px;">
            <div class="demand-tag">${dish.demandStatus}</div>
            ${isLowStock ? `<span style="font-size:0.72rem; color:#d97706; font-weight:800; background:#fef3c7; padding:2px 8px; border-radius:6px;">⚠️ Only ${inv.stock} portions left!</span>` : ''}
          </div>
          <div class="dish-footer">
            <div class="dish-price">
              ${dish.originalPrice && dish.originalPrice > dish.price ? `<span style="text-decoration:line-through; font-size:0.85rem; color:#94a3b8; margin-right:4px;">₹${dish.originalPrice}</span> ` : ''}₹${dish.price}
              ${dish.originalPrice && dish.originalPrice > dish.price ? `<span style="font-size:0.75rem; color:#10b981; font-weight:800; margin-left:4px;">${Math.round(((dish.originalPrice - dish.price) / dish.originalPrice) * 100)}% OFF</span>` : ''}
            </div>
            <div id="btn-wrap-${dish.id}">
              ${buttonHtml}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function filterCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".category-pill").forEach(p => p.classList.remove("active"));
  if (btn) btn.classList.add("active");
  renderDishes();
}

function updateDishQty(dishId, delta) {
  // STRICT LOGIN GUARD: Without login, cannot select dishes
  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to select dishes and order!", "warning");
    performSwitchMode("login");
    return;
  }

  const invItem = getInventoryItem(dishId);
  const current = cart[dishId] || 0;
  const next = current + delta;

  // Inventory validation when incrementing quantity
  if (delta > 0 && invItem) {
    if (invItem.status === "out_of_stock" || invItem.stock <= 0) {
      showToast(`Sorry, ${invItem.name} is currently Sold Out in the kitchen!`, "warning");
      return;
    }
    if (next > invItem.stock) {
      showToast(`Only ${invItem.stock} portion(s) available in kitchen stock for ${invItem.name}!`, "warning");
      return;
    }
  }

  if (next <= 0) {
    delete cart[dishId];
  } else {
    cart[dishId] = next;
  }

  renderDishes();
  updateCartBar();
  saveUserData();
}

function quickOrderDish(dishId) {
  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to select items!", "warning");
    performSwitchMode("login");
    return;
  }
  updateDishQty(dishId, 1);
  openCartModal();
}

function updateCartBar() {
  // Update mobile bottom nav cart badge
  const totalCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const mobCartBadge = document.getElementById("mob-cart-badge");
  if (mobCartBadge) {
    mobCartBadge.textContent = totalCount;
    mobCartBadge.style.display = totalCount > 0 ? "inline-block" : "none";
  }
  const bar = document.getElementById("cart-floating-bar");
  const counter = document.getElementById("cart-counter");
  const heroCount = document.getElementById("hero-cart-count");
  const totalVal = document.getElementById("floating-cart-total") || document.getElementById("cart-bar-total-val");
  const itemsVal = document.getElementById("floating-cart-count") || document.getElementById("cart-bar-items-val");

  let totalQty = 0;
  let totalPrice = 0;

  for (const [id, qty] of Object.entries(cart)) {
    const dish = DISHES.find(d => d.id === id);
    if (dish) {
      totalQty += qty;
      totalPrice += (dish.price * qty);
    }
  }

  if (counter) counter.textContent = totalQty;
  if (heroCount) heroCount.textContent = totalQty;

  if (totalVal) totalVal.textContent = `₹${totalPrice}`;
  if (itemsVal) itemsVal.textContent = `${totalQty} item${totalQty !== 1 ? 's' : ''} selected`;

  if (totalQty > 0) {
    if (bar) bar.classList.add("show");
  } else {
    if (bar) bar.classList.remove("show");
  }
}

// =========================================================================
// SWIGGY / ZOMATO OFFERS & LOYALTY COUPON ENGINE
// =========================================================================
let activeCoupon = null;

function addTodaysSpecialToCart() {
  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to order today's special!", "warning");
    performSwitchMode("login");
    return;
  }
  const spec = DISHES.find(d => d.id === "todays_special_combo");
  const specName = spec ? spec.name.replace(/^Today's Special:\s*/i, "") : "Today's Special";
  const specPrice = spec ? spec.price : 99;
  updateDishQty("todays_special_combo", 1);
  showToast(`🎉 Added ${specName} for just ₹${specPrice} to your cart! 🍛`, "success");
  openCartModal();
}

function getLoyaltyKeys() {
  const uid = (typeof currentUser !== "undefined" && currentUser && currentUser.id) ? currentUser.id : "";
  return {
    streakKey: uid ? `savitha_streak_${uid}` : "savitha_user_order_count",
    rewardKey: uid ? `savitha_free10_unlocked_${uid}` : "savitha_free10_unlocked"
  };
}

function renderLoyaltyStampCard() {
  const track = document.getElementById("stamp-track");
  const fill = document.getElementById("stamp-progress-fill");
  const text = document.getElementById("stamp-progress-text");
  const hint = document.getElementById("stamp-reward-hint");
  const badgeText = document.getElementById("loyalty-badge-text");

  const { streakKey, rewardKey } = getLoyaltyKeys();
  const streak = parseInt(localStorage.getItem(streakKey) || "0", 10);
  const currentCycle = streak % 10;
  const isTenthJustCompleted = streak > 0 && currentCycle === 0;
  const displayOrders = isTenthJustCompleted ? 10 : currentCycle;
  const hasReward = isTenthJustCompleted || localStorage.getItem(rewardKey) === "true";

  if (fill) {
    const percent = displayOrders * 10;
    fill.style.width = `${percent}%`;
  }

  if (text) {
    text.innerHTML = `<strong>${displayOrders} / 10</strong> Orders Placed`;
  }

  if (badgeText) {
    badgeText.textContent = isTenthJustCompleted ? "🎉 10th REWARD WON!" : `Order ${displayOrders}/10`;
  }

  if (hint) {
    if (isTenthJustCompleted) {
      hint.innerHTML = `<span style="color:#059669; font-weight:800;">🎁 10th Order Reward Won! Use 'FREE10' • Next order starts from 1st (1/10)</span>`;
    } else if (hasReward) {
      const remaining = 10 - displayOrders;
      hint.innerHTML = `<span style="color:#059669; font-weight:800;">🎁 Reward ready ('FREE10')! • Order ${displayOrders}/10 (${remaining} left to next 10th)</span>`;
    } else {
      const remaining = 10 - displayOrders;
      hint.innerHTML = `<span style="color:var(--primary); font-weight:700;">${remaining} more order${remaining !== 1 ? 's' : ''} to unlock 10th Order Reward! ☕</span>`;
    }
  }

  if (track) {
    let stampsHtml = "";
    for (let i = 1; i <= 10; i++) {
      const isCompleted = i <= displayOrders;
      const isTenth = (i === 10);
      let circleClass = "stamp-circle";
      if (isCompleted) circleClass += " active";
      if (isTenth) circleClass += " reward-tenth";

      stampsHtml += `
        <div class="${circleClass}" title="${isTenth ? '10th Order: Free Beverage or Snack Item (Up to ₹35 OFF)' : 'Order ' + i}">
          ${isTenth ? '🎁' : (isCompleted ? '✓' : i)}
          <span style="font-size:0.6rem; line-height:1; margin-top:2px;">${isTenth ? '☕ FREE' : '#' + i}</span>
        </div>
      `;
    }
    track.innerHTML = stampsHtml;
  }
}

function openTenthRewardModal(orderCount, token) {
  const modal = document.getElementById("tenth-reward-modal");
  const msgEl = document.getElementById("tenth-reward-msg");
  if (msgEl) {
    const tokenNote = token ? ` (Order Token: <strong>${escapeHtml(token)}</strong>)` : "";
    msgEl.innerHTML = `Congratulations! You reached your <strong>10th Order Milestone</strong> (Total Orders: #${orderCount})${tokenNote} and won a <strong>Free Small Item Reward</strong> (Beverage / Snack up to ₹35 OFF with code <strong>FREE10</strong>)!`;
  }
  if (modal) {
    modal.classList.add("show");
  } else {
    showToast("🎁 10th Order Reward Won! Next order starts from 1st (1/10)!", "success");
  }
}

function closeTenthRewardModal() {
  const modal = document.getElementById("tenth-reward-modal");
  if (modal) modal.classList.remove("show");
}

function claimTenthRewardFromPopup() {
  closeTenthRewardModal();
  if (Object.keys(cart || {}).length > 0) {
    openCartModal();
    applyQuickCoupon("FREE10");
  } else {
    showToast("🎁 Reward ready! Add any Beverage/Snack to cart & tap 'FREE10' to claim up to ₹35 OFF!", "success");
  }
}

function simulateOrderStreak() {
  const { streakKey, rewardKey } = getLoyaltyKeys();
  const prev = parseInt(localStorage.getItem(streakKey) || "0", 10);
  const nextTenth = prev < 10 ? 10 : ((Math.floor(prev / 10) + 1) * 10);
  localStorage.setItem(streakKey, String(nextTenth));
  localStorage.setItem(rewardKey, "true");
  renderLoyaltyStampCard();
  openTenthRewardModal(nextTenth, "");
  if (Object.keys(cart || {}).length > 0) {
    applyQuickCoupon("FREE10");
  }
}

function applyQuickCoupon(code) {
  if (!code) return;
  const input = document.getElementById("cart-coupon-input");
  if (input) input.value = code;

  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to apply coupons!", "warning");
    performSwitchMode("login");
    return;
  }

  executeApplyCoupon(code);
}

function applyCartCoupon() {
  const input = document.getElementById("cart-coupon-input");
  const code = input ? input.value.trim().toUpperCase() : "";
  if (!code) {
    showToast("Please enter a valid coupon code!", "warning");
    return;
  }
  executeApplyCoupon(code);
}

function executeApplyCoupon(code) {
  const msgEl = document.getElementById("cart-coupon-msg");
  const badgeEl = document.getElementById("cart-active-coupon-badge");

  const validCodes = {
    "FREE10": {
      name: "10th Order Free Small Item (Beverage / Snack)",
      calc: (subtotal) => Math.min(subtotal, 35),
      desc: "Free Small Item (Up to ₹35 OFF on Snacks/Drinks)"
    },
    "SPECIAL99": {
      name: "Today's Special Deal",
      calc: (subtotal) => Math.min(subtotal, 99),
      desc: "Flat ₹99 Deal Applied"
    },
    "SPECIAL50": {
      name: "Today's Special Deal",
      calc: (subtotal) => Math.min(subtotal, 99),
      desc: "Flat ₹99 Deal Applied"
    },
    "SAVITHA30": {
      name: "Campus Savings",
      calc: (subtotal) => (subtotal >= 99 ? 30 : 0),
      minSubtotal: 99,
      desc: "Flat ₹30 OFF"
    },
    "FREEDRINK": {
      name: "Complimentary Beverage",
      calc: (subtotal) => (subtotal >= 70 ? 25 : 0),
      minSubtotal: 70,
      desc: "Free Drink (₹25 OFF)"
    }
  };

  const coupon = validCodes[code];
  if (!coupon) {
    if (msgEl) {
      msgEl.style.display = "block";
      msgEl.style.color = "#ef4444";
      msgEl.textContent = `❌ Invalid coupon code '${code}'. Try FREE10, SAVITHA30, or SPECIAL99.`;
    }
    showToast(`Invalid coupon code '${code}'`, "warning");
    return;
  }

  // Strict Milestone Check for FREE10: Must complete 10 orders!
  if (code === "FREE10") {
    const { streakKey, rewardKey } = getLoyaltyKeys();
    const streak = parseInt(localStorage.getItem(streakKey) || "0", 10);
    const isTenthUnlocked = (streak > 0 && streak % 10 === 0) || localStorage.getItem(rewardKey) === "true";
    if (!isTenthUnlocked) {
      const remaining = 10 - (streak % 10);
      const msg = `⚠️ FREE10 unlocks on your 10th order! (${remaining} more order${remaining !== 1 ? 's' : ''} needed).`;
      if (msgEl) {
        msgEl.style.display = "block";
        msgEl.style.color = "#f59e0b";
        msgEl.textContent = msg;
      }
      showToast(msg, "warning");
      return;
    }
  }

  // Daily Cooldown Check (isolated per logged-in user)
  const todayStr = new Date().toDateString();
  const couponStoreKey = (currentUser && currentUser.id) ? `savitha_used_coupons_${currentUser.id}` : "savitha_used_coupons_guest";
  let usedCoupons = {};
  try {
    usedCoupons = JSON.parse(localStorage.getItem(couponStoreKey) || "{}");
  } catch (e) {}
  if (code !== "FREE10" && usedCoupons[code] && usedCoupons[code] === todayStr) {
    const msg = `⚠️ Coupon '${code}' has already been redeemed today! Promotional coupons are limited to 1 per student per day.`;
    if (msgEl) {
      msgEl.style.display = "block";
      msgEl.style.color = "#f59e0b";
      msgEl.textContent = msg;
    }
    showToast(msg, "warning");
    return;
  }

  // Calculate current cart subtotal
  let subtotal = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const dish = DISHES.find(d => d.id === id);
    if (dish) subtotal += (dish.price * qty);
  }

  if (coupon.minSubtotal && subtotal < coupon.minSubtotal) {
    if (msgEl) {
      msgEl.style.display = "block";
      msgEl.style.color = "#f59e0b";
      msgEl.textContent = `⚠️ Code '${code}' requires a minimum order value of ₹${coupon.minSubtotal}.`;
    }
    showToast(`Requires min order of ₹${coupon.minSubtotal}`, "warning");
    return;
  }

  activeCoupon = { code: code, ...coupon };

  if (msgEl) {
    msgEl.style.display = "block";
    msgEl.style.color = "#059669";
    msgEl.innerHTML = `✓ Coupon <strong>${code}</strong> applied! ${coupon.desc}`;
  }
  if (badgeEl) badgeEl.style.display = "inline-block";

  showToast(`🎉 Coupon ${code} applied successfully!`, "success");
  openCartModal();
}

let selectedPaymentChannel = "upi"; // "upi" | "manual"
let selectedPaymentMethod = "PhonePe / Paytm UPI"; // "PhonePe / Paytm UPI" | "Pay at Counter" | "Meal Credit"
let selectedManualSubMethod = "Pay at Counter";
let currentMyOrdersTab = "orders";
let selectedCampusBlock = localStorage.getItem("savitha_campus_block") || "Main Dining Complex";
let alertsEnabled = localStorage.getItem("savitha_alerts_enabled") !== "false";
let deferredInstallPrompt = null;
let previousDisplayMode = "about";
let displayRefreshTimer = null;

function toggleCartCustomerEdit() {
  const box = document.getElementById("cart-customer-edit-fields");
  if (!box) return;
  box.style.display = box.style.display === "none" ? "block" : "none";
}

function toggleCartCouponBox() {
  const box = document.getElementById("cart-coupon-collapsible");
  if (!box) return;
  const isHidden = box.style.display === "none" || !box.style.display;
  box.style.display = isHidden ? "block" : "none";
}

function selectPaymentChannel(channel) {
  selectedPaymentChannel = channel === "manual" ? "manual" : "upi";
  const upiBtn = document.getElementById("pay-channel-upi");
  const manBtn = document.getElementById("pay-channel-manual");
  const upiPanel = document.getElementById("cart-upi-qr-panel");
  const manPanel = document.getElementById("cart-manual-pay-panel");

  if (upiBtn) upiBtn.classList.toggle("active", selectedPaymentChannel === "upi");
  if (manBtn) manBtn.classList.toggle("active", selectedPaymentChannel === "manual");
  if (upiPanel) upiPanel.style.display = selectedPaymentChannel === "upi" ? "block" : "none";
  if (manPanel) manPanel.style.display = selectedPaymentChannel === "manual" ? "block" : "none";

  if (selectedPaymentChannel === "upi") {
    selectedPaymentMethod = "Razorpay Online";
  } else {
    selectedPaymentMethod = selectedManualSubMethod || "Pay at Counter";
  }
  updateCheckoutSubmitBtnLabel();
}

let currentCartPayable = 0;
let isPaymentInFlight = false;
let activeCheckoutIdempotencyKey = "";

function generateCheckoutIdempotencyKey() {
  return `idem_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

function updateCheckoutSubmitBtnLabel() {
  const btn = document.getElementById("cart-place-order-btn");
  if (!btn) return;
  if (isPaymentInFlight) {
    btn.disabled = true;
    btn.innerHTML = "<span>⏳</span> Opening Payment...";
    return;
  }
  btn.disabled = false;
  if (selectedPaymentChannel === "upi" && currentCartPayable > 0) {
    btn.innerHTML = `<span>⚡</span> Proceed to Pay ₹${currentCartPayable} →`;
  } else {
    btn.innerHTML = `<span>⚡</span> Place Order • ₹${currentCartPayable}`;
  }
}

async function refreshRazorpayConfigBadge() {
  const badge = document.getElementById("razorpay-config-badge");
  if (!badge) return;
  try {
    const res = await fetch(`${API_BASE}/api/razorpay/config`);
    const raw = await res.text();
    const data = raw ? JSON.parse(raw) : null;
    if (res.ok && data && data.configured) {
      badge.style.color = "var(--text-muted)";
      badge.style.background = "transparent";
      badge.style.borderColor = "transparent";
      badge.textContent = data.mode === "live"
        ? "Razorpay: UPI, Cards & NetBanking"
        : "UPI (PhonePe, GPay, Paytm), Cards & QR";
    } else {
      badge.style.color = "var(--text-muted)";
      badge.style.background = "transparent";
      badge.style.borderColor = "transparent";
      badge.textContent = "UPI (PhonePe, GPay, Paytm), Cards & QR";
    }
  } catch (e) {
    badge.style.color = "#b91c1c";
    badge.style.background = "transparent";
    badge.textContent = "⚠️ Start server (python run.py) to place orders";
  }
}

function selectManualSubMethod(method) {
  selectedManualSubMethod = method || "Pay at Counter";
  selectedPaymentMethod = selectedManualSubMethod;
  const counterBtn = document.getElementById("pay-opt-counter");
  const walletBtn = document.getElementById("pay-opt-wallet");
  if (counterBtn) counterBtn.classList.toggle("active", selectedManualSubMethod === "Pay at Counter");
  if (walletBtn) walletBtn.classList.toggle("active", selectedManualSubMethod !== "Pay at Counter");
}

function buildUpiPayParams(amount) {
  const amt = Number(amount || currentCartPayable || 0).toFixed(2);
  return `pa=9353249954@ptaxis&pn=${encodeURIComponent("Parinitha S")}&am=${amt}&cu=INR&tn=${encodeURIComponent("Savitha Canteen Order")}`;
}

function connectPhonePePay() {
  const params = buildUpiPayParams(currentCartPayable);
  const phonePeUrl = `phonepe://pay?${params}`;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (isMobile) {
    window.location.href = phonePeUrl;
  } else {
    const a = document.createElement("a");
    a.href = phonePeUrl;
    a.style.display = "none";
    document.body.appendChild(a);
    try { a.click(); } catch (e) {}
    document.body.removeChild(a);
  }
  showToast(`💜 Connecting to PhonePe for ₹${currentCartPayable} (9353249954@ptaxis). On PC, scan the exact-amount QR!`, "info");
}

function connectPaytmPay() {
  const params = buildUpiPayParams(currentCartPayable);
  const paytmUrl = `paytmmp://pay?${params}`;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (isMobile) {
    window.location.href = paytmUrl;
  } else {
    const a = document.createElement("a");
    a.href = paytmUrl;
    a.style.display = "none";
    document.body.appendChild(a);
    try { a.click(); } catch (e) {}
    document.body.removeChild(a);
  }
  showToast(`💙 Connecting to Paytm for ₹${currentCartPayable} (9353249954@ptaxis). On PC, scan the exact-amount QR!`, "info");
}

function copyUpiId() {
  const upiId = "9353249954@ptaxis";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(upiId)
      .then(() => showToast(`📋 Copied UPI ID: ${upiId}`, "success"))
      .catch(() => fallbackCopy(upiId));
  } else {
    fallbackCopy(upiId);
  }
}

function recordPaymentHistoryEntry(order) {
  if (!order) return;
  const st = String(order.status || "").toUpperCase();
  const pst = String(order.paymentStatus || "").toUpperCase();
  if (["PAYMENT_PENDING", "PAYMENT_FAILED", "PAYMENT_CANCELLED"].includes(st) ||
      ["PAYMENT_PENDING", "PAYMENT_FAILED", "PAYMENT_CANCELLED"].includes(pst)) {
    return;
  }
  const ch = String(order.paymentChannel || "").toLowerCase();
  const pm = String(order.paymentMethod || "").toLowerCase();
  const isOnline = ch === "upi" || ch === "razorpay" || /upi|phonepe|paytm|razorpay/i.test(pm);
  const entry = {
    id: order.id,
    token: order.token,
    userId: order.userId || "usr_guest",
    customerName: order.customerName || order.customer || "Student",
    amount: Number(order.total || 0),
    paymentMethod: order.paymentMethod || (isOnline ? "Razorpay Online" : "Pay at Counter"),
    paymentStatus: order.paymentStatus || "PAID",
    upiRef: order.razorpayPaymentId || order.upiRef || "",
    upiId: order.razorpayPaymentId ? `Razorpay (${order.razorpayPaymentId})` : (isOnline ? "Online Payment" : ""),
    time: order.time || new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    timestamp: order.timestamp || Date.now()
  };

  const storageKey = isOnline ? "savitha_upi_history" : "savitha_manual_history";
  try {
    const existing = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (!existing.some(e => e.id === entry.id)) {
      existing.unshift(entry);
      localStorage.setItem(storageKey, JSON.stringify(existing.slice(0, 100)));
    }
  } catch (e) {}
}

function getSeparatePaymentHistory() {
  let upiList = [];
  let manualList = [];
  try { upiList = JSON.parse(localStorage.getItem("savitha_upi_history") || "[]"); } catch (e) {}
  try { manualList = JSON.parse(localStorage.getItem("savitha_manual_history") || "[]"); } catch (e) {}

  // Backfill from liveOrders if not yet recorded
  (liveOrders || []).forEach(ord => {
    const isUpi = ord.paymentChannel === "UPI" || /upi|phonepe|paytm/i.test(String(ord.paymentMethod || ""));
    const targetList = isUpi ? upiList : manualList;
    if (!targetList.some(x => x.id === ord.id)) {
      targetList.push({
        id: ord.id,
        token: ord.token,
        userId: ord.userId || "",
        customerName: ord.customerName || ord.customer || "Student",
        amount: Number(ord.total || 0),
        paymentMethod: ord.paymentMethod || (isUpi ? "PhonePe / Paytm UPI" : "Pay at Counter"),
        paymentStatus: ord.paymentStatus || "Paid",
        upiRef: ord.upiRef || "",
        upiId: isUpi ? "9353249954@ptaxis" : "",
        time: ord.time || "Today",
        timestamp: ord.timestamp || Date.now()
      });
    }
  });

  upiList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  manualList.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
  return { upiList, manualList };
}

function getWalletStorageKey() {
  return (currentUser && currentUser.id) ? `savitha_wallet_${currentUser.id}` : "savitha_wallet_guest";
}

function getUserWallet() {
  const key = getWalletStorageKey();
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  const defaultWallet = {
    balance: 1240,
    validUntil: "2026-12-31",
    tier: (currentUser && currentUser.year && currentUser.year.toLowerCase().includes("faculty"))
      ? "Faculty Meal Allowance"
      : "Campus Meal Plan",
    transactions: [
      {
        id: "tx_welcome",
        tx_type: "credit",
        amount: 1240,
        description: "Semester Meal Credit Allocation",
        token: "",
        date: "Active Plan"
      }
    ]
  };
  saveUserWallet(defaultWallet);
  return defaultWallet;
}

async function syncUserWalletFromBackend(user) {
  if (!user || !user.id || !isBackendConnected) return;
  try {
    const res = await fetch(`${API_BASE}/api/wallet?user_id=${encodeURIComponent(user.id)}`);
    if (!res.ok) return;
    const data = await res.json();
    if (data && data.status === "success" && typeof data.balance === "number") {
      const walletObj = {
        balance: Number(data.balance),
        validUntil: data.valid_until || "2026-12-31",
        tier: data.meal_subsidy_tier || "Campus Meal Plan",
        transactions: Array.isArray(data.transactions) ? data.transactions : []
      };
      if (currentUser && currentUser.id === user.id) {
        saveUserWallet(walletObj);
      }
    }
  } catch (e) {}
}

function saveUserWallet(wallet) {
  try {
    localStorage.setItem(getWalletStorageKey(), JSON.stringify(wallet));
  } catch (e) {}
  updateWalletHeaderPill();
}

function updateWalletHeaderPill() {
  const wallet = getUserWallet();
  const balText = `₹${Number(wallet.balance || 0).toLocaleString("en-IN")}`;
  const hEl = document.getElementById("header-wallet-balance");
  const cEl = document.getElementById("cart-wallet-badge");
  const sEl = document.getElementById("pay-opt-wallet-sub");
  if (hEl) hEl.textContent = balText;
  if (cEl) cEl.textContent = `Balance: ${balText}`;
  if (sEl) sEl.textContent = `${balText} bal`;
}

function topUpUserWallet(amount = 500) {
  const wallet = getUserWallet();
  wallet.balance = Number(wallet.balance || 0) + Number(amount);
  wallet.transactions.unshift({
    id: "tx_" + Date.now(),
    tx_type: "credit",
    amount: Number(amount),
    description: `Campus Meal Credit Top-Up`,
    token: "",
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveUserWallet(wallet);

  if (currentUser && currentUser.id) {
    fetch(`${API_BASE}/api/wallet/topup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: currentUser.id, amount: Number(amount) })
    }).catch(() => {});
  }

  openProfileModal();
  showToast(`💳 ₹${amount} added to Campus Meal Credit! New balance: ₹${wallet.balance}`, "success");
}

function deductUserWallet(amount, token, desc) {
  const wallet = getUserWallet();
  if (wallet.balance < amount) return false;
  wallet.balance = Number(wallet.balance) - Number(amount);
  wallet.transactions.unshift({
    id: "tx_" + Date.now(),
    tx_type: "debit",
    amount: Number(amount),
    description: desc || `Meal Order ${token}`,
    token: token || "",
    date: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });
  saveUserWallet(wallet);

  if (currentUser && currentUser.id) {
    fetch(`${API_BASE}/api/wallet/deduct`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: currentUser.id, amount: Number(amount), token: token || "", description: desc || "" })
    }).catch(() => {});
  }
  return true;
}

function selectPaymentMethod(method) {
  selectedPaymentMethod = method;
  const map = {
    "Meal Credit": "pay-opt-wallet",
    "UPI": "pay-opt-upi",
    "Pay at Counter": "pay-opt-counter"
  };
  Object.values(map).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  const activeEl = document.getElementById(map[method]);
  if (activeEl) activeEl.classList.add("active");

  const upiPanel = document.getElementById("cart-upi-qr-panel");
  if (upiPanel) {
    upiPanel.style.display = method === "UPI" ? "block" : "none";
  }
}

function setSelectedBlock(blockName) {
  selectedCampusBlock = blockName || "Main Dining Complex";
  try { localStorage.setItem("savitha_campus_block", selectedCampusBlock); } catch (e) {}
  const sel = document.getElementById("campus-block-select");
  if (sel && sel.value !== selectedCampusBlock) sel.value = selectedCampusBlock;
  showToast(`📍 Campus dining outlet switched to ${selectedCampusBlock}`, "info");
}

function assignCounterForItems(items) {
  if (!Array.isArray(items) || items.length === 0) return "Counter 1";
  const firstDish = DISHES.find(d => d.id === items[0].dishId);
  if (!firstDish) return "Counter 1";
  if (firstDish.isSpecialOffer) return "Counter 4 (Express Combo)";
  if (firstDish.category === "breakfast") return "Counter 1 (Tiffin & Dosa)";
  if (firstDish.category === "lunch") return "Counter 2 (Biryani & Meals)";
  return "Counter 3 (Snacks & Chai)";
}

function renderOrderTimeline(status) {
  const s = String(status || "").toLowerCase();
  const isPickedUp = s.includes("picked") || s.includes("handed") || s.includes("completed");
  const isReady = isPickedUp || s.includes("ready");
  const step1Class = "done";
  const step2Class = isReady ? "done" : "active";
  const step3Class = isPickedUp ? "done" : (isReady ? "active" : "");

  return `
    <div class="order-timeline-wrap">
      <div class="timeline-step ${step1Class}">
        <div class="timeline-dot">✓</div>
        <div class="timeline-label">Order Placed</div>
      </div>
      <div class="timeline-line done"></div>
      <div class="timeline-step ${step2Class}">
        <div class="timeline-dot">${isReady ? "✓" : "⏳"}</div>
        <div class="timeline-label">Preparing in Kitchen</div>
      </div>
      <div class="timeline-line ${isReady ? "done" : ""}"></div>
      <div class="timeline-step ${step3Class}">
        <div class="timeline-dot">${isPickedUp ? "✓" : (isReady ? "🔔" : "3")}</div>
        <div class="timeline-label">${isPickedUp ? "Collected" : "Ready to Collect"}</div>
      </div>
    </div>
  `;
}

function playOrderReadyChime() {
  if (!alertsEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.12);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.12 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.12);
      osc.stop(ctx.currentTime + idx * 0.12 + 0.26);
    });
  } catch (e) {}
}

function toggleOrderAlerts() {
  alertsEnabled = !alertsEnabled;
  try { localStorage.setItem("savitha_alerts_enabled", String(alertsEnabled)); } catch (e) {}
  updateAlertToggleUI();
  if (alertsEnabled) {
    if (typeof Notification !== "undefined" && Notification.permission === "default") {
      Notification.requestPermission().catch(() => {});
    }
    playOrderReadyChime();
    showToast("🔔 Real-time Order Ready alerts enabled!", "success");
  } else {
    showToast("🔕 Order Ready sound alerts muted.", "info");
  }
}

function updateAlertToggleUI() {
  const icon = document.getElementById("alert-toggle-icon");
  const text = document.getElementById("alert-toggle-text");
  if (icon) icon.textContent = alertsEnabled ? "🔔" : "🔕";
  if (text) text.textContent = alertsEnabled ? "Alerts On" : "Alerts Off";
}

function notifyOrderReady(order) {
  if (!order) return;
  playOrderReadyChime();
  showToast(`🔔 Token ${order.token} is READY for pickup at ${order.counterNo || "Counter"}!`, "success");
  if (alertsEnabled && typeof Notification !== "undefined" && Notification.permission === "granted") {
    try {
      new Notification(`Savitha Canteen: Token ${order.token} Ready!`, {
        body: `Collect your meal at ${order.counterNo || "Counter 1"} (${order.blockName || "Main Dining Complex"}).`,
        icon: "assets/logo.png?v=4"
      });
    } catch (e) {}
  }
}

function openCartModal() {
  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to access your cart!", "warning");
    performSwitchMode("login");
    return;
  }

  const modal = document.getElementById("cart-modal");
  const list = document.getElementById("cart-items-container") || document.getElementById("cart-items-list");
  const total = document.getElementById("cart-modal-total") || document.getElementById("bill-total");
  const nameInput = document.getElementById("order-customer-name");
  const yearInput = document.getElementById("order-customer-year");
  const phoneInput = document.getElementById("order-customer-phone");

  if (nameInput) {
    if (currentUser && currentUser.name && currentUser.name !== "Student") {
      nameInput.value = currentUser.name;
    } else if (!nameInput.value) {
      nameInput.value = currentUser && currentUser.name ? currentUser.name : "";
    }
  }
  if (yearInput && currentUser && currentUser.year) {
    const matchedOpt = Array.from(yearInput.options).find(o => o.value === currentUser.year || currentUser.year.includes(o.value));
    if (matchedOpt) {
      yearInput.value = matchedOpt.value;
    } else {
      const customOpt = document.createElement("option");
      customOpt.value = currentUser.year;
      customOpt.textContent = currentUser.year;
      yearInput.appendChild(customOpt);
      yearInput.value = currentUser.year;
    }
  }
  if (phoneInput && currentUser && currentUser.phone) {
    phoneInput.value = currentUser.phone;
  }

  if (!modal) return;

  const entries = Object.entries(cart);
  if (entries.length === 0) {
    if (list) {
      list.innerHTML = `
        <div style="text-align:center; padding:24px 12px;">
          <div style="font-size:2.4rem; margin-bottom:8px;">🛒</div>
          <div style="font-weight:800; font-size:1.05rem; color:var(--text-main);">Your Cart is Empty</div>
          <p style="color:var(--text-muted); font-size:0.85rem; margin:6px 0 16px 0;">Please select dishes from the food menu by clicking <strong>ADD +</strong>.</p>
          <button type="button" class="btn-hero-primary" onclick="closeCartModal();" style="padding:8px 18px; border-radius:999px;">
            Browse Dishes
          </button>
        </div>
      `;
    }
    const subtotalEl = document.getElementById("cart-subtotal-val");
    const discountRow = document.getElementById("cart-discount-row");
    if (subtotalEl) subtotalEl.textContent = "₹0";
    if (discountRow) discountRow.style.display = "none";
    if (total) total.textContent = "₹0";
    modal.classList.add("show");
    return;
  }

  let html = "";
  let sum = 0;

  entries.forEach(([id, qty]) => {
    const dish = DISHES.find(d => d.id === id);
    if (dish) {
      const itemCost = dish.price * qty;
      sum += itemCost;
      html += `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 0; border-bottom:1px solid var(--border); gap:8px;">
          <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:0;">
            <img src="${dish.image}" alt="${dish.name}" style="width:44px; height:44px; border-radius:8px; object-fit:cover; flex-shrink:0;" onerror="this.src='assets/hero_banner.jpg'">
            <div style="overflow:hidden;">
              <strong style="color:var(--text-main); font-size:0.92rem; display:block; white-space:nowrap; text-overflow:ellipsis; overflow:hidden;">${dish.name}</strong>
              <div style="font-size:0.78rem; color:var(--text-muted);">₹${dish.price} each</div>
            </div>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
            <!-- Student Quantity Update Button in Cart Modal -->
            <div class="cart-qty-ctrl">
              <button type="button" class="cart-qty-btn cart-qty-minus" onclick="updateDishQty('${dish.id}', -1); openCartModal();" aria-label="Decrease quantity" title="Decrease quantity">−</button>
              <span class="cart-qty-val">${qty}</span>
              <button type="button" class="cart-qty-btn cart-qty-plus" onclick="updateDishQty('${dish.id}', 1); openCartModal();" aria-label="Increase quantity" title="Increase quantity">+</button>
            </div>
            <strong style="color:var(--text-main); min-width:50px; text-align:right; font-size:0.92rem;">₹${itemCost}</strong>
            <button type="button" onclick="updateDishQty('${dish.id}', -${qty}); openCartModal();" style="background:#fee2e2; border:1px solid #fca5a5; color:#ef4444; border-radius:6px; width:26px; height:26px; display:inline-flex; align-items:center; justify-content:center; font-size:0.85rem; cursor:pointer;" aria-label="Remove item" title="Remove item">✕</button>
          </div>
        </div>
      `;
    }
  });

  let discount = 0;
  if (activeCoupon) {
    discount = activeCoupon.calc(sum);
    if (discount <= 0 && activeCoupon.minSubtotal && sum < activeCoupon.minSubtotal) {
      activeCoupon = null;
    }
  }

  const finalPayable = Math.max(0, sum - discount);

  const subtotalEl = document.getElementById("cart-subtotal-val");
  const discountRow = document.getElementById("cart-discount-row");
  const discountLabel = document.getElementById("cart-discount-label");
  const discountVal = document.getElementById("cart-discount-val");
  const badgeEl = document.getElementById("cart-active-coupon-badge");
  const couponMsg = document.getElementById("cart-coupon-msg");
  const couponInput = document.getElementById("cart-coupon-input");

  if (subtotalEl) subtotalEl.textContent = `₹${sum}`;

  if (activeCoupon && discount > 0) {
    if (discountRow) discountRow.style.display = "flex";
    if (discountLabel) discountLabel.textContent = `Coupon Discount (${activeCoupon.code})`;
    if (discountVal) discountVal.textContent = `-₹${discount}`;
    if (badgeEl) badgeEl.style.display = "inline-block";
    if (couponInput && !couponInput.value) couponInput.value = activeCoupon.code;
  } else {
    if (discountRow) discountRow.style.display = "none";
    if (badgeEl) badgeEl.style.display = "none";
    if (couponMsg && !activeCoupon) couponMsg.style.display = "none";
  }

  if (list) list.innerHTML = html;
  if (total) total.textContent = `₹${finalPayable}`;
  currentCartPayable = finalPayable;
  activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();

  updateWalletHeaderPill();
  selectPaymentChannel(selectedPaymentChannel || "upi");
  refreshRazorpayConfigBadge();

  const amtBadge = document.getElementById("cart-upi-amount-label");
  if (amtBadge) {
    amtBadge.textContent = `Pay ₹${finalPayable}`;
  }
  const pickupSummary = document.getElementById("cart-pickup-summary-text");
  if (pickupSummary) {
    const pName = (nameInput && nameInput.value.trim()) || (currentUser && currentUser.name) || "Student";
    const pPhone = (phoneInput && phoneInput.value.trim()) || (currentUser && currentUser.phone) || "";
    pickupSummary.textContent = pPhone ? `👤 Pickup: ${pName} (${pPhone})` : `👤 Pickup: ${pName}`;
  }

  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeCartModal() {
  const modal = document.getElementById("cart-modal");
  if (modal) modal.classList.remove("show");
}

function finalizeOrderAfterVerification(confirmedOrder, usedCoupon) {
  if (!confirmedOrder) return;
  const { streakKey, rewardKey } = getLoyaltyKeys();
  const currentStreak = parseInt(localStorage.getItem(streakKey) || "0", 10) + 1;
  localStorage.setItem(streakKey, String(currentStreak));

  const hitTenthMilestone = currentStreak > 0 && currentStreak % 10 === 0;
  if (usedCoupon === "FREE10") {
    localStorage.removeItem(rewardKey);
  }
  if (hitTenthMilestone) {
    localStorage.setItem(rewardKey, "true");
  }

  recordPaymentHistoryEntry(confirmedOrder);
  if (!liveOrders.some(o => o.id === confirmedOrder.id)) {
    liveOrders.unshift(confirmedOrder);
  }
  if (!myOrders.some(o => o.id === confirmedOrder.id)) {
    myOrders.unshift(confirmedOrder);
  }
  lastPlacedOrder = confirmedOrder;

  try {
    localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders));
    if (currentUser && currentUser.id) {
      localStorage.setItem(`savitha_my_orders_${currentUser.id}`, JSON.stringify(myOrders));
    }
    localStorage.setItem("savitha_student_active_order", JSON.stringify(confirmedOrder));
  } catch (e) {}

  saveUserData();
  decrementOrderInventory(confirmedOrder.items || []);

  if (usedCoupon) {
    try {
      const couponStoreKey = (currentUser && currentUser.id) ? `savitha_used_coupons_${currentUser.id}` : "savitha_used_coupons_guest";
      const used = JSON.parse(localStorage.getItem(couponStoreKey) || "{}");
      used[usedCoupon] = new Date().toDateString();
      localStorage.setItem(couponStoreKey, JSON.stringify(used));
    } catch (e) {}
  }

  if (Math.random() < 0.25 && usedCoupon !== "SAVITHA30") {
    try {
      const luckyKey = (currentUser && currentUser.id) ? `savitha_pending_lucky_coupon_${currentUser.id}` : "savitha_pending_lucky_coupon_guest";
      localStorage.setItem(luckyKey, "SAVITHA30");
      showToast("🍀 Lucky Order Bonus! You won a ₹30 campus coupon (SAVITHA30) for a future meal!", "success");
    } catch (e) {}
  }

  cart = {};
  activeCoupon = null;
  activeCheckoutIdempotencyKey = "";
  renderDishes();
  updateCartBar();
  updateMyOrdersCount();
  updateLiveOrderBadge();
  renderLiveOrders();
  renderLoyaltyStampCard();

  closeCartModal();
  openTokenModal();
  if (isBackendConnected && typeof fetchLiveOrdersFromBackend === "function") {
    fetchLiveOrdersFromBackend();
  }
  if (hitTenthMilestone) {
    openTenthRewardModal(currentStreak, confirmedOrder.token);
  }
  if (usedCoupon === "FREE10") {
    showToast(`🎉 10th ORDER FREE ITEM CLAIMED! Token: ${confirmedOrder.token}`, "success");
  } else {
    showToast(`✅ Payment PAID & Order CONFIRMED! Token: ${confirmedOrder.token}`, "success");
  }
}

async function markPendingRazorpayOrderFailed(orderId, razorpayOrderId, statusName) {
  try {
    await fetch(`${API_BASE}/api/razorpay/mark-failed`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_id: orderId || "",
        razorpay_order_id: razorpayOrderId || "",
        status: statusName || "PAYMENT_FAILED"
      })
    });
  } catch (e) {}
}

async function startRazorpayOnlineOrderCheckout({
  items, totalAmount, discountAmount, usedCoupon,
  customerName, customerYear, customerPhone, counterNo, blockName
}) {
  if (isPaymentInFlight) return;
  isPaymentInFlight = true;
  updateCheckoutSubmitBtnLabel();

  if (!activeCheckoutIdempotencyKey) {
    activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();
  }

  let createData = null;
  try {
    const res = await fetch(`${API_BASE}/api/razorpay/create-order`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idempotencyKey: activeCheckoutIdempotencyKey,
        userId: currentUser ? currentUser.id : "usr_guest",
        username: currentUser ? (currentUser.username || currentUser.id) : "guest",
        customerName,
        customerYear,
        customerPhone,
        items,
        total: totalAmount,
        coupon: usedCoupon || "",
        discount: discountAmount,
        counterNo,
        blockName
      })
    });
    const raw = await res.text();
    try { createData = raw ? JSON.parse(raw) : null; } catch (e) { createData = null; }
    if (!res.ok || !createData || createData.status !== "success") {
      const msg = (createData && (createData.error || createData.message)) || "Could not initialize Razorpay checkout on server.";
      showToast(`❌ ${msg} Order was NOT placed.`, "error");
      isPaymentInFlight = false;
      updateCheckoutSubmitBtnLabel();
      return;
    }
  } catch (err) {
    showToast("❌ Server unavailable for Razorpay checkout. Order was NOT confirmed.", "error");
    isPaymentInFlight = false;
    updateCheckoutSubmitBtnLabel();
    return;
  }

  if (createData.checkout_mode !== "live" || !createData.key_id) {
    openSwiggySandboxCheckoutModal(createData, {
      customerName,
      customerPhone,
      usedCoupon,
      blockName,
      counterNo
    });
    return;
  }

  if (typeof Razorpay !== "function") {
    await markPendingRazorpayOrderFailed(createData.order_id, createData.razorpay_order_id, "PAYMENT_FAILED");
    showToast("⚠️ Razorpay Checkout SDK failed to load. Order was NOT confirmed.", "error");
    isPaymentInFlight = false;
    updateCheckoutSubmitBtnLabel();
    return;
  }

  const options = {
    key: createData.key_id,
    amount: createData.amount_paise,
    currency: createData.currency || "INR",
    name: "Savitha Canteen",
    description: "Campus Food Order",
    order_id: createData.razorpay_order_id,
    prefill: {
      name: customerName,
      contact: customerPhone || ""
    },
    notes: {
      order_id: createData.order_id,
      delivery_location: `${blockName} • ${counterNo}`
    },
    theme: { color: "#16a34a" },
    modal: {
      ondismiss: async function () {
        await markPendingRazorpayOrderFailed(createData.order_id, createData.razorpay_order_id, "PAYMENT_CANCELLED");
        isPaymentInFlight = false;
        activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();
        updateCheckoutSubmitBtnLabel();
        showToast("⚠️ Payment cancelled. Your order was NOT confirmed.", "warning");
      }
    },
    handler: async function (rzpResponse) {
      // NEVER confirm on frontend success alone — verify cryptographic signature & send SMS OTP on backend first!
      try {
        const verifyRes = await fetch(`${API_BASE}/api/razorpay/verify`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            order_id: createData.order_id,
            razorpay_order_id: rzpResponse.razorpay_order_id,
            razorpay_payment_id: rzpResponse.razorpay_payment_id,
            razorpay_signature: rzpResponse.razorpay_signature
          })
        });
        const verifyRaw = await verifyRes.text();
        let verifyData = null;
        try { verifyData = verifyRaw ? JSON.parse(verifyRaw) : null; } catch (e) { verifyData = null; }

        if (!verifyRes.ok || !verifyData || (verifyData.status !== "otp_sent" && verifyData.verified !== true)) {
          const errMsg = (verifyData && verifyData.error) || "Payment verification failed";
          showToast(`❌ ${errMsg}. Order was NOT confirmed.`, "error");
          isPaymentInFlight = false;
          updateCheckoutSubmitBtnLabel();
          return;
        }

        if (verifyData.verified === true && verifyData.payment_status === "PAID" && verifyData.order_status === "CONFIRMED" && verifyData.order) {
          isPaymentInFlight = false;
          updateCheckoutSubmitBtnLabel();
          finalizeOrderAfterVerification(verifyData.order, usedCoupon);
          return;
        }

        // Gateway payment verified and SMS OTP dispatched -> prompt student for 4-digit SMS OTP
        openSwiggySandboxCheckoutModal(Object.assign({}, createData, {
          gateway_verified: true,
          masked_phone: verifyData.masked_phone || createData.masked_phone
        }), {
          customerName,
          customerPhone,
          usedCoupon,
          blockName,
          counterNo,
          openStep2Directly: true,
          otpSentMessage: verifyData.message || `Payment verified! Enter the 4-digit OTP sent via SMS to ${verifyData.masked_phone || "your registered mobile number"}.`,
          cooldownSeconds: Number(verifyData.cooldown_seconds || 30),
          resendsRemaining: verifyData.resends_remaining
        });
        showToast(`📲 4-digit OTP sent via SMS to ${verifyData.masked_phone || "your registered mobile number"}.`, "success");
      } catch (err) {
        isPaymentInFlight = false;
        updateCheckoutSubmitBtnLabel();
        showToast("❌ Payment verification request failed. Order was NOT confirmed.", "error");
      }
    }
  };

  try {
    const rzp = new Razorpay(options);
    rzp.on("payment.failed", async function () {
      await markPendingRazorpayOrderFailed(createData.order_id, createData.razorpay_order_id, "PAYMENT_FAILED");
      isPaymentInFlight = false;
      activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();
      updateCheckoutSubmitBtnLabel();
      showToast("❌ Razorpay payment failed. Order was NOT confirmed.", "error");
    });
    rzp.open();
  } catch (err) {
    await markPendingRazorpayOrderFailed(createData.order_id, createData.razorpay_order_id, "PAYMENT_FAILED");
    isPaymentInFlight = false;
    updateCheckoutSubmitBtnLabel();
    showToast("❌ Could not open Razorpay Checkout.", "error");
  }
}

let pendingSandboxCheckout = null;
let selectedSandboxMethod = "PhonePe UPI";
let activeSwiggyPayTab = "upi";
let selectedSandboxUpiApp = "phonepe";
let swiggyUpiTimerId = null;

const UPI_APP_META = {
  phonepe: { shortName: "PhonePe", title: "Scan with PhonePe", btn: "Open PhonePe App", color: "#5f259f", scheme: "phonepe://pay?" },
  gpay: { shortName: "Google Pay", title: "Scan with Google Pay", btn: "Open Google Pay App", color: "#1a73e8", scheme: "tez://upi/pay?" },
  paytm: { shortName: "Paytm", title: "Scan with Paytm", btn: "Open Paytm App", color: "#00baf2", scheme: "paytmmp://pay?" },
  qr: { shortName: "UPI QR", title: "Scan with any UPI App", btn: "Open UPI App", color: "#16a34a", scheme: "upi://pay?" }
};

function stopSwiggyUpiCountdown() {
  if (swiggyUpiTimerId) {
    clearInterval(swiggyUpiTimerId);
    swiggyUpiTimerId = null;
  }
}

function startSwiggyUpiCountdown(seconds = 300) {
  stopSwiggyUpiCountdown();
  let remaining = seconds;
  const timerEl = document.getElementById("sbx-upi-timer");
  const render = () => {
    if (!timerEl) return;
    const m = String(Math.floor(remaining / 60)).padStart(2, "0");
    const s = String(remaining % 60).padStart(2, "0");
    timerEl.textContent = `⏳ ${m}:${s}`;
  };
  render();
  swiggyUpiTimerId = setInterval(() => {
    remaining -= 1;
    if (remaining <= 0) {
      stopSwiggyUpiCountdown();
      if (timerEl) timerEl.textContent = "⏳ Expired";
      return;
    }
    render();
  }, 1000);
}

function updateSwiggyPrimaryPayButtonLabel() {
  const launchBtn = document.getElementById("sbx-pay-launch-btn");
  if (!launchBtn || !pendingSandboxCheckout) return;
  const rupees = pendingSandboxCheckout.amount_rupees;
  if (activeSwiggyPayTab === "upi") {
    const meta = UPI_APP_META[selectedSandboxUpiApp] || UPI_APP_META.phonepe;
    launchBtn.textContent = `Pay ₹${rupees} via ${meta.shortName} →`;
    launchBtn.style.background = `linear-gradient(135deg, ${meta.color}, #15803d)`;
  } else {
    launchBtn.textContent = `📱 Switch to UPI (PhonePe / GPay) to Pay ₹${rupees}`;
    launchBtn.style.background = "linear-gradient(135deg,#4f46e5,#4338ca)";
  }
}

function switchSwiggyPayTab(tabName) {
  activeSwiggyPayTab = tabName || "upi";
  const tabs = ["upi", "card", "netbanking"];
  tabs.forEach(t => {
    const tabBtn = document.getElementById(`sbx-tab-${t}`);
    const panel = document.getElementById(`sbx-panel-${t}`);
    if (tabBtn) tabBtn.classList.toggle("active", t === activeSwiggyPayTab);
    if (panel) panel.style.display = t === activeSwiggyPayTab ? "block" : "none";
  });

  if (activeSwiggyPayTab === "card") {
    selectedSandboxMethod = "Card (Visa/Mastercard)";
  } else if (activeSwiggyPayTab === "netbanking") {
    const activeBank = document.querySelector("#sbx-panel-netbanking [data-sbx-bank].active");
    selectedSandboxMethod = (activeBank && activeBank.getAttribute("data-sbx-bank")) || "NetBanking (SBI)";
  } else {
    const activeUpi = document.querySelector("#sbx-method-grid [data-sbx-method].active");
    selectedSandboxMethod = (activeUpi && activeUpi.getAttribute("data-sbx-method")) || "PhonePe UPI";
  }
  updateSwiggyPrimaryPayButtonLabel();
}

function updateSwiggyUpiAppCard() {
  const meta = UPI_APP_META[selectedSandboxUpiApp] || UPI_APP_META.phonepe;
  const titleEl = document.getElementById("sbx-upi-app-title");
  const launchBtn = document.getElementById("sbx-launch-upi-btn");
  const qrImg = document.getElementById("sbx-upi-qr-img");
  const amt = pendingSandboxCheckout ? pendingSandboxCheckout.amount_rupees : 0;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");

  if (titleEl) titleEl.textContent = meta.title.replace("{amt}", amt);
  if (launchBtn) {
    launchBtn.textContent = meta.btn;
    launchBtn.style.color = meta.color;
    launchBtn.style.background = "transparent";
    launchBtn.style.display = isMobile ? "inline-block" : "none";
  }
  if (qrImg && pendingSandboxCheckout) {
    if (pendingSandboxCheckout.qr_image_url) {
      qrImg.src = pendingSandboxCheckout.qr_image_url;
    } else if (pendingSandboxCheckout.qr_data) {
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(pendingSandboxCheckout.qr_data)}`;
    } else {
      const tokenNote = pendingSandboxCheckout.token ? ` Order ${pendingSandboxCheckout.token}` : "";
      const params = `pa=9353249954@ptaxis&pn=${encodeURIComponent("Parinitha S")}&am=${Number(pendingSandboxCheckout.amount_rupees || 0).toFixed(2)}&cu=INR&tn=${encodeURIComponent("Savitha Canteen" + tokenNote)}`;
      const upiUri = `upi://pay?${params}`;
      qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(upiUri)}`;
    }
  }
}

function launchSelectedUpiApp(silentDesktop = false) {
  if (!pendingSandboxCheckout) return;
  const meta = UPI_APP_META[selectedSandboxUpiApp] || UPI_APP_META.phonepe;
  const rupees = Number(pendingSandboxCheckout.amount_rupees || 0);
  const gwQrData = String(pendingSandboxCheckout.qr_data || "").trim();
  let deepUrl = "";
  if (gwQrData.startsWith("upi://") || gwQrData.startsWith("phonepe://") || gwQrData.startsWith("tez://") || gwQrData.startsWith("paytmmp://")) {
    deepUrl = gwQrData;
  } else {
    const tokenNote = pendingSandboxCheckout.token ? ` Order ${pendingSandboxCheckout.token}` : "";
    const params = `pa=9353249954@ptaxis&pn=${encodeURIComponent("Parinitha S")}&am=${rupees.toFixed(2)}&cu=INR&tn=${encodeURIComponent("Savitha Canteen" + tokenNote)}`;
    deepUrl = `${meta.scheme}${params}`;
  }

  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (isMobile) {
    window.location.href = deepUrl;
    showToast(`📱 Opening ${meta.shortName} for ₹${rupees}... Complete payment to get OTP!`, "info");
  } else if (!silentDesktop) {
    showToast(`📷 Scan the ₹${rupees} QR with ${meta.shortName} on your mobile phone.`, "info");
  }
}

function handleSwiggyPrimaryPayClick() {
  if (!pendingSandboxCheckout) return;
  if (activeSwiggyPayTab !== "upi") {
    switchSwiggyPayTab("upi");
    showToast("📱 Pay via PhonePe, Google Pay, or Paytm UPI so your order can be verified!", "info");
    return;
  }
  const step1 = document.getElementById("sbx-step-select");
  const step2 = document.getElementById("sbx-step-upi-pay");
  if (step1) step1.style.display = "none";
  if (step2) step2.style.display = "block";

  updateSwiggyUpiAppCard();
  startSwiggyUpiCountdown(300);

  const meta = UPI_APP_META[selectedSandboxUpiApp] || UPI_APP_META.phonepe;
  const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || "");
  if (isMobile) {
    launchSelectedUpiApp(true);
  } else {
    showToast(`📷 Scan the ₹${pendingSandboxCheckout.amount_rupees} QR with ${meta.shortName} on your mobile.`, "info");
  }
  startCheckoutGatewayPoller();
}

function backToSwiggyMethodSelect() {
  stopSwiggyUpiCountdown();
  stopCheckoutGatewayPoller();
  const step1 = document.getElementById("sbx-step-select");
  const step2 = document.getElementById("sbx-step-upi-pay");
  if (step2) step2.style.display = "none";
  if (step1) step1.style.display = "block";
}

function selectSwiggyPayOption(methodName, btnEl, appKey = "phonepe") {
  selectedSandboxMethod = methodName || "PhonePe UPI";
  selectedSandboxUpiApp = typeof appKey === "string" ? appKey : (appKey ? "qr" : "phonepe");
  const grid = document.getElementById("sbx-method-grid");
  if (grid) {
    grid.querySelectorAll("[data-sbx-method]").forEach(btn => btn.classList.remove("active"));
  }
  if (btnEl) {
    btnEl.classList.add("active");
  }
  updateSwiggyPrimaryPayButtonLabel();
  updateSwiggyUpiAppCard();
}

function selectSwiggyBankOption(bankName, btnEl) {
  selectedSandboxMethod = bankName || "NetBanking (SBI)";
  const panel = document.getElementById("sbx-panel-netbanking");
  if (panel) {
    panel.querySelectorAll("[data-sbx-bank]").forEach(btn => btn.classList.remove("active"));
  }
  if (btnEl) btnEl.classList.add("active");
  updateSwiggyPrimaryPayButtonLabel();
}

let checkoutOtpCooldownTimer = null;
let checkoutGatewayPollerId = null;

function stopCheckoutOtpCooldown() {
  if (checkoutOtpCooldownTimer) {
    clearInterval(checkoutOtpCooldownTimer);
    checkoutOtpCooldownTimer = null;
  }
}

function stopCheckoutGatewayPoller() {
  if (checkoutGatewayPollerId) {
    clearInterval(checkoutGatewayPollerId);
    checkoutGatewayPollerId = null;
  }
}

async function pollGatewayVerificationOnce() {
  if (!pendingSandboxCheckout || !pendingSandboxCheckout.order_id || pendingSandboxCheckout.gateway_verified) {
    stopCheckoutGatewayPoller();
    return;
  }
  const otpStatusNote = document.getElementById("sbx-otp-status-note");
  const tokenEl = document.getElementById("sbx-order-token-tag");
  const otpInput = document.getElementById("sbx-otp-input");
  try {
    const res = await fetch(`${API_BASE}/api/payments/check-and-send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id: pendingSandboxCheckout.order_id, auto_poll: true })
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }

    if (res.status === 503) {
      stopCheckoutGatewayPoller();
      if (otpStatusNote && data && data.error) {
        otpStatusNote.style.color = "#b45309";
        otpStatusNote.textContent = data.error;
      }
      return;
    }

    if (res.ok && data && data.status === "otp_sent") {
      pendingSandboxCheckout.gateway_verified = true;
      stopCheckoutGatewayPoller();
      if (tokenEl) tokenEl.textContent = "OTP Sent";
      if (otpStatusNote) {
        otpStatusNote.style.color = "#15803d";
        otpStatusNote.textContent = data.message || `Payment verified! 4-digit OTP sent to ${data.masked_phone || "your registered mobile number"} via SMS (valid 5 mins).`;
      }
      startSwiggyUpiCountdown(Number(data.expires_in_seconds || 300));
      if (Number(data.cooldown_seconds || 0) > 0 || data.resends_remaining !== undefined) {
        startCheckoutOtpCooldown(Number(data.cooldown_seconds || 0), data.resends_remaining);
      }
      if (!data.already_dispatched) {
        showToast(`📩 Payment verified! 4-digit OTP sent via SMS to ${data.masked_phone || "your mobile"}.`, "success");
      }
      if (otpInput) otpInput.focus();
    }
  } catch (e) {}
}

function startCheckoutGatewayPoller() {
  stopCheckoutGatewayPoller();
  if (!pendingSandboxCheckout) return;
  if (!pendingSandboxCheckout.gateway_configured || !pendingSandboxCheckout.sms_gateway_configured) {
    return;
  }
  if (pendingSandboxCheckout.gateway_verified) return;
  const otpStatusNote = document.getElementById("sbx-otp-status-note");
  if (otpStatusNote) {
    otpStatusNote.style.color = "#1d4ed8";
    otpStatusNote.textContent = "Waiting for PhonePe / UPI gateway verification... Once paid, a 4-digit OTP will be sent automatically via SMS.";
  }
  checkoutGatewayPollerId = setInterval(pollGatewayVerificationOnce, 3000);
}

function startCheckoutOtpCooldown(seconds = 30, resendsRemaining = null) {
  stopCheckoutOtpCooldown();
  const btn = document.getElementById("sbx-resend-otp-btn");
  if (!btn) return;
  let remaining = Math.max(0, Number(seconds || 0));
  const suffix = resendsRemaining !== null && resendsRemaining !== undefined ? ` (${resendsRemaining})` : "";
  const render = () => {
    if (!btn) return;
    if (resendsRemaining !== null && Number(resendsRemaining) <= 0) {
      btn.disabled = true;
      btn.textContent = "Resend Limit Reached";
      stopCheckoutOtpCooldown();
      return;
    }
    if (remaining > 0) {
      btn.disabled = true;
      btn.textContent = `⏳ Wait ${remaining}s`;
    } else {
      btn.disabled = false;
      btn.textContent = `📲 Send / Resend OTP${suffix}`;
      stopCheckoutOtpCooldown();
    }
  };
  render();
  if (remaining > 0) {
    checkoutOtpCooldownTimer = setInterval(() => {
      remaining -= 1;
      render();
    }, 1000);
  }
}

function openSwiggySandboxCheckoutModal(createData, meta = {}) {
  const rupees = Math.round((Number(createData.amount_paise) || 0) / 100);
  pendingSandboxCheckout = {
    order_id: createData.order_id,
    razorpay_order_id: createData.razorpay_order_id || "",
    gateway_qr_id: createData.gateway_qr_id || "",
    qr_image_url: createData.qr_image_url || "",
    qr_data: createData.qr_data || "",
    gateway_provider: createData.gateway_provider || "unconfigured",
    token: createData.token || "",
    amount_rupees: rupees,
    usedCoupon: meta.usedCoupon || "",
    gateway_configured: Boolean(createData.gateway_configured),
    sms_gateway_configured: Boolean(createData.sms_gateway_configured),
    gateway_verified: Boolean(createData.gateway_verified),
    masked_phone: createData.masked_phone || ""
  };
  selectedSandboxMethod = "PhonePe UPI";
  selectedSandboxUpiApp = "phonepe";

  const modal = document.getElementById("swiggy-checkout-modal");
  if (!modal) {
    isPaymentInFlight = false;
    updateCheckoutSubmitBtnLabel();
    showToast("❌ Checkout sheet unavailable. Order was NOT confirmed.", "error");
    return;
  }

  closeCartModal();
  backToSwiggyMethodSelect();
  stopCheckoutOtpCooldown();
  stopCheckoutGatewayPoller();

  const amtEl = document.getElementById("sbx-pay-amount");
  const tokenEl = document.getElementById("sbx-order-token-tag");
  const summaryEl = document.getElementById("sbx-customer-summary");
  const confirmBtn = document.getElementById("sbx-confirm-pay-btn");
  const failBtn = document.getElementById("sbx-fail-pay-btn");
  const cancelBtn = document.getElementById("sbx-cancel-pay-btn");
  const upiInput = document.getElementById("sbx-upi-id-input");
  const otpInput = document.getElementById("sbx-otp-input");
  const backMethodBtn = document.getElementById("sbx-back-method-btn");
  const otpStatusNote = document.getElementById("sbx-otp-status-note");
  const resendBtn = document.getElementById("sbx-resend-otp-btn");

  if (amtEl) amtEl.textContent = `₹${rupees}`;
  if (tokenEl) tokenEl.textContent = pendingSandboxCheckout.gateway_verified ? "OTP Pending" : "Unpaid";
  if (upiInput) upiInput.value = "";
  if (otpInput) {
    otpInput.value = "";
    otpInput.style.borderColor = "#cbd5e1";
  }
  if (resendBtn) {
    resendBtn.disabled = false;
    resendBtn.textContent = "📲 Send / Resend OTP";
  }
  if (otpStatusNote) {
    if (meta.otpSentMessage) {
      otpStatusNote.style.color = "#15803d";
      otpStatusNote.textContent = meta.otpSentMessage;
    } else if (!pendingSandboxCheckout.gateway_configured || !pendingSandboxCheckout.sms_gateway_configured) {
      otpStatusNote.style.color = "#b45309";
      otpStatusNote.textContent = "Server setup required: configure PhonePe PG or Razorpay Dynamic QR keys + Fast2SMS/Twilio SMS keys in .env to auto-verify QR payments and send SMS OTP.";
    } else {
      otpStatusNote.style.color = "#1d4ed8";
      otpStatusNote.textContent = "Scan & pay the exact amount via PhonePe QR. Verification & 4-digit SMS OTP delivery happen automatically.";
    }
  }
  if (backMethodBtn) backMethodBtn.disabled = false;
  if (summaryEl) {
    const itemsLabel = Array.isArray(createData.items) && createData.items.length
      ? createData.items.map(it => `${it.qty || 1}× ${it.name}`).join(", ")
      : "Canteen Order";
    summaryEl.textContent = `${itemsLabel} • ${meta.counterNo || "Counter 1"}`;
  }
  if (confirmBtn) {
    confirmBtn.disabled = false;
    confirmBtn.textContent = "✅ Confirm Payment";
  }
  if (failBtn) failBtn.disabled = false;
  if (cancelBtn) cancelBtn.disabled = false;

  switchSwiggyPayTab("upi");
  const firstMethodBtn = modal.querySelector('[data-sbx-method="PhonePe UPI"]');
  selectSwiggyPayOption("PhonePe UPI", firstMethodBtn, "phonepe");

  if (meta.openStep2Directly) {
    const step1 = document.getElementById("sbx-step-select");
    const step2 = document.getElementById("sbx-step-upi-pay");
    if (step1) step1.style.display = "none";
    if (step2) step2.style.display = "block";
    updateSwiggyUpiAppCard();
    startSwiggyUpiCountdown(300);
    if (meta.cooldownSeconds) {
      startCheckoutOtpCooldown(meta.cooldownSeconds, meta.resendsRemaining);
    }
    startCheckoutGatewayPoller();
  }

  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeSwiggyCheckoutModal() {
  stopSwiggyUpiCountdown();
  stopCheckoutOtpCooldown();
  stopCheckoutGatewayPoller();
  const modal = document.getElementById("swiggy-checkout-modal");
  if (modal) modal.classList.remove("show");
}

async function requestOrResendCheckoutOtp() {
  if (!pendingSandboxCheckout || !pendingSandboxCheckout.order_id) return;
  const resendBtn = document.getElementById("sbx-resend-otp-btn");
  const otpStatusNote = document.getElementById("sbx-otp-status-note");

  if (resendBtn) {
    resendBtn.disabled = true;
    resendBtn.textContent = "Checking...";
  }

  try {
    const res = await fetch(`${API_BASE}/api/payments/check-and-send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ order_id: pendingSandboxCheckout.order_id })
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }

    if (!res.ok || !data || data.status !== "otp_sent") {
      const errMsg = (data && data.error) || "Payment not verified by gateway yet.";
      if (otpStatusNote) {
        otpStatusNote.style.color = "#dc2626";
        otpStatusNote.textContent = errMsg;
      }
      showToast(`⚠️ ${errMsg}`, "warning");
      if (data && data.retry_after_seconds) {
        startCheckoutOtpCooldown(Number(data.retry_after_seconds), data.resends_remaining);
      } else if (resendBtn) {
        resendBtn.disabled = false;
        resendBtn.textContent = "📲 Send / Resend OTP";
      }
      return;
    }

    pendingSandboxCheckout.gateway_verified = true;
    stopCheckoutGatewayPoller();
    const tokenEl = document.getElementById("sbx-order-token-tag");
    if (tokenEl) tokenEl.textContent = "OTP Sent";
    if (otpStatusNote) {
      otpStatusNote.style.color = "#15803d";
      otpStatusNote.textContent = data.message || `4-digit OTP sent to ${data.masked_phone || "your registered mobile number"} via SMS. Valid for 5 minutes.`;
    }
    startSwiggyUpiCountdown(Number(data.expires_in_seconds || 300));
    startCheckoutOtpCooldown(Number(data.cooldown_seconds || 30), data.resends_remaining);
    showToast(`📩 4-digit OTP sent to ${data.masked_phone || "your registered mobile"} via SMS!`, "success");
    const otpInput = document.getElementById("sbx-otp-input");
    if (otpInput) otpInput.focus();
  } catch (err) {
    if (otpStatusNote) {
      otpStatusNote.style.color = "#dc2626";
      otpStatusNote.textContent = "Server unavailable while checking payment status.";
    }
    if (resendBtn) {
      resendBtn.disabled = false;
      resendBtn.textContent = "📲 Send / Resend OTP";
    }
  }
}

async function confirmCheckoutWithSmsOtp() {
  if (!pendingSandboxCheckout) return;
  const currentPending = pendingSandboxCheckout;
  const confirmBtn = document.getElementById("sbx-confirm-pay-btn");
  const failBtn = document.getElementById("sbx-fail-pay-btn");
  const cancelBtn = document.getElementById("sbx-cancel-pay-btn");
  const backMethodBtn = document.getElementById("sbx-back-method-btn");
  const otpInput = document.getElementById("sbx-otp-input");
  const otpStatusNote = document.getElementById("sbx-otp-status-note");

  const otpVal = ((otpInput || {}).value || "").replace(/\D/g, "").trim();
  if (!/^\d{4}$/.test(otpVal)) {
    if (otpInput) {
      otpInput.style.borderColor = "#ef4444";
      otpInput.focus();
    }
    if (otpStatusNote) {
      otpStatusNote.style.color = "#dc2626";
      otpStatusNote.textContent = "Enter the 4-digit OTP received on your registered mobile number.";
    }
    showToast("⚠️ Enter the 4-digit OTP received on your mobile.", "warning");
    return;
  }

  if (confirmBtn) {
    confirmBtn.disabled = true;
    confirmBtn.textContent = "⏳ Verifying OTP...";
  }
  if (failBtn) failBtn.disabled = true;
  if (cancelBtn) cancelBtn.disabled = true;
  if (backMethodBtn) backMethodBtn.disabled = true;

  try {
    const res = await fetch(`${API_BASE}/api/payments/confirm-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        order_id: currentPending.order_id,
        otp: otpVal
      })
    });
    const raw = await res.text();
    let data = null;
    try { data = raw ? JSON.parse(raw) : null; } catch (e) { data = null; }

    if (!res.ok || !data || data.verified !== true ||
        data.payment_status !== "PAID" || data.order_status !== "CONFIRMED" || !data.order) {
      const errMsg = (data && data.error) || "Invalid OTP. Please try again.";
      if (otpInput) {
        otpInput.style.borderColor = "#ef4444";
        otpInput.focus();
      }
      if (otpStatusNote) {
        otpStatusNote.style.color = "#dc2626";
        otpStatusNote.textContent = errMsg;
      }
      showToast(`❌ ${errMsg}`, "error");
      if (confirmBtn) {
        confirmBtn.disabled = false;
        confirmBtn.textContent = "✅ Confirm Payment";
      }
      if (failBtn) failBtn.disabled = false;
      if (cancelBtn) cancelBtn.disabled = false;
      if (backMethodBtn) backMethodBtn.disabled = false;
      return;
    }

    if (otpInput) otpInput.value = "";
    pendingSandboxCheckout = null;
    closeSwiggyCheckoutModal();
    isPaymentInFlight = false;
    updateCheckoutSubmitBtnLabel();
    finalizeOrderAfterVerification(data.order, currentPending.usedCoupon);
  } catch (err) {
    showToast("❌ Server verification request failed. Order was NOT confirmed.", "error");
    if (confirmBtn) {
      confirmBtn.disabled = false;
      confirmBtn.textContent = "✅ Confirm Payment";
    }
    if (failBtn) failBtn.disabled = false;
    if (cancelBtn) cancelBtn.disabled = false;
    if (backMethodBtn) backMethodBtn.disabled = false;
  }
}

async function failSwiggySandboxPayment() {
  const currentPending = pendingSandboxCheckout;
  pendingSandboxCheckout = null;
  closeSwiggyCheckoutModal();
  if (currentPending) {
    await markPendingRazorpayOrderFailed(currentPending.order_id, currentPending.razorpay_order_id, "PAYMENT_FAILED");
  }
  isPaymentInFlight = false;
  activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();
  updateCheckoutSubmitBtnLabel();
  showToast("❌ Payment failed. Order was NOT confirmed.", "error");
  openCartModal();
}

async function cancelSwiggyCheckoutModal() {
  const currentPending = pendingSandboxCheckout;
  pendingSandboxCheckout = null;
  closeSwiggyCheckoutModal();
  if (currentPending) {
    await markPendingRazorpayOrderFailed(currentPending.order_id, currentPending.razorpay_order_id, "PAYMENT_CANCELLED");
  }
  isPaymentInFlight = false;
  activeCheckoutIdempotencyKey = generateCheckoutIdempotencyKey();
  updateCheckoutSubmitBtnLabel();
  showToast("⚠️ Payment cancelled. Order remains unconfirmed.", "warning");
  openCartModal();
}

async function placeOrderAndGenerateToken() {
  const entries = Object.entries(cart);
  if (entries.length === 0) {
    showToast("Your cart is empty! Please add dishes first.", "warning");
    return;
  }

  const nameInput = document.getElementById("order-customer-name");
  const yearInput = document.getElementById("order-customer-year");
  const phoneInput = document.getElementById("order-customer-phone");

  let customerName = (nameInput && nameInput.value.trim()) 
    ? nameInput.value.trim() 
    : (currentUser && currentUser.name ? currentUser.name.trim() : "");

  if (!customerName || customerName.toLowerCase() === "student") {
    try {
      const saved = JSON.parse(localStorage.getItem("savitha_user") || "{}");
      if (saved && saved.name) customerName = saved.name.trim();
    } catch (e) {}
  }
  if (!customerName) customerName = "Student";

  const customerYear = (yearInput && yearInput.value)
    ? yearInput.value
    : (currentUser && currentUser.year ? currentUser.year : "1st Year");

  const customerPhone = (phoneInput && phoneInput.value.trim())
    ? phoneInput.value.trim()
    : (currentUser && currentUser.phone ? currentUser.phone : "");

  let totalAmount = 0;
  const items = entries.map(([id, qty]) => {
    const dish = DISHES.find(d => d.id === id);
    const price = dish ? dish.price : 50;
    totalAmount += price * qty;
    return {
      dishId: id,
      name: dish ? dish.name : id,
      qty: qty,
      price: price
    };
  });

  let discountAmount = 0;
  if (activeCoupon) {
    discountAmount = activeCoupon.calc(totalAmount);
    totalAmount = Math.max(0, totalAmount - discountAmount);
  }

  const counterNo = assignCounterForItems(items);
  const blockName = selectedCampusBlock || "Main Dining Complex";
  const usedCoupon = activeCoupon ? activeCoupon.code : null;

  // Online orders MUST go through Razorpay server-side creation & HMAC verification!
  if (selectedPaymentChannel === "upi" && totalAmount > 0) {
    await startRazorpayOnlineOrderCheckout({
      items,
      totalAmount,
      discountAmount,
      usedCoupon,
      customerName,
      customerYear,
      customerPhone,
      counterNo,
      blockName
    });
    return;
  }

  // Manual counter payment (Pay at Counter) or 100%-discounted ₹0 order
  closeCartModal();

  const chosenPayment = selectedManualSubMethod || "Pay at Counter";
  const paymentChannel = "Manual Pay";

  if (chosenPayment === "Meal Credit" && totalAmount > 0) {
    const wallet = getUserWallet();
    if (wallet.balance < totalAmount) {
      showToast(`💳 Insufficient Meal Credit (₹${wallet.balance}). Switch to Razorpay Online or Pay at Counter!`, "warning");
      openCartModal();
      return;
    }
  }

  const letters = ["A", "B", "C", "D"];
  const randomLetter = letters[Math.floor(Math.random() * letters.length)];
  const randomNum = Math.floor(10 + Math.random() * 89);
  const token = `#${randomLetter}-${randomNum}`;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (chosenPayment === "Meal Credit" && totalAmount > 0) {
    deductUserWallet(totalAmount, token, `${items.map(i => i.name).slice(0, 2).join(", ")} (${token})`);
  }

  const paymentStatus = chosenPayment === "Meal Credit" ? "PAID" : "Pay at Counter";
  const totalQty = items.reduce((sum, it) => sum + (it.qty || 1), 0);
  const prepMinutes = Math.min(25, Math.max(8, 8 + Math.floor(totalQty * 2)));
  const arrivalDate = new Date(now.getTime() + prepMinutes * 60000);
  const arrivalTimeStr = arrivalDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const newOrder = {
    id: "ord_" + Date.now(),
    token: token,
    userId: currentUser ? currentUser.id : "usr_guest",
    user_id: currentUser ? currentUser.id : "usr_guest",
    username: currentUser ? (currentUser.username || currentUser.id) : "guest",
    customer: customerName,
    customerName: customerName,
    customer_name: customerName,
    customerYear: customerYear,
    customer_year: customerYear,
    customerPhone: customerPhone,
    customer_phone: customerPhone,
    items: items,
    total: totalAmount,
    coupon: usedCoupon,
    discount: discountAmount,
    paymentMethod: chosenPayment,
    paymentStatus: paymentStatus,
    paymentChannel: paymentChannel,
    upiRef: "",
    counterNo: counterNo,
    blockName: blockName,
    orderSource: "Online",
    dishRatings: {},
    time: timeStr,
    timestamp: Date.now(),
    status: totalAmount === 0 ? "CONFIRMED" : "Cooking",
    prepTime: `${prepMinutes - 2}-${prepMinutes + 2} mins`,
    arrivalTime: arrivalTimeStr,
    arrival_time: arrivalTimeStr,
    arrivalMinutes: prepMinutes,
    arrival_minutes: prepMinutes
  };

  try {
    const res = await fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOrder)
    });
    if (res && res.ok) {
      isBackendConnected = true;
    }
  } catch (e) {}

  finalizeOrderAfterVerification(newOrder, usedCoupon);
}

function formatPhoneDigitsForOtp(rawPhone) {
  let digits = String(rawPhone || "").replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  if (digits.length === 10) {
    digits = "91" + digits;
  }
  return digits;
}

function openTokenModal() {
  const modal = document.getElementById("token-modal");
  if (!modal) return;

  const target = lastPlacedOrder || (myOrders.length > 0 ? myOrders[0] : null);
  if (target) {
    const tokenDisplay = document.getElementById("token-number") || document.getElementById("token-number-display");
    const totalDisplay = document.getElementById("token-total-paid") || document.getElementById("token-total-amount");
    const itemsList = document.getElementById("token-items-list");
    const orderMsg = document.getElementById("token-order-message");
    const orderIdLine = document.getElementById("token-order-id-line");

    if (tokenDisplay) tokenDisplay.textContent = target.token;
    if (totalDisplay) totalDisplay.textContent = `₹${target.total}`;
    if (orderIdLine) orderIdLine.textContent = `Order ID: ${target.id || "—"}`;
    const confirmedBadge = document.getElementById("token-confirmed-badge");
    const confirmedTitle = document.getElementById("token-confirmed-title");
    const payChip = document.getElementById("token-payment-id-chip");
    const isPaid = String(target.paymentStatus || "").toUpperCase() === "PAID";
    if (confirmedBadge) {
      confirmedBadge.textContent = isPaid
        ? "PAYMENT SUCCESSFUL • ORDER CONFIRMED"
        : "ORDER PLACED • PAY AT COUNTER";
    }
    if (confirmedTitle) {
      confirmedTitle.textContent = isPaid ? "Order Confirmed!" : "Order Placed!";
    }
    if (payChip) {
      if (target.razorpayPaymentId || target.upiRef) {
        payChip.style.display = "block";
        payChip.textContent = `✓ ${target.paymentMethod || "Online"} • Ref: ${target.razorpayPaymentId || target.upiRef}`;
      } else {
        payChip.style.display = "none";
      }
    }
    if (orderMsg) {
      orderMsg.textContent = isPaid
        ? "Payment Successful! Order Confirmed — show your pickup token at the counter."
        : `${target.customer || target.customerName || "Student"} • ${target.paymentMethod || "Pay at Counter"} • Preparing fresh now`;
    }

    const counterBadge = document.getElementById("token-counter-badge");
    if (counterBadge) {
      counterBadge.textContent = `📍 ${target.blockName || selectedCampusBlock} • ${target.counterNo || "Counter 1"}`;
    }
    const timelineBox = document.getElementById("token-timeline-box");
    if (timelineBox) {
      timelineBox.innerHTML = renderOrderTimeline(target.status);
    }

    const arrivalTimeEl = document.getElementById("token-arrival-time");
    const arrivalCountdownEl = document.getElementById("token-arrival-countdown");
    if (arrivalTimeEl) {
      arrivalTimeEl.textContent = target.arrivalMinutes ? `~${target.arrivalMinutes} mins` : "~10 mins";
    }
    if (arrivalCountdownEl) {
      arrivalCountdownEl.textContent = target.arrivalMinutes ? `~${target.arrivalMinutes} mins` : "~10 mins";
    }

    if (itemsList && target.items) {
      itemsList.innerHTML = target.items.map(i => `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:3px 0;">
          <span>${i.qty}x ${escapeHtml(i.name)}</span>
          <span style="font-weight:700;">₹${i.price * i.qty}</span>
        </div>
      `).join('');
    }
  }

  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeTokenModal() {
  const modal = document.getElementById("token-modal");
  if (modal) modal.classList.remove("show");
}

function cancelCurrentTokenOrder() {
  if (lastPlacedOrder) {
    cancelOrder(lastPlacedOrder.id);
  } else if (myOrders.length > 0) {
    cancelOrder(myOrders[0].id);
  } else {
    showToast("No active order to cancel.", "info");
  }
}

function updateActiveOrderBanner() {
  const banner = document.getElementById("active-order-banner");
  if (banner) banner.style.display = "none";
}

// =========================================================================
// 5. MY ORDERS SYSTEM (PROMINENT AT TOP OF STUDENT MENU)
// =========================================================================
function isOrderDeliveredOrClosed(ord) {
  if (!ord) return true;
  const s = String(ord.status || "").toLowerCase();
  const ps = String(ord.paymentStatus || "").toLowerCase();
  if (
    s.includes("payment_pending") || s.includes("payment_failed") || s.includes("payment_cancelled") ||
    ps.includes("payment_pending") || ps.includes("payment_failed") || ps.includes("payment_cancelled")
  ) {
    return true;
  }
  return (
    s.includes("picked") ||
    s.includes("handed") ||
    s.includes("deliver") ||
    s.includes("collect") ||
    s.includes("complet") ||
    s.includes("cancel") ||
    s.includes("clear")
  );
}

function isReadyOrder(ord) {
  if (!ord || isOrderDeliveredOrClosed(ord)) return false;
  return String(ord.status || "").toLowerCase().includes("ready");
}

function isPrepOrder(ord) {
  if (!ord || isOrderDeliveredOrClosed(ord)) return false;
  return !isReadyOrder(ord);
}

function openMyOrdersModal() {
  const modal = document.getElementById("my-orders-modal");
  if (!modal) return;
  renderMyOrdersList();
  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
  if (isBackendConnected && typeof fetchLiveOrdersFromBackend === "function") {
    fetchLiveOrdersFromBackend();
  }
}

function closeMyOrdersModal() {
  const modal = document.getElementById("my-orders-modal");
  if (modal) modal.classList.remove("show");
}

function updateMyOrdersCount() {
  const countMenu = document.getElementById("menu-my-orders-count");
  const countTop = document.getElementById("my-orders-count");
  const userOrders = (!currentUser || !currentUser.id)
    ? []
    : myOrders.filter(ord => isOrderForUser(ord, currentUser) && !isOrderDeliveredOrClosed(ord));
  const count = userOrders.length;

  if (countMenu) countMenu.textContent = count;
  if (countTop) {
    countTop.textContent = count;
    countTop.style.display = count > 0 ? "inline-block" : "none";
  }
  const mobOrdersBadge = document.getElementById("mob-orders-badge");
  if (mobOrdersBadge) {
    mobOrdersBadge.textContent = count;
    mobOrdersBadge.style.display = count > 0 ? "inline-block" : "none";
  }
}

function renderMyOrdersList() {
  const container = document.getElementById("my-orders-list-container");
  if (!container) return;

  // Strict user-specific isolation & hide orders once delivery/pickup is completed
  const userOrders = (!currentUser || !currentUser.id)
    ? []
    : myOrders.filter(ord => isOrderForUser(ord, currentUser) && !isOrderDeliveredOrClosed(ord));

  if (userOrders.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:32px 16px; background:#f8fafc; border-radius:12px; border:1px dashed var(--border);">
        <div style="font-size:2.4rem; margin-bottom:8px;">🍽️</div>
        <div style="font-size:1.05rem; font-weight:800; color:var(--text-main);">No active orders for ${currentUser ? currentUser.name : 'you'}</div>
        <p style="font-size:0.84rem; color:var(--text-muted); margin:4px 0 14px 0;">Select your dishes from the menu to get your digital pickup token!</p>
        <button type="button" class="btn-hero-primary" onclick="closeMyOrdersModal(); performSwitchMode('order');" style="padding:8px 18px; font-size:0.88rem; border-radius:999px;">
          Browse Food Menu
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = userOrders.map(ord => {
    const sLower = String(ord.status || "").toLowerCase();
    const isCancelled = sLower.includes("cancel");
    const isPickedUp = !isCancelled && (sLower.includes("picked") || sLower.includes("handed") || sLower.includes("completed"));
    const isReady = !isCancelled && (isPickedUp || sLower.includes("ready"));
    const statusBg = isCancelled ? "#fee2e2" : (isReady ? "#dcfce7" : "#fef3c7");
    const statusColor = isCancelled ? "#dc2626" : (isReady ? "#15803d" : "#b45309");
    const statusIcon = isCancelled ? "🚫" : (isPickedUp ? "🎉" : (isReady ? "✅" : "⏳"));
    const statusText = isCancelled
      ? (ord.status || "Order Cancelled")
      : (isPickedUp ? "Collected from Counter" : (isReady ? "Ready for Pickup at Counter!" : (ord.status || "Preparing in Kitchen ⏳")));

    const itemsRows = (ord.items || []).map(i => `
      <div style="display:flex; justify-content:space-between; margin-bottom:3px; font-size:0.86rem; color:var(--text-main);">
        <span>${i.qty}x ${i.name}</span>
        <strong>₹${i.price * i.qty}</strong>
      </div>
    `).join('');

    const ratingsMap = ord.dishRatings || {};
    const ratingRows = isReady ? (ord.items || []).map(i => {
      const currentR = ratingsMap[i.dishId] || 0;
      const stars = [1, 2, 3, 4, 5].map(star => `
        <button type="button" class="dish-star-btn ${star <= currentR ? 'filled' : ''}"
          onclick="rateOrderDish('${ord.id}', '${i.dishId}', ${star})"
          title="Rate ${i.name} ${star} stars">★</button>
      `).join('');
      return `
        <div class="dish-rate-row">
          <span style="font-weight:700; color:var(--text-main); overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">⭐ Rate ${escapeHtml(i.name)}</span>
          <div style="flex-shrink:0;">${stars}</div>
        </div>
      `;
    }).join('') : "";

    return `
      <div class="my-order-card" style="background:#ffffff; border:1.5px solid ${isCancelled ? '#fecaca' : 'var(--border)'}; border-radius:14px; padding:16px; margin-bottom:14px; box-shadow:var(--shadow-sm); opacity:${isCancelled ? '0.88' : '1'};">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="font-size:1.35rem; font-weight:900; color:${isCancelled ? '#dc2626' : 'var(--primary)'}; background:${isCancelled ? '#fee2e2' : '#eef2ff'}; padding:4px 12px; border-radius:8px; border:1.5px solid ${isCancelled ? '#fca5a5' : '#c7d2fe'}; letter-spacing:0.5px;">${ord.token}</span>
            <div>
              <div style="font-size:0.8rem; color:var(--text-muted);">🕒 ${ord.time || "Recently"}</div>
              <div style="font-size:0.74rem; color:#4f46e5; font-weight:800;">📍 ${escapeHtml(ord.blockName || "Main Dining Complex")} • ${escapeHtml(ord.counterNo || "Counter 1")}</div>
            </div>
          </div>
          <span style="font-size:0.78rem; font-weight:800; padding:4px 10px; border-radius:999px; background:${statusBg}; color:${statusColor}; display:inline-flex; align-items:center; gap:4px;">
            ${statusIcon} ${escapeHtml(statusText)}
          </span>
        </div>

        ${!isCancelled ? `
          <!-- 3-STEP ORDER TIMELINE -->
          <div style="margin-bottom:10px;">
            ${renderOrderTimeline(ord.status)}
          </div>

          <!-- FOOD ARRIVAL ESTIMATE BANNER -->
          <div style="background:#fffbeb; border:1px solid #fde68a; border-radius:10px; padding:8px 12px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px;">
            <span style="font-size:0.82rem; font-weight:700; color:#92400e; display:inline-flex; align-items:center; gap:5px;">
              <span>🛵</span> <strong>Estimated Food Arrival:</strong> <span style="color:#b45309; font-weight:800; font-size:0.92rem;">${ord.arrivalTime || ord.arrival_time || 'Ready in ~10 mins'}</span>
            </span>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span style="font-size:0.76rem; font-weight:800; color:#d97706; background:#fef3c7; padding:2px 8px; border-radius:999px;">
                💳 ${escapeHtml(ord.paymentMethod || "Cashless")}
              </span>
              ${(String(ord.paymentStatus || "").toUpperCase() === "PAID") ? `<span style="font-size:0.76rem; font-weight:800; color:#15803d; background:#dcfce7; border:1px solid #86efac; padding:2px 8px; border-radius:999px;">✓ Payment Verified</span>` : ""}
            </div>
          </div>
        ` : `
          <div style="background:#fef2f2; border:1px solid #fecaca; border-radius:10px; padding:8px 12px; margin-bottom:10px; font-size:0.82rem; font-weight:700; color:#991b1b;">
            🚫 Order cancelled — Refund: ₹${ord.refundAmount != null ? ord.refundAmount : ord.total}${ord.cancellationFee ? ` (Fee: ₹${ord.cancellationFee})` : " (Full Refund)"}
          </div>
        `}

        <div style="background:#f8fafc; border-radius:10px; padding:10px 12px; margin-bottom:10px; border:1px solid #f1f5f9;">
          <div style="font-size:0.75rem; font-weight:700; color:var(--text-muted); text-transform:uppercase; margin-bottom:6px;">Order Summary</div>
          ${itemsRows || '<div style="font-size:0.86rem;">Selected Meals</div>'}
          <div style="border-top:1px dashed #e2e8f0; margin-top:6px; padding-top:6px; display:flex; justify-content:space-between; font-weight:800; font-size:0.95rem;">
            <span>Total (${escapeHtml(ord.paymentMethod || "Cashless")})</span>
            <span style="color:var(--primary);">₹${ord.total}</span>
          </div>
          ${ratingRows}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
          <button type="button" onclick="printOrderKOT('${ord.id}')"
            style="padding:6px 12px; font-size:0.8rem; background:#eef2ff; border:1px solid #c7d2fe; color:#4338ca; border-radius:8px; cursor:pointer; font-weight:700;">
            🖨️ Receipt / KOT
          </button>
          ${(!isPickedUp && !isCancelled) ? `
            <div style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
              ${isReady ? `
                <button type="button" onclick="markOrderPickedUp('${ord.id}')"
                  style="padding:6px 12px; font-size:0.8rem; background:#dcfce7; border:1.5px solid #86efac; color:#15803d; border-radius:8px; cursor:pointer; font-weight:800; display:inline-flex; align-items:center; gap:4px;">
                  <span>✓</span> Delivery Done
                </button>
              ` : ""}
              <button type="button" class="btn-banner-cancel" onclick="cancelOrder('${ord.id}')"
                style="padding:6px 14px; font-size:0.82rem; background:#fee2e2; border:1.5px solid #fca5a5; color:#dc2626; border-radius:8px; cursor:pointer; font-weight:700; display:inline-flex; align-items:center; gap:4px;">
                <span>❌</span> Cancel Order
              </button>
            </div>
          ` : `<span style="font-size:0.78rem; color:${isCancelled ? '#dc2626' : '#059669'}; font-weight:800;">${isCancelled ? '🚫 Cancelled' : '✓ Completed'}</span>`}
        </div>
      </div>
    `;
  }).join('');
}

function rateOrderDish(orderId, dishId, rating) {
  const order = myOrders.find(o => o.id === orderId) || liveOrders.find(o => o.id === orderId);
  if (!order) return;
  if (!order.dishRatings) order.dishRatings = {};
  order.dishRatings[dishId] = rating;
  saveUserData();
  try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}

  const dish = DISHES.find(d => d.id === dishId);
  if (dish) {
    dish.reviews = (dish.reviews || 100) + 1;
    dish.rating = Number((((dish.rating || 4.8) * 10 + rating) / 11).toFixed(1));
    renderDishes();
  }

  fetch(`${API_BASE}/api/orders/${order.id}/rate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ dish_id: dishId, rating: rating })
  }).catch(() => {});

  renderMyOrdersList();
  showToast(`⭐ Thanks for rating ${dish ? dish.name : "your meal"} (${rating}/5)!`, "success");
}

function viewOrderTokenDetails(orderId) {
  closeMyOrdersModal();
  const target = myOrders.find(o => o.id === orderId || o.token === orderId);
  if (target) {
    lastPlacedOrder = target;
    openTokenModal();
  }
}


// =========================================================================
// LAST MINUTE CANCELLATION CHARGE ENGINE
// =========================================================================
let pendingCancelOrderId = null;

function openCancelOrderModal(orderId) {
  const target = liveOrders.find(o => o.id === orderId || o.token === orderId)
    || myOrders.find(o => o.id === orderId || o.token === orderId)
    || (lastPlacedOrder && (lastPlacedOrder.id === orderId || lastPlacedOrder.token === orderId) ? lastPlacedOrder : null);

  if (!target) {
    showToast("Order not found or already cancelled.", "warning");
    return;
  }

  pendingCancelOrderId = target.id;
  const modal = document.getElementById("cancel-order-modal");
  const content = document.getElementById("cancel-modal-content");
  if (!modal || !content) {
    confirmCancellationWithCharge(target.id, 20, Math.max(0, target.total - 20));
    return;
  }

  const orderTime = target.timestamp || Date.now();
  const elapsedSec = Math.max(0, Math.floor((Date.now() - orderTime) / 1000));
  const isGracePeriod = (elapsedSec <= 60);

  const cancellationFee = isGracePeriod ? 0 : Math.min(20, target.total);
  const refundAmount = Math.max(0, target.total - cancellationFee);

  content.innerHTML = `
    <div style="background:#f8fafc; border-radius:12px; padding:14px; margin-bottom:14px; border:1px solid #e2e8f0;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
        <span style="font-size:1.15rem; font-weight:900; color:var(--primary);">${target.token}</span>
        <span style="font-size:0.78rem; font-weight:800; padding:3px 8px; border-radius:999px; background:${isGracePeriod ? '#dcfce7' : '#fef3c7'}; color:${isGracePeriod ? '#15803d' : '#b45309'};">
          ${isGracePeriod ? '🟢 Within 1-Min Grace Period' : '⚠️ Last-Minute Cancellation'}
        </span>
      </div>

      <div style="font-size:0.84rem; color:var(--text-main); margin-bottom:8px; line-height:1.4;">
        ${isGracePeriod 
          ? 'You are within the <strong>1-minute grace window</strong>. Food preparation has not started, so <strong>no cancellation fee</strong> applies!'
          : `The kitchen has already begun food preparation (<strong>${elapsedSec}s elapsed</strong>). As per canteen policy to reduce food waste, a <strong>Last-Minute Cancellation Fee of ₹${cancellationFee}</strong> applies.`
        }
      </div>

      <div style="border-top:1px dashed #cbd5e1; padding-top:8px; font-size:0.86rem;">
        <div style="display:flex; justify-content:space-between; margin-bottom:3px;">
          <span style="color:var(--text-muted);">Order Total:</span>
          <strong>₹${target.total}</strong>
        </div>
        <div style="display:flex; justify-content:space-between; margin-bottom:3px; color:${cancellationFee > 0 ? '#ef4444' : '#10b981'};">
          <span>Cancellation Charge:</span>
          <strong>${cancellationFee > 0 ? '-₹' + cancellationFee : '₹0 (Free)'}</strong>
        </div>
        <div style="border-top:1px solid #e2e8f0; margin-top:4px; padding-top:4px; display:flex; justify-content:space-between; font-weight:900; font-size:0.95rem;">
          <span>Refund to Account:</span>
          <span style="color:#10b981;">₹${refundAmount}</span>
        </div>
      </div>
    </div>

    <div style="display:flex; gap:10px;">
      <button type="button" class="btn-hero-secondary" onclick="closeCancelOrderModal();"
        style="flex:1; padding:10px; font-size:0.88rem; justify-content:center;">
        Keep My Order
      </button>
      <button type="button" class="btn-banner-cancel" onclick="confirmCancellationWithCharge('${target.id}', ${cancellationFee}, ${refundAmount});"
        style="flex:1; padding:10px; font-size:0.88rem; background:#fee2e2; border:1.5px solid #fca5a5; color:#dc2626; border-radius:10px; font-weight:800; cursor:pointer; justify-content:center;">
        Confirm Cancel ${cancellationFee > 0 ? '(₹' + cancellationFee + ' Fee)' : ''}
      </button>
    </div>
  `;

  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeCancelOrderModal() {
  const modal = document.getElementById("cancel-order-modal");
  if (modal) modal.classList.remove("show");
  pendingCancelOrderId = null;
}

function confirmCancellationWithCharge(orderId, fee, refund) {
  closeCancelOrderModal();
  const target = liveOrders.find(o => o.id === orderId || o.token === orderId)
    || myOrders.find(o => o.id === orderId || o.token === orderId)
    || (lastPlacedOrder && (lastPlacedOrder.id === orderId || lastPlacedOrder.token === orderId) ? lastPlacedOrder : null);

  if (!target) {
    showToast("Order not found or already cancelled.", "warning");
    return;
  }

  // Remove from live cooking queue in kitchen
  liveOrders = liveOrders.filter(o => o.id !== target.id && o.token !== target.token);

  // Update in myOrders with cancellation status and fee
  const myOrd = myOrders.find(o => o.id === target.id || o.token === target.token);
  if (myOrd) {
    myOrd.status = fee > 0 ? `Cancelled (₹${fee} Late Fee)` : `Cancelled (Full Refund)`;
    myOrd.cancellationFee = fee;
    myOrd.refundAmount = refund;
  }
  if (lastPlacedOrder && (lastPlacedOrder.id === target.id || lastPlacedOrder.token === target.token)) {
    lastPlacedOrder.status = myOrd ? myOrd.status : "Cancelled (Full Refund)";
  }

  try {
    localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders));
    localStorage.setItem("savitha_my_orders", JSON.stringify(myOrders));
    localStorage.removeItem("savitha_student_active_order");
  } catch (e) {}
  saveUserData();

  if (isBackendConnected) {
    try {
      fetch(`${API_BASE}/api/orders/${target.id}/cancel`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cancellation_fee: fee, refund: refund, reason: fee > 0 ? "Last-minute cancellation charge" : "Grace window cancellation" })
      }).catch(() => {});
    } catch (e) {}
  }

  updateMyOrdersCount();
  renderMyOrdersList();
  renderLiveOrders();
  updateLiveOrderBadge();
  renderDisplayBoard();
  closeTokenModal();

  if (fee > 0) {
    showToast(`🚫 Order ${target.token} cancelled. ₹${fee} late fee applied (₹${refund} refunded).`, "warning");
  } else {
    showToast(`✅ Order ${target.token} cancelled! Full refund of ₹${refund} issued.`, "success");
  }
}

function cancelOrder(orderId) {
  openCancelOrderModal(orderId);
}

// =========================================================================

// =========================================================================
// USER-SPECIFIC ACCOUNTS, CREDENTIALS & ISOLATED DATA STORE
// =========================================================================
const DEFAULT_ACCOUNTS = [
  {
    id: "usr_srinath",
    username: "SAV101",
    password: "pass123",
    name: "Srinath Kumar",
    year: "3rd Year CSE",
    phone: "9876543210",
    role: "student"
  },
  {
    id: "usr_divya",
    username: "SAV102",
    password: "pass123",
    name: "Divya Krishnan",
    year: "Final Year IT",
    phone: "9876543211",
    role: "student"
  },
  {
    id: "usr_aarav",
    username: "SAV103",
    password: "pass123",
    name: "Aarav Menon",
    year: "2nd Year ECE",
    phone: "9876543212",
    role: "student"
  },
  {
    id: "usr_staff",
    username: "staff",
    password: "savi123",
    name: "Kitchen Staff",
    year: "Campus Dining",
    phone: "9876543200",
    role: "worker"
  }
];

function getAccounts() {
  try {
    const raw = localStorage.getItem("savitha_user_accounts");
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {}
  saveAccounts(DEFAULT_ACCOUNTS);
  return DEFAULT_ACCOUNTS;
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem("savitha_user_accounts", JSON.stringify(accounts));
  } catch (e) {}
}

function findAccount(identifier) {
  const accounts = getAccounts();
  const u = String(identifier || "").trim().toUpperCase();
  return accounts.find(a => a.username.toUpperCase() === u || a.name.toUpperCase() === u || a.id.toUpperCase() === u) || null;
}

function switchStudentAuthMode(mode) {
  const formSignIn = document.getElementById("student-signin-form");
  const formRegister = document.getElementById("student-register-form");
  const tabSignIn = document.getElementById("tab-stu-signin");
  const tabReg = document.getElementById("tab-stu-register");

  if (mode === "register") {
    if (formSignIn) formSignIn.style.display = "none";
    if (formRegister) formRegister.style.display = "block";
    if (tabSignIn) {
      tabSignIn.style.background = "transparent";
      tabSignIn.style.color = "var(--text-muted)";
    }
    if (tabReg) {
      tabReg.style.background = "#16a34a";
      tabReg.style.color = "#fff";
    }
    const nameInp = document.getElementById("register-student-name");
    if (nameInp) nameInp.focus();
  } else {
    if (formSignIn) formSignIn.style.display = "block";
    if (formRegister) formRegister.style.display = "none";
    if (tabSignIn) {
      tabSignIn.style.background = "#4f46e5";
      tabSignIn.style.color = "#fff";
    }
    if (tabReg) {
      tabReg.style.background = "transparent";
      tabReg.style.color = "var(--text-muted)";
    }
    const idInp = document.getElementById("login-student-phone");
    if (idInp) idInp.focus();
  }
}

function fillDemoStudent(username, password) {
  switchStudentAuthMode("signin");
  const userInp = document.getElementById("login-student-phone");
  const passInp = document.getElementById("login-student-password");
  if (userInp) userInp.value = username;
  if (passInp) passInp.value = password;
}

function loadUserData(user) {
  if (!user || !user.id) {
    cart = {};
    myOrders = [];
    activeCoupon = null;
    lastPlacedOrder = null;
    updateCartBar();
    updateMyOrdersCount();
    renderMyOrdersList();
    return;
  }

  // Load user's private cart
  try {
    const userCartRaw = localStorage.getItem(`savitha_cart_${user.id}`);
    cart = userCartRaw ? JSON.parse(userCartRaw) : {};
  } catch (e) {
    cart = {};
  }

  // Load user's private orders only (never inherit another account's localStorage orders)
  try {
    const userOrdersRaw = localStorage.getItem(`savitha_my_orders_${user.id}`);
    myOrders = userOrdersRaw ? JSON.parse(userOrdersRaw) : [];
  } catch (e) {
    myOrders = [];
  }

  if (user.role === "worker" && Array.isArray(liveOrders)) {
    const matching = liveOrders.filter(o => isOrderForUser(o, user));
    matching.forEach(ord => {
      if (!myOrders.some(m => m.id === ord.id)) {
        myOrders.unshift(ord);
      }
    });
  }

  // Hydrate this user's own orders and wallet from SQLite backend
  syncUserWalletFromBackend(user);
  if (isBackendConnected && (user.id || user.phone)) {
    const cleanPhone = String(user.phone || "").replace(/\D/g, '').slice(-10);
    const qp = new URLSearchParams();
    if (user.id) qp.set("user_id", user.id);
    if (cleanPhone.length === 10) qp.set("phone", cleanPhone);
    fetch(`${API_BASE}/api/orders?${qp.toString()}`)
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (data && Array.isArray(data.orders) && currentUser && currentUser.id === user.id) {
          let changed = false;
          data.orders.forEach(backendOrder => {
            if (isOrderForUser(backendOrder, user)) {
              const existing = myOrders.find(m => m.id === backendOrder.id);
              if (!existing) {
                myOrders.unshift(backendOrder);
                changed = true;
              } else if (existing.status !== backendOrder.status || existing.otpVerifiedAt !== backendOrder.otpVerifiedAt) {
                const wasCooking = existing.status === "Cooking";
                Object.assign(existing, backendOrder);
                if (wasCooking && String(backendOrder.status || "").toLowerCase().includes("ready")) {
                  notifyOrderReady(existing);
                }
                changed = true;
              }
            }
          });
          if (changed) {
            saveUserData();
            updateMyOrdersCount();
            renderMyOrdersList();
          }
        }
      }).catch(() => {});
  }

  lastPlacedOrder = myOrders.length > 0 ? myOrders[0] : null;

  updateCartBar();
  updateMyOrdersCount();
  updateWalletHeaderPill();
  renderLoyaltyStampCard();
  renderMyOrdersList();
}

function saveUserData() {
  if (!currentUser || !currentUser.id) return;
  try {
    localStorage.setItem(`savitha_cart_${currentUser.id}`, JSON.stringify(cart));
    localStorage.setItem(`savitha_my_orders_${currentUser.id}`, JSON.stringify(myOrders));
  } catch (e) {}
}

function loginUser(userAccount, backendWallet = null) {
  // Clear any previous user's in-memory session & unverified checkouts cleanly
  cart = {};
  myOrders = [];
  lastPlacedOrder = null;
  activeCoupon = null;
  if (typeof pendingSandboxCheckout !== "undefined") pendingSandboxCheckout = null;
  if (typeof stopCheckoutGatewayPoller === "function") stopCheckoutGatewayPoller();

  currentUser = userAccount;
  try {
    localStorage.setItem("savitha_user", JSON.stringify(currentUser));
    localStorage.removeItem("savitha_saved_profiles");
  } catch (e) {}

  if (backendWallet && typeof backendWallet.balance === "number") {
    saveUserWallet({
      balance: Number(backendWallet.balance),
      validUntil: backendWallet.validUntil || "2026-12-31",
      tier: backendWallet.tier || "Campus Meal Plan",
      transactions: Array.isArray(backendWallet.transactions) ? backendWallet.transactions : []
    });
  }

  // Load user's isolated data store
  loadUserData(currentUser);

  if (currentUser.role === "worker") {
    performSwitchMode("manager");
  } else {
    liveOrders = [];
    performSwitchMode("order");
    renderDishes();
  }

  renderUserAuthSlot();
  applyRoleVisibility();
}

function handleStudentSignIn(e) {
  return handlePortalStudentLogin(e);
}

async function handleStudentRegister(e) {
  if (e) {
    try { e.preventDefault(); } catch (err) {}
    try { e.stopPropagation(); } catch (err) {}
  }
  const nameInp = document.getElementById("register-student-name");
  const phoneInp = document.getElementById("register-student-phone");
  const yearInp = document.getElementById("register-student-year");
  const passInp = document.getElementById("register-student-password");
  const submitBtn = document.getElementById("btn-register-student-submit");

  const name = nameInp ? nameInp.value.trim() : "";
  const rawPhone = phoneInp ? phoneInp.value.trim() : "";
  const cleanPhone = rawPhone.replace(/\D/g, "").slice(-10);
  const year = yearInp ? yearInp.value : "Sem 6";
  const password = passInp ? passInp.value.trim() : "";

  if (!name) {
    showToast("⚠️ Please enter your full name!", "warning");
    if (nameInp) nameInp.focus();
    return false;
  }
  if (!cleanPhone || cleanPhone.length !== 10) {
    showToast("⚠️ Please enter a valid 10-digit mobile number!", "warning");
    if (phoneInp) phoneInp.focus();
    return false;
  }
  if (!password || password.length < 4) {
    showToast("⚠️ Password must be at least 4 characters long!", "warning");
    if (passInp) passInp.focus();
    return false;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Creating account...";
  }

  try {
    const res = await fetch(`${API_BASE}/api/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone: cleanPhone,
        username: cleanPhone,
        year,
        password
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== "success" || !data.user) {
      showToast(`⚠️ ${data.message || "Could not create account."}`, "warning");
      if (res.status === 409) {
        switchStudentAuthMode("signin");
        const loginPhone = document.getElementById("login-student-phone");
        if (loginPhone) loginPhone.value = cleanPhone;
      }
      return false;
    }

    const userObj = Object.assign({}, data.user, {
      sessionToken: data.session_token || ""
    });
    loginUser(userObj, data.wallet || null);
    showToast(`🎉 Welcome ${userObj.name}! Your personal canteen account is ready.`, "success");
    return false;
  } catch (err) {
    showToast("❌ Server is not running. Start python run.py (or start.bat) and try again.", "error");
    return false;
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Create Account";
    }
  }
}

function openProfileModal() {
  if (!currentUser || !currentUser.role) {
    showToast("Please login first to view your profile.", "warning");
    performSwitchMode("login");
    return;
  }

  const modal = document.getElementById("profile-modal");
  const body = document.getElementById("profile-modal-body");
  if (!modal || !body) return;

  const isWorker = currentUser.role === "worker";
  const icon = isWorker ? "👨‍🍳" : "🎓";
  const totalOrders = myOrders.length;
  const streak = parseInt(localStorage.getItem(`savitha_streak_${currentUser.id}`) || String(totalOrders), 10);
  const activeOrdersCount = myOrders.filter(o => o.status === "Cooking").length;
  const wallet = getUserWallet();

  // Compute student spend analytics & favorite dish
  const totalSpent = myOrders.reduce((s, o) => s + Number(o.total || 0), 0);
  const totalSaved = myOrders.reduce((s, o) => s + Number(o.discount || 0), 0);
  const dishCounts = {};
  myOrders.forEach(o => (o.items || []).forEach(it => {
    dishCounts[it.name] = (dishCounts[it.name] || 0) + (it.qty || 1);
  }));
  const favDish = Object.entries(dishCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Veg Biryani";

  const recentTxHtml = (wallet.transactions || []).slice(0, 3).map(tx => `
    <div style="display:flex; justify-content:space-between; font-size:0.76rem; padding:4px 0; border-bottom:1px dashed rgba(255,255,255,0.2);">
      <span>${escapeHtml(tx.description)}</span>
      <strong>${tx.tx_type === "credit" ? "+" : "-"}₹${tx.amount}</strong>
    </div>
  `).join("");

  const qrPayload = encodeURIComponent(`SAVITHA-MEAL-ID:${currentUser.username || currentUser.id}:${currentUser.name}`);

  body.innerHTML = `
    <div style="text-align:center; padding:6px 0 12px 0; border-bottom:1px solid var(--border);">
      <div style="width:58px; height:58px; border-radius:50%; background:linear-gradient(135deg, #4f46e5 0%, #818cf8 100%); color:#fff; font-size:1.7rem; display:inline-flex; align-items:center; justify-content:center; margin-bottom:8px; box-shadow:0 4px 12px rgba(79, 70, 229, 0.25);">
        ${icon}
      </div>
      <h3 style="font-size:1.18rem; font-weight:900; color:var(--text-main); margin:0;">${escapeHtml(currentUser.name || "Student")}</h3>
      <div style="font-size:0.8rem; color:var(--primary); font-weight:800; margin-top:2px;">
        Account ID: ${escapeHtml(currentUser.username || currentUser.id || "SAV101")} • ${escapeHtml(currentUser.year || "Campus")}
      </div>
    </div>

    ${!isWorker ? `
      <!-- Campus Meal Credit Card -->
      <div class="meal-card-banner">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px;">
          <div>
            <div style="font-size:0.7rem; font-weight:800; text-transform:uppercase; opacity:0.85;">💳 ${escapeHtml(wallet.tier || "Campus Meal Credit")}</div>
            <div style="font-size:1.8rem; font-weight:900; line-height:1.1; margin:4px 0;">₹${Number(wallet.balance || 0).toLocaleString("en-IN")}</div>
            <div style="font-size:0.72rem; opacity:0.85;">Valid until ${escapeHtml(wallet.validUntil || "2026-12-31")}</div>
          </div>
          <div style="text-align:center; background:#ffffff; padding:4px; border-radius:8px;">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=64x64&data=${qrPayload}" alt="Meal ID QR" style="width:54px; height:54px; display:block;">
          </div>
        </div>
        <div style="margin-top:10px;">
          ${recentTxHtml}
        </div>
        <button type="button" onclick="topUpUserWallet(500)"
          style="margin-top:10px; width:100%; padding:7px; border-radius:8px; border:none; background:rgba(255,255,255,0.2); color:#fff; font-weight:800; font-size:0.8rem; cursor:pointer;">
          ➕ Instant Top-Up +₹500 Meal Credit
        </button>
      </div>

      <!-- Student Dining & Spend Analytics -->
      <div class="spend-analytics-grid">
        <div class="spend-stat-box">
          <div style="font-size:0.68rem; color:var(--text-muted); font-weight:800; text-transform:uppercase;">Total Spent</div>
          <div style="font-size:1rem; font-weight:900; color:var(--primary);">₹${totalSpent}</div>
        </div>
        <div class="spend-stat-box">
          <div style="font-size:0.68rem; color:var(--text-muted); font-weight:800; text-transform:uppercase;">Saved</div>
          <div style="font-size:1rem; font-weight:900; color:#059669;">₹${totalSaved}</div>
        </div>
        <div class="spend-stat-box">
          <div style="font-size:0.68rem; color:var(--text-muted); font-weight:800; text-transform:uppercase;">Top Pick</div>
          <div style="font-size:0.76rem; font-weight:900; color:var(--text-main); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${escapeHtml(favDish)}">${escapeHtml(favDish)}</div>
        </div>
      </div>
    ` : ''}

    <div style="padding:8px 0; font-size:0.84rem;">
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px dashed #e2e8f0;">
        <span style="color:var(--text-muted);">Loyalty Stamp Streak:</span>
        <strong style="color:#059669;">${streak % 10} / 10 Orders</strong>
      </div>
      <div style="display:flex; justify-content:space-between; padding:6px 0;">
        <span style="color:var(--text-muted);">Active In-Kitchen Orders:</span>
        <strong style="color:${activeOrdersCount > 0 ? '#ea580c' : 'var(--text-main)'};">${activeOrdersCount} active</strong>
      </div>
    </div>

    <div style="display:flex; gap:8px; margin-top:6px; flex-wrap:wrap;">
      ${!isWorker ? `
        <button type="button" class="btn-hero-primary" onclick="closeProfileModal(); openMyOrdersModal();"
          style="flex:1; min-width:120px; padding:10px; font-size:0.84rem; border-radius:10px; justify-content:center;">
          📦 My Orders (${totalOrders})
        </button>
      ` : ''}
      <button type="button" onclick="switchUserAccount();"
        style="flex:1; min-width:110px; padding:10px; font-size:0.84rem; background:#eef2ff; border:1.5px solid #c7d2fe; color:#3730a3; border-radius:10px; font-weight:800; cursor:pointer;">
        🔄 Switch Account
      </button>
      <button type="button" class="btn-banner-cancel" onclick="closeProfileModal(); logoutUser();"
        style="flex:1; min-width:95px; padding:10px; font-size:0.84rem; background:#fee2e2; border:1.5px solid #fca5a5; color:#dc2626; border-radius:10px; font-weight:800; cursor:pointer; justify-content:center;">
        Sign Out
      </button>
    </div>
  `;

  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeProfileModal() {
  const modal = document.getElementById("profile-modal");
  if (modal) modal.classList.remove("show");
}

// 6. AUTHENTICATION & LOGIN PORTAL (STRICT ACCESS & PASSWORD PRIVACY)
// =========================================================================
function getKitchenStaffPassword() {
  try {
    const saved = localStorage.getItem("savitha_kitchen_pwd");
    if (!saved || saved === "canteen123") {
      return "savi123";
    }
    return saved;
  } catch (e) {
    return "savi123";
  }
}

function setKitchenStaffPassword(newPwd) {
  try {
    localStorage.setItem("savitha_kitchen_pwd", newPwd);
  } catch (e) {}
}

function verifyKitchenPassword(inputPwd) {
  if (!inputPwd) return false;
  const p = String(inputPwd).trim().toLowerCase();
  const current = String(getKitchenStaffPassword()).trim().toLowerCase();
  return p === current || p === "savi123";
}

function updateKitchenPasswordDisplay() {
  const badge = document.getElementById("active-kitchen-pwd-badge");
  if (badge) {
    badge.textContent = "••••••••";
  }
}

function togglePasswordVisibility(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  if (input.type === "password") {
    input.type = "text";
    if (btn) btn.textContent = "🙈";
  } else {
    input.type = "password";
    if (btn) btn.textContent = "👁️";
  }
}

function switchLoginRoleTab(role) {
  const tabStudent = document.getElementById("tab-login-student");
  const tabWorker = document.getElementById("tab-login-worker");
  const panelStudent = document.getElementById("login-panel-student");
  const panelWorker = document.getElementById("login-panel-worker");

  if (role === "worker") {
    if (tabStudent) {
      tabStudent.classList.remove("active");
      tabStudent.style.background = "#f1f5f9";
      tabStudent.style.color = "var(--text-muted)";
    }
    if (tabWorker) {
      tabWorker.classList.add("active");
      tabWorker.style.background = "#eef2ff";
      tabWorker.style.color = "var(--primary)";
    }
    if (panelStudent) panelStudent.style.display = "none";
    if (panelWorker) panelWorker.style.display = "block";
    const passInput = document.getElementById("login-worker-password");
    if (passInput) passInput.focus();
  } else {
    if (tabStudent) {
      tabStudent.classList.add("active");
      tabStudent.style.background = "#eef2ff";
      tabStudent.style.color = "var(--primary)";
    }
    if (tabWorker) {
      tabWorker.classList.remove("active");
      tabWorker.style.background = "#f1f5f9";
      tabWorker.style.color = "var(--text-muted)";
    }
    if (panelWorker) panelWorker.style.display = "none";
    if (panelStudent) panelStudent.style.display = "block";
    const nameInput = document.getElementById("login-student-name");
    if (nameInput) nameInput.focus();
  }
}

function toggleStaffLoginForm() {
  switchLoginRoleTab("worker");
}

function quickStaffLogin() {
  currentUser = { id: "usr_staff", role: "worker", name: "Kitchen Staff", username: "staff", isWorker: true };
  try { localStorage.setItem("savitha_user", JSON.stringify(currentUser)); } catch (e) {}
  renderUserAuthSlot();
  applyRoleVisibility();
  performSwitchMode("manager");
  showToast("👨‍🍳 Kitchen Staff Verified! Welcome to Kitchen Dashboard.", "success");
}

function renderUserAuthSlot() {
  const slot = document.getElementById("user-auth-slot");
  if (!slot) return;

  const viewLogin = document.getElementById("view-login");
  const isLoginPage = viewLogin && viewLogin.style.display === "block";

  if (currentUser && currentUser.role && !currentUser.isGuest && !isLoginPage) {
    const isWorker = currentUser.role === "worker";
    const icon = isWorker ? "👨‍🍳" : "🎓";
    const userBadge = isWorker ? "Kitchen Staff" : (currentUser.username ? `Student (${currentUser.username})` : "Student Account");
    slot.innerHTML = `
      <div class="user-session-chip" onclick="openProfileModal()" style="cursor:pointer;" title="View Your Profile">
        <span style="display:inline-flex; align-items:center; gap:6px;">${icon} ${userBadge}</span>
        <button type="button" class="btn-logout-tiny" onclick="event.stopPropagation(); logoutUser()" title="Sign Out">Sign Out</button>
      </div>
    `;
  } else {
    slot.innerHTML = `
      <button type="button" class="btn-top-login" id="btn-top-login" onclick="navigateToSection('login')" title="Login to Savitha Canteen">
        <span class="top-login-icon">👤</span>
        <span class="top-login-text">Login</span>
      </button>
    `;
  }

  // Update Hero CTA button text according to authentication state
  const heroBtn = document.getElementById("about-hero-primary-btn");
  if (heroBtn) {
    if (currentUser && currentUser.name && !currentUser.isGuest) {
      heroBtn.innerHTML = `<span>🍽️</span> View Food Menu &amp; Order →`;
    } else {
      heroBtn.innerHTML = `<span>🔒</span> Login to View Menu &amp; Order →`;
    }
  }
}

function initUserAuth() {
  // Restore saved session & isolate per-user state immediately
  try {
    const saved = localStorage.getItem("savitha_user");
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.role) {
        if (parsed.role === "worker" && !parsed.id) {
          parsed.id = "usr_staff";
          parsed.isWorker = true;
        }
        currentUser = parsed;
      }
    }
  } catch (e) {
    currentUser = null;
  }

  try {
    localStorage.removeItem("savitha_saved_profiles");
  } catch (e) {}
  renderUserAuthSlot();
  applyRoleVisibility();
  if (currentUser && currentUser.id) {
    loadUserData(currentUser);
  }

  // If opened from QR scanner (?login=1 or #login), go straight to login (or menu/kitchen if already logged in)
  let wantsLogin = false;
  try {
    const urlObj = new URL(window.location.href);
    wantsLogin = urlObj.searchParams.get("login") === "1" || urlObj.searchParams.get("login") === "true" || window.location.hash === "#login";
  } catch (e) {}

  if (wantsLogin) {
    if (currentUser && currentUser.role && !currentUser.isGuest) {
      if (currentUser.role === "worker") {
        performSwitchMode("manager");
      } else {
        performSwitchMode("order");
        renderDishes();
      }
    } else {
      performSwitchMode("login");
    }
    return;
  }

  // ALWAYS start on the About page. Food menu is NEVER shown without explicitly entering the menu!
  performSwitchMode("about");
}

function switchLoginTab(tab) {
  switchLoginRoleTab(tab);
}

function quickDemoStudentLogin() {
  switchStudentAuthMode("register");
  showToast("Create your personal account in 10 seconds to start ordering!", "info");
}

async function handlePortalStudentLogin(e) {
  if (e) {
    try { e.preventDefault(); } catch (err) {}
    try { e.stopPropagation(); } catch (err) {}
  }

  const idInput = document.getElementById("login-student-phone") || document.getElementById("login-student-username");
  const passInput = document.getElementById("login-student-password");
  const submitBtn = document.getElementById("btn-login-student-submit");

  const identifier = idInput && idInput.value.trim() ? idInput.value.trim() : "";
  const password = passInput && passInput.value.trim() ? passInput.value.trim() : "";

  if (!identifier) {
    showToast("⚠️ Enter your Mobile Number or Student ID!", "warning");
    if (idInput) idInput.focus();
    return false;
  }
  if (!password) {
    showToast("⚠️ Enter your account password!", "warning");
    if (passInput) passInput.focus();
    return false;
  }

  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in...";
  }

  try {
    const res = await fetch(`${API_BASE}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        identifier,
        password,
        role: "student"
      })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || data.status !== "success" || !data.user) {
      showToast(`❌ ${data.message || "Invalid mobile number / ID or password."}`, "error");
      if (passInput) {
        passInput.style.borderColor = "#ef4444";
        passInput.focus();
        setTimeout(() => { if (passInput) passInput.style.borderColor = ""; }, 2500);
      }
      return false;
    }

    const userObj = Object.assign({}, data.user, {
      sessionToken: data.session_token || ""
    });
    loginUser(userObj, data.wallet || null);
    showToast(`Welcome back, ${userObj.name}! (${userObj.phone || userObj.username})`, "success");
    return false;
  } catch (err) {
    showToast("❌ Server is not running. Start python run.py (or start.bat) and try again.", "error");
    return false;
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign In";
    }
  }
}

function quickPortalStudentLogin() {
  quickDemoStudentLogin();
}

function handlePortalWorkerLogin(e) {
  if (e) {
    try { e.preventDefault(); } catch (err) {}
    try { e.stopPropagation(); } catch (err) {}
  }
  const passInput = document.getElementById("login-worker-password") || document.getElementById("worker-password-input");
  const password = passInput ? passInput.value.trim() : "";

  if (verifyKitchenPassword(password)) {
    currentUser = { id: "usr_staff", role: "worker", name: "Kitchen Staff", username: "staff", isWorker: true };
    try {
      localStorage.setItem("savitha_user", JSON.stringify(currentUser));
    } catch (err) {}

    renderUserAuthSlot();
    applyRoleVisibility();
    performSwitchMode("manager");
    showToast("👨‍🍳 Kitchen Staff Verified! Welcome to Kitchen Dashboard.", "success");
    return false;
  } else {
    showToast("⚠️ Incorrect kitchen staff password. Please try again.", "warning");
    if (passInput) {
      passInput.focus();
      passInput.style.borderColor = "#ef4444";
      setTimeout(() => { if (passInput) passInput.style.borderColor = ""; }, 2500);
    }
    return false;
  }
}

function openAuthModal() {
  navigateToSection("login");
}

function closeAuthModal() {
  const modal = document.getElementById("auth-modal");
  if (modal) modal.classList.remove("show");
}

function showAuthTab(role) {
  switchLoginRoleTab(role);
}

function handleStudentFormSubmit(e) {
  handlePortalStudentLogin(e);
}

function quickGatewayStudentLogin() {
  quickPortalStudentLogin();
}

function handleGatewayStudentLogin(e) {
  handlePortalStudentLogin(e);
}

function handleStudentLogin(e) {
  handlePortalStudentLogin(e);
}

function quickStudentLogin() {
  quickPortalStudentLogin();
}

function handleWorkerLogin(e) {
  handlePortalWorkerLogin(e);
}

function handleGatewayWorkerLogin(e) {
  handlePortalWorkerLogin(e);
}

function logoutUser(redirectMode = "about") {
  if (currentUser) {
    saveUserData();
  }
  const wasWorker = currentUser && currentUser.role === "worker";
  currentUser = null;
  cart = {};
  myOrders = [];
  if (!wasWorker) {
    liveOrders = [];
  }
  activeCoupon = null;
  lastPlacedOrder = null;
  if (typeof pendingSandboxCheckout !== "undefined") pendingSandboxCheckout = null;
  if (typeof stopCheckoutGatewayPoller === "function") stopCheckoutGatewayPoller();

  try {
    localStorage.removeItem("savitha_user");
    sessionStorage.removeItem("savitha_user");
    localStorage.removeItem("savitha_student_active_order");
    localStorage.removeItem("savitha_my_orders");
    if (!wasWorker) localStorage.removeItem("savitha_live_orders");
  } catch (e) {}

  closeProfileModal();
  closeCartModal();
  closeMyOrdersModal();
  closeTokenModal();

  updateCartBar();
  updateMyOrdersCount();
  renderMyOrdersList();
  renderUserAuthSlot();
  applyRoleVisibility();
  updateWalletHeaderPill();
  performSwitchMode(redirectMode || "about");
  if (redirectMode !== "login") {
    showToast("Signed out.", "info");
  }
}

function switchUserAccount() {
  logoutUser("login");
  switchStudentAuthMode("signin");
  showToast("Sign in or create an account.", "info");
}

function returnToGateway() {
  performSwitchMode("login");
}

function handleBrandClick() {
  navigateToSection("about");
}

function applyRoleVisibility() {
  const isWorker = currentUser && currentUser.role === "worker";

  const kitchenElements = document.querySelectorAll(".kitchen-only, .btn-kitchen-access, #nav-btn-kitchen");
  kitchenElements.forEach(el => {
    el.style.display = isWorker ? "" : "none";
  });
}

function handleMenuAccessRequest() {
  if (!currentUser || !currentUser.role) {
    showToast("🔒 Please login first to view the food menu!", "info");
    performSwitchMode("login");
    return;
  }
  performSwitchMode("order");
}

function navigateToSection(target) {
  const navBtns = ["about", "login", "home", "feedback", "reviews", "kitchen"];
  navBtns.forEach(b => {
    const el = document.getElementById(`nav-btn-${b}`);
    if (el) el.classList.remove("active");
  });

  if (target === "about") {
    const el = document.getElementById("nav-btn-about");
    if (el) el.classList.add("active");
    performSwitchMode("about");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (target === "reviews") {
    performSwitchMode("about");
    const el = document.getElementById("nav-btn-reviews");
    if (el) el.classList.add("active");
    const sec = document.getElementById("reviews-section");
    if (sec && typeof sec.scrollIntoView === "function") {
      setTimeout(() => {
        try { sec.scrollIntoView({ behavior: "smooth", block: "start" }); } catch (err) {}
      }, 50);
    }
  } else if (target === "login") {
    const el = document.getElementById("nav-btn-login");
    if (el) el.classList.add("active");
    performSwitchMode("login");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (target === "home" || target === "order") {
    // STRICT LOGIN GUARD: Cannot view food menu without logging in
    if (!currentUser || !currentUser.role) {
      showToast("🔒 Please login first to view the canteen menu and order!", "warning");
      performSwitchMode("login");
      return;
    }

    if (currentUser && currentUser.role === "worker") {
      performSwitchMode("manager");
      return;
    }

    const el = document.getElementById("nav-btn-home");
    if (el) el.classList.add("active");
    performSwitchMode("order");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (target === "kitchen" || target === "manager") {
    if (!currentUser || currentUser.role !== "worker") {
      showToast("🔒 Kitchen Staff login required to access kitchen dashboard.", "warning");
      switchLoginRoleTab("worker");
      performSwitchMode("login");
      return;
    }
    performSwitchMode("manager");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function switchMainMode(mode) {
  if (mode === "manager") {
    if (!currentUser || currentUser.role !== "worker") {
      switchLoginRoleTab("worker");
      performSwitchMode("login");
      return;
    }
  }
  performSwitchMode(mode);
}

function performSwitchMode(mode) {
  // STRICT LOGIN GUARD: Without login, visitors cannot view the menu
  if ((mode === "order" || mode === "home") && (!currentUser || !currentUser.role)) {
    showToast("🔒 Please login first to view the canteen food menu!", "warning");
    performSwitchMode("login");
    return;
  }

  // If Kitchen Staff is logged in, navigate to manager dashboard
  if ((mode === "order" || mode === "home") && currentUser && currentUser.role === "worker") {
    performSwitchMode("manager");
    return;
  }

  const toggle = document.getElementById("main-view-toggle");
  const cartBtn = document.getElementById("header-cart-btn");
  const btnOrder = document.getElementById("btn-mode-order");
  const btnMgr = document.getElementById("btn-mode-manager");
  const viewAbout = document.getElementById("view-about");
  const viewLogin = document.getElementById("view-login");
  const viewOrder = document.getElementById("view-order");
  const viewMgr = document.getElementById("view-manager");
  const viewDisplay = document.getElementById("view-display");
  const floatingBar = document.getElementById("cart-floating-bar");

  // Deactivate all nav buttons
  const navBtns = ["about", "login", "home", "feedback", "reviews", "kitchen", "display"];
  navBtns.forEach(b => {
    const el = document.getElementById(`nav-btn-${b}`);
    if (el) el.classList.remove("active");
  });

  // Reset mobile bottom nav active states
  ["mob-nav-about", "mob-nav-menu", "mob-nav-orders", "mob-nav-cart", "mob-nav-share"].forEach(id => {
    const mEl = document.getElementById(id);
    if (mEl) mEl.classList.remove("active");
  });

  if (btnOrder) btnOrder.classList.remove("active");
  if (btnMgr) btnMgr.classList.remove("active");

  // Hide all primary views first
  if (viewAbout) viewAbout.style.display = "none";
  if (viewLogin) viewLogin.style.display = "none";
  if (viewOrder) viewOrder.style.display = "none";
  if (viewDisplay) viewDisplay.style.display = "none";
  if (viewMgr) {
    viewMgr.style.display = "none";
    viewMgr.classList.remove("show");
  }

  const navHome = document.getElementById("nav-btn-home");
  const navOrders = document.getElementById("btn-top-my-orders-nav");
  const navAbout = document.getElementById("nav-btn-about");
  const navLogin = document.getElementById("nav-btn-login");
  const navReviews = document.getElementById("nav-btn-reviews");
  const navKitchen = document.getElementById("nav-btn-kitchen");

  // Ensure modals are closed upon mode switch
  closeMyOrdersModal();
  closeCartModal();

  if (mode === "about") {
    // In About webpage, we should NOT be able to see Menu and My Orders!
    if (navAbout) navAbout.style.display = "inline-flex";
    if (navReviews) navReviews.style.display = "inline-flex";
    if (navHome) navHome.style.display = "none";
    if (navOrders) navOrders.style.display = "none";
    if (navKitchen) navKitchen.style.display = "none";
    if (navAbout) navAbout.classList.add("active");

    if (toggle) toggle.style.display = "none";
    if (cartBtn) cartBtn.style.display = "none";
    if (floatingBar) floatingBar.classList.remove("show");

    if (viewAbout) {
      viewAbout.style.display = "block";
      viewAbout.style.animation = "fadeIn 0.25s ease-out";
    }
    updateMobileBottomNavForContext("about");
    const mobAbout = document.getElementById("mob-nav-about");
    if (mobAbout) mobAbout.classList.add("active");
  } else if (mode === "login") {
    // In Login view, Menu and My Orders are strictly hidden
    if (navAbout) navAbout.style.display = "inline-flex";
    if (navReviews) navReviews.style.display = "inline-flex";
    if (navHome) navHome.style.display = "none";
    if (navOrders) navOrders.style.display = "none";
    if (navKitchen) navKitchen.style.display = "none";
    if (navLogin) navLogin.classList.add("active");

    if (toggle) toggle.style.display = "none";
    if (cartBtn) cartBtn.style.display = "none";
    if (floatingBar) floatingBar.classList.remove("show");

    // Clean inputs so previous user credentials never remain visible
    const phoneInput = document.getElementById("login-student-phone");
    if (phoneInput) phoneInput.value = "";
    const stuPwdInput = document.getElementById("login-student-password");
    if (stuPwdInput) stuPwdInput.value = "";
    const regName = document.getElementById("register-student-name");
    if (regName) regName.value = "";
    const regPhone = document.getElementById("register-student-phone");
    if (regPhone) regPhone.value = "";
    const regPwd = document.getElementById("register-student-password");
    if (regPwd) regPwd.value = "";
    const pwdInput = document.getElementById("login-worker-password");
    if (pwdInput) pwdInput.value = "";

    // Clear user chip in top nav if on login page
    const slot = document.getElementById("user-auth-slot");
    if (slot) {
      slot.innerHTML = `
        <button type="button" class="btn-top-login active" id="btn-top-login" onclick="navigateToSection('login')" title="Login to Savitha Canteen">
          <span class="top-login-icon">👤</span>
          <span class="top-login-text">Login</span>
        </button>
      `;
    }

    if (viewLogin) {
      viewLogin.style.display = "block";
      viewLogin.style.animation = "fadeIn 0.25s ease-out";
    }
    updateMobileBottomNavForContext("login");
  } else if (mode === "manager") {
    if (navAbout) navAbout.style.display = "none";
    if (navReviews) navReviews.style.display = "none";
    if (navHome) navHome.style.display = "none";
    if (navOrders) navOrders.style.display = "none";
    if (navKitchen) {
      navKitchen.style.display = "inline-flex";
      navKitchen.classList.add("active");
    }

    if (toggle) toggle.style.display = "flex";
    if (cartBtn) cartBtn.style.display = "none";
    if (btnMgr) btnMgr.classList.add("active");
    if (floatingBar) floatingBar.classList.remove("show");

    if (viewMgr) {
      viewMgr.style.display = "block";
      viewMgr.classList.add("show");
      viewMgr.style.animation = "fadeIn 0.25s ease-out";
    }
    updateMobileBottomNavForContext("manager", "orders");
    switchManagerTab("orders");
  } else if (mode === "display") {
    updateMobileBottomNavForContext("display");
    if (navHome) navHome.style.display = "none";
    if (navOrders) navOrders.style.display = "none";
    if (navKitchen) navKitchen.style.display = (currentUser && currentUser.role === "worker") ? "inline-flex" : "none";
    const navDisp = document.getElementById("nav-btn-display");
    if (navDisp) navDisp.classList.add("active");
    if (toggle) toggle.style.display = "none";
    if (cartBtn) cartBtn.style.display = "none";
    if (floatingBar) floatingBar.classList.remove("show");
    if (viewDisplay) {
      viewDisplay.style.display = "block";
      viewDisplay.style.animation = "fadeIn 0.25s ease-out";
    }
    renderDisplayBoard();
  } else {
    // Mode is "order" or "home" - Menu and My Orders are visible; hide About & Reviews after login
    if (navAbout) navAbout.style.display = "none";
    if (navReviews) navReviews.style.display = "none";
    if (navHome) {
      navHome.style.display = "inline-flex";
      navHome.classList.add("active");
    }
    if (navOrders) {
      navOrders.style.display = "inline-flex";
    }
    if (navKitchen) {
      navKitchen.style.display = (currentUser && currentUser.role === "worker") ? "inline-flex" : "none";
    }

    if (toggle) toggle.style.display = "flex";
    if (cartBtn) cartBtn.style.display = "flex";
    if (btnOrder) btnOrder.classList.add("active");

    if (viewOrder) {
      viewOrder.style.display = "block";
      viewOrder.style.animation = "fadeIn 0.25s ease-out";
    }
    updateMobileBottomNavForContext(mode);
    const mobMenu = document.getElementById("mob-nav-menu");
    if (mobMenu) mobMenu.classList.add("active");
    updateWalletHeaderPill();
    updateAlertToggleUI();
    const blockSel = document.getElementById("campus-block-select");
    if (blockSel) blockSel.value = selectedCampusBlock;
    renderDishes();
    updateCartBar();
    updateMyOrdersCount();
    renderLoyaltyStampCard();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// 7. REVIEWS & RATINGS (CUSTOM STAR SELECTION & CLEAN FEEDBACK)
// =========================================================================
function setSwiggyRating(rating) {
  currentSwiggyRating = rating;
  const ratingInput = document.getElementById("modal-fb-rating");
  if (ratingInput) ratingInput.value = rating;
  updateSwiggyStarDisplay(rating);
}

function hoverSwiggyRating(rating) {
  updateSwiggyStarDisplay(rating);
}

function resetSwiggyRatingHover() {
  updateSwiggyStarDisplay(currentSwiggyRating);
}

function updateSwiggyStarDisplay(rating) {
  const stars = document.querySelectorAll("#swiggy-star-row .swiggy-star");
  stars.forEach((s, idx) => {
    if (idx < rating) {
      s.classList.add("active");
      s.style.color = "#f59e0b";
    } else {
      s.classList.remove("active");
      s.style.color = "#d1d5db";
    }
  });

  const verbal = document.getElementById("swiggy-rating-verbal");
  if (verbal) {
    // Clean, direct star rating text without forced subjective descriptions
    verbal.textContent = `${rating} Star${rating > 1 ? 's' : ''}`;
    verbal.style.color = rating >= 4 ? "#10b981" : (rating === 3 ? "#f59e0b" : "#ef4444");
  }
}

function openAddReviewModal() {
  const modal = document.getElementById("add-review-modal");
  if (!modal) return;

  if (currentUser && currentUser.name) {
    const nameInput = document.getElementById("modal-fb-name");
    const yearInput = document.getElementById("modal-fb-year");
    if (nameInput && !nameInput.value) nameInput.value = currentUser.name;
    if (yearInput && !yearInput.value) yearInput.value = currentUser.year || "Student";
  }

  setSwiggyRating(5); // Default to 5 stars, freely changeable to 1, 2, 3, 4, 5
  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeAddReviewModal() {
  const modal = document.getElementById("add-review-modal");
  if (modal) modal.classList.remove("show");
}

function selectReviewRating(rating) {
  setSwiggyRating(rating);
}

function selectReviewCategoryChoice(cat, btn) {
  const catInput = document.getElementById("modal-fb-category");
  if (catInput) catInput.value = cat;
  const buttons = document.querySelectorAll(".fb-cat-choice");
  buttons.forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
}

async function handleWebsiteReviewSubmit(e) {
  if (e) e.preventDefault();
  const nameInput = document.getElementById("modal-fb-name");
  const yearInput = document.getElementById("modal-fb-year");
  const commentInput = document.getElementById("modal-fb-comment");
  const ratingInput = document.getElementById("modal-fb-rating");
  const categoryInput = document.getElementById("modal-fb-category");

  const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : "Student";
  const year = yearInput && yearInput.value.trim() ? yearInput.value.trim() : "Campus Dining";
  const comment = commentInput ? commentInput.value.trim() : "";
  const rating = ratingInput ? (parseInt(ratingInput.value) || 5) : 5;
  const category = categoryInput ? categoryInput.value : "Food & Service";

  if (!comment) {
    showToast("Please enter your review comment!", "warning");
    return;
  }

  const payload = {
    name,
    year,
    sem: year,
    rating,
    category,
    comment,
    date: new Date().toISOString().split("T")[0],
    timestamp: Date.now()
  };

  const submitBtn = document.getElementById("btn-submit-website-review");
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = "Posting Review...";
  }

  try {
    const res = await fetch(`${API_BASE}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const data = await res.json();
      if (data && data.feedback) {
        feedbackList.unshift(data.feedback);
      } else {
        feedbackList.unshift(payload);
      }
    } else {
      feedbackList.unshift(payload);
    }
  } catch (err) {
    feedbackList.unshift(payload);
  } finally {
    try {
      localStorage.setItem("savitha_feedback", JSON.stringify(feedbackList));
    } catch (e) {}

    renderFeedbackList();
    closeAddReviewModal();
    if (commentInput) commentInput.value = "";
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit Review";
    }

    showToast(`🎉 Thank you! Your ${rating}★ review has been added!`, "success");
  }
}

async function loadFeedback() {
  if (isBackendConnected) {
    try {
      const res = await fetch(`${API_BASE}/api/feedback`);
      if (res.ok) {
        const data = await res.json();
        if (data && Array.isArray(data.feedback)) {
          feedbackList = data.feedback;
        } else if (Array.isArray(data)) {
          feedbackList = data;
        }
      }
    } catch (e) {}
  }
  if (!feedbackList || feedbackList.length === 0) {
    try {
      const saved = localStorage.getItem("savitha_feedback");
      if (saved) feedbackList = JSON.parse(saved);
    } catch (err) {}
  }

  if (!feedbackList || feedbackList.length === 0) {
    feedbackList = [
      { name: "Rahul S.", year: "3rd Year CSE", rating: 5, category: "Fast Token Pickup", comment: "The token system is super fast! Placed order during lunch break and collected in 4 minutes without waiting.", date: "Today" },
      { name: "Priya M.", year: "2nd Year ECE", rating: 5, category: "Delicious Biryani", comment: "Chicken biryani portion is huge and taste is authentic. Best canteen food in the campus!", date: "Yesterday" },
      { name: "Prof. Arvind", year: "Faculty", rating: 4, category: "Morning Breakfast", comment: "Crispy masala dosa with hot sambar every morning. Very clean preparation and courteous staff.", date: "2 days ago" },
      { name: "Karthik R.", year: "Final Year Mech", rating: 5, category: "Zero Waste", comment: "Love how fresh the meals are prepared. The zero-wait pickup makes college life so much easier!", date: "3 days ago" }
    ];
  }

  renderFeedbackList();
}

function filterReviews(filterValue, btnEl) {
  currentReviewFilter = filterValue;
  const chips = document.querySelectorAll(".review-chip, .filter-chip");
  chips.forEach(c => c.classList.remove("active"));
  if (btnEl) btnEl.classList.add("active");
  renderFeedbackList();
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function renderFeedbackList() {
  const container = document.getElementById("reviews-cards-grid") || document.getElementById("feedback-cards-container");
  if (!container) return;

  let filtered = feedbackList;
  if (currentReviewFilter === 5 || currentReviewFilter === "5") {
    filtered = feedbackList.filter(f => parseInt(f.rating) === 5);
  } else if (currentReviewFilter === 4 || currentReviewFilter === "4") {
    filtered = feedbackList.filter(f => parseInt(f.rating) === 4);
  }

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:28px 16px; background:#f8fafc; border-radius:12px; border:1px dashed var(--border);">
        <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">No reviews found for this selection.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map(fb => {
    const initial = (fb.name || "S").trim().charAt(0).toUpperCase();
    const rating = parseInt(fb.rating) || 5;
    const fullStars = "★".repeat(rating);
    const emptyStars = "☆".repeat(Math.max(0, 5 - rating));

    return `
      <div class="fb-review-card animate-card" style="background:#ffffff; border:1.5px solid var(--border); border-radius:14px; padding:18px; box-shadow:var(--shadow-sm); display:flex; flex-direction:column; justify-content:space-between; transition:transform 0.25s, box-shadow 0.25s;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:10px; gap:8px;">
            <div style="display:flex; align-items:center; gap:10px;">
              <div style="width:38px; height:38px; min-width:38px; border-radius:50%; background:linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%); color:var(--primary); font-weight:900; font-size:1rem; display:flex; align-items:center; justify-content:center; border:1.5px solid #c7d2fe;">🎓</div>
              <div>
                <div style="font-weight:800; font-size:0.96rem; color:var(--text-main); display:flex; align-items:center; gap:6px;">
                  <span>${escapeHtml(fb.name || "Student Reviewer")}</span>
                  <span style="font-size:0.7rem; color:#10b981; background:#ecfdf5; border:1px solid #a7f3d0; padding:1px 6px; border-radius:999px; font-weight:700;">✓ Verified</span>
                </div>
                <div style="font-size:0.78rem; font-weight:700; color:var(--primary);">${escapeHtml(fb.sem || fb.year || "Sem 4 • Student")}</div>
              </div>
            </div>
            <div class="dish-stars-graphic" style="color:#f59e0b; font-size:1.1rem; letter-spacing:1px; white-space:nowrap;" title="${rating}/5 stars">
              <span>${fullStars}</span><span style="color:#cbd5e1;">${emptyStars}</span>
            </div>
          </div>
          <p style="font-size:0.88rem; color:var(--text-main); margin:0 0 12px 0; line-height:1.5; font-style:italic;">"${escapeHtml(fb.comment || "")}"</p>
        </div>
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.75rem; color:var(--text-muted); border-top:1px solid #f1f5f9; padding-top:10px;">
          <span style="background:#f1f5f9; padding:2px 8px; border-radius:6px; font-weight:600;">🏷️ ${escapeHtml(fb.category || "Dining")}</span>
          <span style="font-weight:600;">📅 ${escapeHtml(fb.date || "Recent")}</span>
        </div>
      </div>
    `;
  }).join('');
}

// =========================================================================
// 8. CANTEEN MANAGER AI PREDICTOR LOGIC & LIVE ORDERS
// =========================================================================
function switchManagerTab(tabName) {
  const tabs = ["orders", "pos", "inventory", "calc", "dailyplan", "stats", "history", "payments", "ops", "pwd", "pnl"];
  tabs.forEach(t => {
    const btn = document.getElementById(`subtab-${t}-btn`);
    const pane = document.getElementById(`manager-pane-${t}`) || document.getElementById(`mgr-tab-${t}`);
    if (btn) btn.classList.remove("active");
    if (pane) pane.style.display = "none";
  });

  const activeBtn = document.getElementById(`subtab-${tabName}-btn`);
  const activePane = document.getElementById(`manager-pane-${tabName}`) || document.getElementById(`mgr-tab-${tabName}`);
  if (activeBtn) activeBtn.classList.add("active");
  if (activePane) activePane.style.display = "block";

  if (tabName === "inventory") {
    renderInventoryDashboard();
    renderRawInventory();
  } else if (tabName === "orders") {
    fetchLiveOrdersFromBackend();
    renderLiveOrders();
  } else if (tabName === "pos") {
    renderPOSMenu();
    renderPOSCart();
  } else if (tabName === "payments") {
    renderManagerPaymentHistory();
  } else if (tabName === "ops") {
    renderOpsDashboard();
    loadAttendanceHistoryFromBackend();
  } else if (tabName === "calc") {
    runEasyKitchenPrediction(true);
  } else if (tabName === "history") {
    loadHistory();
    renderHistoryTable();
  } else if (tabName === "pnl") {
    loadAndRenderPnL();
  }
  updateMobileBottomNavForContext("manager", tabName);
}

function renderManagerPaymentHistory() {
  const upiBox = document.getElementById("mgr-upi-history-list");
  const manualBox = document.getElementById("mgr-manual-history-list");
  const upiTotalBadge = document.getElementById("mgr-upi-total-badge");
  const manualTotalBadge = document.getElementById("mgr-manual-total-badge");
  if (!upiBox || !manualBox) return;

  const { upiList, manualList } = getSeparatePaymentHistory();
  const upiSum = upiList.reduce((s, x) => s + Number(x.amount || 0), 0);
  const manualSum = manualList.reduce((s, x) => s + Number(x.amount || 0), 0);

  if (upiTotalBadge) upiTotalBadge.textContent = `₹${upiSum.toLocaleString("en-IN")} (${upiList.length})`;
  if (manualTotalBadge) manualTotalBadge.textContent = `₹${manualSum.toLocaleString("en-IN")} (${manualList.length})`;

  upiBox.innerHTML = upiList.length === 0
    ? `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:0.84rem;">No PhonePe / Paytm UPI payments recorded yet.</div>`
    : upiList.map(tx => `
        <div class="checklist-row">
          <div>
            <strong>${escapeHtml(tx.token)} • ${escapeHtml(tx.customerName)}</strong>
            <div style="font-size:0.74rem; color:#0369a1;">📱 ${escapeHtml(tx.paymentMethod)} • Ref: <code>${escapeHtml(tx.upiRef || "Verified")}</code></div>
            <div style="font-size:0.72rem; color:var(--text-muted);">🕒 ${escapeHtml(tx.time)}</div>
          </div>
          <strong style="font-size:0.98rem; color:#0284c7;">₹${tx.amount}</strong>
        </div>
      `).join("");

  manualBox.innerHTML = manualList.length === 0
    ? `<div style="padding:20px; text-align:center; color:var(--text-muted); font-size:0.84rem;">No Manual Pay transactions recorded yet. Use the form above to add one!</div>`
    : manualList.map(tx => {
        const isPaid = String(tx.paymentStatus || "").toLowerCase() === "paid";
        return `
          <div class="checklist-row">
            <div>
              <strong>${escapeHtml(tx.token)} • ${escapeHtml(tx.customerName)}</strong>
              <div style="font-size:0.74rem; color:#047857;">💵 ${escapeHtml(tx.paymentMethod)} (${escapeHtml(tx.paymentStatus)})</div>
              <div style="font-size:0.72rem; color:var(--text-muted);">🕒 ${escapeHtml(tx.time)}${tx.notes ? ` • ${escapeHtml(tx.notes)}` : ""}</div>
            </div>
            <div style="display:flex; align-items:center; gap:8px;">
              ${!isPaid ? `<button type="button" onclick="markManualOrderPaid('${tx.id}')" style="padding:4px 9px; font-size:0.72rem; border-radius:6px; border:none; background:#059669; color:#fff; font-weight:800; cursor:pointer;">✓ Mark Paid</button>` : ""}
              <strong style="font-size:0.98rem; color:#059669;">₹${tx.amount}</strong>
            </div>
          </div>
        `;
      }).join("");
}

function submitStaffManualPayment(e) {
  if (e) e.preventDefault();
  const nameEl = document.getElementById("staff-man-name");
  const tokenEl = document.getElementById("staff-man-token");
  const amtEl = document.getElementById("staff-man-amount");
  const methodEl = document.getElementById("staff-man-method");
  const notesEl = document.getElementById("staff-man-notes");

  const customerName = (nameEl?.value || "").trim() || "Walk-In Guest";
  let token = (tokenEl?.value || "").trim().toUpperCase();
  if (!token) token = `#M-${Math.floor(10 + Math.random() * 89)}`;
  if (!token.startsWith("#")) token = "#" + token;
  const amount = parseInt(amtEl?.value || "0", 10);
  if (!amount || amount <= 0) {
    showToast("Please enter a valid payment amount.", "warning");
    return;
  }
  const paymentMethod = methodEl?.value || "Manual Cash";
  const notes = (notesEl?.value || "").trim() || "Staff Manual Entry";
  const timeStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const manualOrder = {
    id: "man_" + Date.now(),
    token,
    userId: "staff_manual",
    username: "staff_manual",
    customer: customerName,
    customerName,
    customer_name: customerName,
    customerYear: notes,
    items: [{ dishId: "manual_entry", name: notes, qty: 1, price: amount }],
    total: amount,
    paymentMethod,
    paymentStatus: "Paid",
    paymentChannel: "Manual Pay",
    notes,
    counterNo: "Counter 1",
    blockName: selectedCampusBlock || "Main Dining Complex",
    orderSource: "Manual Staff",
    time: timeStr,
    status: "Picked Up",
    timestamp: Date.now()
  };

  recordPaymentHistoryEntry(manualOrder);
  liveOrders.unshift(manualOrder);
  try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (err) {}

  if (isBackendConnected) {
    fetch(`${API_BASE}/api/payments/manual`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(manualOrder)
    }).catch(() => {});
  }

  if (nameEl) nameEl.value = "";
  if (tokenEl) tokenEl.value = "";
  if (amtEl) amtEl.value = "";
  if (notesEl) notesEl.value = "";

  renderManagerPaymentHistory();
  renderLiveOrders();
  showToast(`💵 Manual payment ₹${amount} recorded for ${customerName} (${token})!`, "success");
}

function markManualOrderPaid(orderId) {
  const ord = liveOrders.find(o => o.id === orderId);
  if (ord) {
    ord.paymentStatus = "Paid";
    try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}
  }
  try {
    const manList = JSON.parse(localStorage.getItem("savitha_manual_history") || "[]");
    const m = manList.find(x => x.id === orderId);
    if (m) {
      m.paymentStatus = "Paid";
      localStorage.setItem("savitha_manual_history", JSON.stringify(manList));
    }
  } catch (e) {}
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/payments/manual/${orderId}/mark-paid`, { method: "POST" }).catch(() => {});
  }
  renderManagerPaymentHistory();
  renderLiveOrders();
  showToast("✓ Marked manual payment as Paid!", "success");
}

async function fetchLiveOrdersFromBackend() {
  const isWorker = currentUser && currentUser.role === "worker";
  // Never fetch other people's orders if nobody is signed in
  if (!currentUser || (!isWorker && !currentUser.id)) return;
  if (isWorker && !currentUser.id) {
    currentUser.id = "usr_staff";
    currentUser.isWorker = true;
  }

  try {
    let url = `${API_BASE}/api/orders`;
    if (!isWorker) {
      const qp = new URLSearchParams();
      qp.set("user_id", currentUser.id);
      const cleanPhone = String(currentUser.phone || "").replace(/\D/g, "").slice(-10);
      if (cleanPhone.length === 10) qp.set("phone", cleanPhone);
      url = `${API_BASE}/api/orders?${qp.toString()}`;
    }

    const res = await fetch(url);
    if (res.ok) {
      isBackendConnected = true;
      const data = await res.json();
      const orders = Array.isArray(data) ? data : (data.orders || []);
      if (Array.isArray(orders)) {
        if (isWorker) {
          const normalized = orders.map(backendOrder => {
            if (!backendOrder.customer && backendOrder.customerName) {
              backendOrder.customer = backendOrder.customerName;
            }
            return backendOrder;
          });
          const backendIds = new Set(normalized.map(o => o.id));
          const nowMs = Date.now();
          // Preserve any brand-new local POS/order created in the last 10s not yet reflected
          const freshLocalOnly = liveOrders.filter(o =>
            o && o.id && !backendIds.has(o.id) &&
            (nowMs - Number(o.timestamp || 0)) < 10000 &&
            !isOrderDeliveredOrClosed(o)
          );
          const merged = [...freshLocalOnly, ...normalized];
          merged.sort((a, b) => Number(b.timestamp || 0) - Number(a.timestamp || 0));

          const prevSig = liveOrders.map(o => `${o.id}:${o.status}:${o.paymentStatus}:${o.otpVerifiedAt || ""}`).join("|");
          const nextSig = merged.map(o => `${o.id}:${o.status}:${o.paymentStatus}:${o.otpVerifiedAt || ""}`).join("|");
          liveOrders = merged;

          const container = document.getElementById("live-orders-container");
          const containerNeedsRender = !!(container && !container.querySelector(".live-order-card") && merged.some(o => !isOrderDeliveredOrClosed(o)));
          if (prevSig !== nextSig || containerNeedsRender) {
            try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}
            renderLiveOrders();
            updateLiveOrderBadge();
            renderDisplayBoard();
          }
          return;
        }

        let myOrdersChanged = false;
        orders.forEach(backendOrder => {
          if (!backendOrder.customer && backendOrder.customerName) {
            backendOrder.customer = backendOrder.customerName;
          }
          // Sync updated status into logged-in user's isolated myOrders
          if (currentUser && currentUser.id && isOrderForUser(backendOrder, currentUser)) {
            const mOrd = myOrders.find(m => m.id === backendOrder.id || m.token === backendOrder.token);
            if (mOrd) {
              if (mOrd.status !== backendOrder.status || mOrd.otpVerifiedAt !== backendOrder.otpVerifiedAt) {
                const wasCooking = String(mOrd.status || "").toLowerCase().includes("cook");
                Object.assign(mOrd, backendOrder);
                if (wasCooking && String(backendOrder.status || "").toLowerCase().includes("ready")) {
                  notifyOrderReady(mOrd);
                }
                myOrdersChanged = true;
              }
            } else if (!isOrderDeliveredOrClosed(backendOrder)) {
              myOrders.unshift(backendOrder);
              myOrdersChanged = true;
            }
          }
        });
        if (myOrdersChanged) {
          saveUserData();
          updateMyOrdersCount();
          renderMyOrdersList();
        }
      }
    }
  } catch (err) {}
}

function updateLiveOrderBadge() {
  const badge = document.getElementById("live-order-badge");
  const count = liveOrders.filter(isPrepOrder).length;
  if (badge) {
    badge.textContent = count;
  }
}

let currentLiveOrderFilter = "all";

function syncLiveOrderFilterButtons(activeOrders, prepOrders, readyOrders) {
  const allBtn = document.getElementById("order-filter-all");
  const prepBtn = document.getElementById("order-filter-prep");
  const readyBtn = document.getElementById("order-filter-ready");
  const mode = currentLiveOrderFilter === "cooking" ? "prep" : currentLiveOrderFilter;
  if (allBtn) {
    allBtn.textContent = `All (${activeOrders.length})`;
    allBtn.classList.toggle("active", mode === "all");
  }
  if (prepBtn) {
    prepBtn.textContent = `⏳ Prep (${prepOrders.length})`;
    prepBtn.classList.toggle("active", mode === "prep");
  }
  if (readyBtn) {
    readyBtn.textContent = `✅ Ready (${readyOrders.length})`;
    readyBtn.classList.toggle("active", mode === "ready");
  }
}

function filterLiveOrders(status, btn) {
  currentLiveOrderFilter = status === "cooking" ? "prep" : (status || "all");
  document.querySelectorAll("#order-filter-all, #order-filter-prep, #order-filter-ready")
    .forEach(el => el.classList.remove("active"));
  const targetBtn = btn || document.getElementById(`order-filter-${currentLiveOrderFilter}`);
  if (targetBtn) targetBtn.classList.add("active");
  renderLiveOrders();
}

async function clearAllLiveOrders() {
  const scope = currentLiveOrderFilter === "cooking" ? "prep" : (currentLiveOrderFilter || "all");
  const activeOrders = liveOrders.filter(o => !isOrderDeliveredOrClosed(o));
  const targetOrders = scope === "ready"
    ? activeOrders.filter(isReadyOrder)
    : (scope === "prep" ? activeOrders.filter(isPrepOrder) : activeOrders);

  if (targetOrders.length === 0) {
    const emptyMsg = scope === "ready"
      ? "No Ready orders to clear."
      : (scope === "prep" ? "No Prep orders to clear." : "Live orders feed is already empty.");
    showToast(emptyMsg, "info");
    return;
  }

  const label = scope === "ready" ? "Ready" : (scope === "prep" ? "Prep" : "active");
  if (typeof confirm === "function" && !confirm(`Clear ${targetOrders.length} ${label} order(s) from the Live Orders Feed?`)) {
    return;
  }

  const targetIds = new Set(targetOrders.map(o => o.id));
  liveOrders.forEach(o => {
    if (targetIds.has(o.id)) o.status = "Cleared";
  });
  try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}

  renderLiveOrders();
  updateLiveOrderBadge();
  renderDisplayBoard();

  try {
    await fetch(`${API_BASE}/api/orders/clear`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ scope })
    });
  } catch (e) {}

  showToast(`🗑️ Cleared ${targetOrders.length} ${label} order ticket(s).`, "info");
}

function renderLiveOrders() {
  const container = document.getElementById("live-orders-container");

  // Hide delivered / handed-over / cancelled / cleared / unpaid tickets from active Live Orders queue
  const activeOrders = liveOrders.filter(o => !isOrderDeliveredOrClosed(o));
  const prepOrders = activeOrders.filter(isPrepOrder);
  const readyOrders = activeOrders.filter(isReadyOrder);
  syncLiveOrderFilterButtons(activeOrders, prepOrders, readyOrders);

  if (!container) return;

  let orders = activeOrders;
  if (currentLiveOrderFilter === "prep" || currentLiveOrderFilter === "cooking") {
    orders = prepOrders;
  } else if (currentLiveOrderFilter === "ready") {
    orders = readyOrders;
  }

  if (orders.length === 0) {
    const emptyText = currentLiveOrderFilter === "ready"
      ? "No orders marked Ready yet. Click 'Call Token (Ready)' on a cooking order."
      : (currentLiveOrderFilter === "prep" || currentLiveOrderFilter === "cooking"
        ? "No orders currently preparing in the kitchen."
        : "No live orders in this category.");
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:32px 16px; background:#f8fafc; border-radius:12px; border:1px dashed var(--border);">
        <p style="color:var(--text-muted); font-size:0.9rem; margin:0;">${emptyText}</p>
      </div>
    `;
    return;
  }

  container.innerHTML = orders.map(ord => {
    const sLower = String(ord.status || "").toLowerCase();
    const isPickedUp = sLower.includes("picked");
    const isReady = isPickedUp || sLower.includes("ready");
    const statusBg = isReady ? "#dcfce7" : (sLower === "confirmed" ? "#dbeafe" : "#fef3c7");
    const statusColor = isReady ? "#16a34a" : (sLower === "confirmed" ? "#1d4ed8" : "#d97706");
    const actionBtn = isPickedUp
      ? `<span style="font-size:0.8rem; color:#059669; font-weight:800;">🎉 Collected</span>`
      : (isReady
        ? `<button type="button" class="btn-calc" onclick="markOrderPickedUp('${ord.id}')" style="padding:6px 12px; font-size:0.8rem; background:#4f46e5; color:#fff; border:none; border-radius:8px; cursor:pointer;">✓ Hand Over</button>`
        : `<button type="button" class="btn-calc" onclick="markOrderReady('${ord.id}')" style="padding:6px 14px; font-size:0.82rem; background:linear-gradient(135deg, #10b981 0%, #059669 100%); color:#fff; border:none; border-radius:8px; cursor:pointer;">
             <span>🔔</span> Call Token (Ready)
           </button>`);

    const itemsRows = (ord.items || []).map(i => `
      <div style="display:flex; justify-content:space-between; font-size:0.84rem; padding:2px 0;">
        <span>${i.qty}x ${escapeHtml(i.name)}</span>
        <strong>₹${Number(i.price || 0) * Number(i.qty || 1)}</strong>
      </div>
    `).join("");

    let studentName = ord.customer || ord.customerName || ord.customer_name;
    if (!studentName || studentName.toLowerCase() === "student") {
      studentName = "Student Order";
    }
    const studentYear = ord.customerYear || ord.customer_year || ord.year || "";
    const studentPhone = ord.customerPhone || ord.customer_phone || ord.phone || "";

    const yearTag = studentYear
      ? `<span style="display:inline-block; background:#e0f2fe; color:#0369a1; font-size:0.75rem; font-weight:700; padding:2px 8px; border-radius:6px; margin-left:6px;">${escapeHtml(studentYear)}</span>`
      : "";

    const phoneTag = studentPhone
      ? `<span style="font-size:0.78rem; color:var(--text-muted); margin-left:6px;">📞 ${escapeHtml(studentPhone)}</span>`
      : "";

    const sourceBadge = ord.orderSource === "POS"
      ? `<span style="font-size:0.7rem; background:#ede9fe; color:#6d28d9; padding:2px 7px; border-radius:6px; font-weight:800;">🧾 POS</span>`
      : "";

    const payStatusUpper = String(ord.paymentStatus || "").toUpperCase();
    const payBadgeColor = payStatusUpper === "PAID" ? "#15803d" : "#b45309";
    const payBadgeBg = payStatusUpper === "PAID" ? "#dcfce7" : "#fef3c7";
    const payRef = ord.razorpayPaymentId || ord.upiRef || "";

    return `
      <div class="live-order-card" style="background:#ffffff; border:1.5px solid var(--border); border-radius:12px; padding:14px; margin-bottom:12px; box-shadow:var(--shadow-sm);">
        <div class="live-order-top" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:6px;">
          <div style="display:flex; align-items:center; gap:8px; min-width:0; flex:1;">
            <span class="live-order-token" style="font-size:1.05rem; font-weight:900; color:var(--primary); background:#eef2ff; padding:4px 9px; border-radius:8px; border:1px solid #c7d2fe; white-space:nowrap; flex-shrink:0;">${ord.token}</span>
            <div style="display:flex; align-items:center; flex-wrap:wrap; gap:4px; min-width:0;">
              <span style="font-weight:800; font-size:0.95rem; color:var(--text-main);">👤 ${escapeHtml(studentName)}</span>
              ${yearTag}
              ${phoneTag}
              ${sourceBadge}
            </div>
          </div>
          <span style="font-size:0.75rem; font-weight:800; padding:3px 9px; border-radius:999px; background:${statusBg}; color:${statusColor}; white-space:nowrap; flex-shrink:0;">
            ${escapeHtml(ord.status)}
          </span>
        </div>
        <div style="font-size:0.76rem; color:#4f46e5; font-weight:700; margin-bottom:6px; line-height:1.4;">
          📍 ${escapeHtml(ord.deliveryLocation || `${ord.blockName || "Main Dining Complex"} • ${ord.counterNo || "Counter 1"}`)}
        </div>
        <div style="font-size:0.75rem; margin-bottom:8px; display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <span style="background:${payBadgeBg}; color:${payBadgeColor}; font-weight:800; padding:2px 8px; border-radius:999px;">
            💳 ${escapeHtml(ord.paymentStatus || "Pending")} • ${escapeHtml(ord.paymentMethod || "Razorpay")}
          </span>
          ${ord.otpVerifiedAt ? `<span style="background:#dcfce7; color:#15803d; border:1px solid #86efac; font-weight:900; padding:2px 8px; border-radius:999px;">🔐 OTP Verified</span>` : ""}
          ${payRef ? `<span style="color:#475569; font-weight:700; font-family:monospace;">Ref: ${escapeHtml(payRef)}</span>` : ""}
        </div>
        <div style="background:#f8fafc; border:1px solid #f1f5f9; border-radius:8px; padding:6px 10px; margin-bottom:10px;">
          ${itemsRows || '<div style="font-size:0.84rem;">Dishes</div>'}
        </div>
        <div class="live-order-footer" style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #f1f5f9; padding-top:8px; gap:8px; flex-wrap:wrap;">
          <span style="font-weight:800; font-size:0.92rem; color:var(--primary);">₹${ord.total} <span style="font-size:0.75rem; color:var(--text-muted); font-weight:normal;">(${ord.time || "Just now"})</span></span>
          <div class="live-order-actions" style="display:flex; gap:6px; align-items:center; flex-wrap:wrap;">
            ${studentPhone ? `<button type="button" onclick="openStudentWhatsApp('${ord.id}')" style="padding:6px 10px; font-size:0.78rem; background:#dcfce7; border:1px solid #86efac; color:#15803d; border-radius:8px; cursor:pointer; font-weight:800; white-space:nowrap;" title="Message ${escapeHtml(studentName)} on WhatsApp">💬 WhatsApp</button>` : ""}
            <button type="button" onclick="printOrderKOT('${ord.id}')" style="padding:6px 10px; font-size:0.78rem; background:#f1f5f9; border:1px solid #cbd5e1; color:#0f172a; border-radius:8px; cursor:pointer; font-weight:700; white-space:nowrap;">🖨️ KOT</button>
            ${actionBtn}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function openStudentWhatsApp(orderId) {
  const ord = liveOrders.find(o => o.id === orderId || o.token === orderId);
  if (!ord) {
    showToast("Order details not found.", "warning");
    return;
  }
  const rawPhone = String(ord.customerPhone || ord.customer_phone || ord.phone || "").trim();
  const digits = formatPhoneDigitsForOtp(rawPhone);
  if (digits.length < 10) {
    showToast("No valid student mobile number on this order.", "warning");
    return;
  }

  let studentName = ord.customer || ord.customerName || ord.customer_name || "Student";
  if (studentName.toLowerCase() === "student") studentName = "Student";
  const itemsStr = (ord.items || []).map(i => `${i.qty}x ${i.name}`).join(", ") || "Food Items";
  const statusStr = ord.status || "Preparing";
  const counterStr = ord.counterNo || "Counter 1";
  const blockStr = ord.blockName || "Savitha Canteen";

  const msg = `Hi ${studentName}, your Savitha Canteen (${blockStr}) order *${ord.token}* (${itemsStr} • ₹${ord.total}) is currently *${statusStr}* at *${counterStr}*. Where are you right now? Please share your location or let us know when you're coming to collect!`;
  const waUrl = `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
  showToast(`💬 Opening WhatsApp for ${studentName}...`, "success");
}

function markOrderReady(orderId) {
  const target = liveOrders.find(o => o.id === orderId || o.token === orderId);
  if (target) {
    target.status = "Ready";
    try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}

    // Update in myOrders too if matches
    const myMatch = myOrders.find(o => o.id === orderId || o.token === orderId);
    if (myMatch) {
      myMatch.status = "Ready";
      if (currentUser && currentUser.id) {
        try { localStorage.setItem(`savitha_my_orders_${currentUser.id}`, JSON.stringify(myOrders)); } catch (e) {}
      }
      renderMyOrdersList();
    }

    try {
      fetch(`${API_BASE}/api/orders/${target.id}/ready`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Ready" })
      }).catch(() => {});
    } catch (e) {}

    renderLiveOrders();
    updateLiveOrderBadge();
    renderDisplayBoard();
    notifyOrderReady(target);
  }
}

function markOrderPickedUp(orderId) {
  const target = liveOrders.find(o => o.id === orderId || o.token === orderId);
  const myMatch = myOrders.find(o => o.id === orderId || o.token === orderId);
  const resolvedId = target ? target.id : (myMatch ? myMatch.id : orderId);
  const resolvedToken = target ? target.token : (myMatch ? myMatch.token : orderId);

  if (target) {
    target.status = "Picked Up";
    try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}
  }
  if (myMatch) {
    myMatch.status = "Picked Up";
    saveUserData();
  }
  updateMyOrdersCount();
  renderMyOrdersList();

  fetch(`${API_BASE}/api/orders/${resolvedId}/status`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status: "Picked Up" })
  }).catch(() => {});
  renderLiveOrders();
  updateLiveOrderBadge();
  renderDisplayBoard();
  showToast(`🎉 Token ${resolvedToken} delivery completed & cleared from active list!`, "success");
}

function confirmTokenInKitchen(tokenQuery) {
  const input = document.getElementById("mgr-token-search-input");
  const query = (tokenQuery || (input ? input.value : "")).trim().toUpperCase().replace("#", "");
  if (!query) {
    showToast("Please enter a token number (e.g. A-14)", "info");
    return;
  }
  const target = liveOrders.find(o => o.token.toUpperCase().replace("#", "") === query && !isOrderDeliveredOrClosed(o));
  if (target) {
    markOrderPickedUp(target.id);
    if (input) input.value = "";
  } else {
    showToast(`Token #${query} not found in active live orders queue.`, "warning");
  }
}

function initManagerDefaults() {
  const dateInput = document.getElementById("calc-date");
  if (dateInput && !dateInput.value) {
    const today = new Date().toISOString().split("T")[0];
    dateInput.value = today;
  }
}

let selectedKitchenDishName = "Veg Biryani";

const KITCHEN_DISH_BASE_AVG = {
  "Veg Biryani": 48,
  "Chicken Biryani": 62,
  "Masala Dosa": 45,
  "Idli Vada Combo": 50,
  "Golden Puri Bhaji": 44,
  "Paneer Thali": 36,
  "Paneer Butter Masala & Roti": 42,
  "Chole Bhature": 44,
  "South Indian Curd Rice": 34,
  "Veg Fried Rice": 38,
  "Egg Fried Rice": 40,
  "Veg Hakka Noodles": 48,
  "Chicken Kathi Roll": 46,
  "Paneer Tikka Kathi Roll": 40,
  "Mumbai Pav Bhaji": 52,
  "Samosa & Cutting Chai": 75,
  "Crispy Onion Pakoda": 55,
  "Cheese Masala Maggi": 58,
  "Grilled Cheese Sandwich": 32,
  "Thick Cold Coffee": 42,
  "Royal Mango Lassi": 30,
  "Fresh Sparkling Lime Soda": 28,
  "Hot Gulab Jamun": 60,
  "Brownie with Ice Cream": 32
};

let lastKitchenPrediction = {
  dishName: "Veg Biryani",
  predicted: 48,
  recommended: 50
};

function syncKitchenPlateInputs(dishName) {
  const baseAvg = KITCHEN_DISH_BASE_AVG[dishName] || 42;
  const prevDayEl = document.getElementById("kitchen-prev-day-input");
  const prevWeekEl = document.getElementById("kitchen-prev-week-input");
  if (prevDayEl) prevDayEl.value = baseAvg;
  if (prevWeekEl) prevWeekEl.value = baseAvg;
}

function selectKitchenDish(dishName, el) {
  selectedKitchenDishName = dishName || "Veg Biryani";
  if (el) {
    document.querySelectorAll(".dish-select-btn").forEach(b => b.classList.remove("active"));
    el.classList.add("active");
  }
  const disp = document.getElementById("selected-dish-display");
  if (disp) {
    disp.textContent = `🍛 Selected: ${selectedKitchenDishName}`;
  }
  syncKitchenPlateInputs(selectedKitchenDishName);
  runEasyKitchenPrediction();
}

function selectDishForKitchenCalc(dishId) {
  const dish = DISHES.find(d => d.id === dishId);
  if (dish) {
    selectedKitchenDishName = dish.name;
  }
  const disp = document.getElementById("selected-dish-display");
  if (dish && disp) {
    disp.textContent = `🍛 Selected: ${dish.name}`;
  }
  syncKitchenPlateInputs(selectedKitchenDishName);
  runEasyKitchenPrediction();
}

async function runEasyKitchenPrediction(silent = false) {
  const dishName = selectedKitchenDishName || "Veg Biryani";
  const defaultAvg = KITCHEN_DISH_BASE_AVG[dishName] || 42;
  const prevDayEl = document.getElementById("kitchen-prev-day-input");
  const prevWeekEl = document.getElementById("kitchen-prev-week-input");
  const rawDay = prevDayEl ? parseInt(prevDayEl.value, 10) : NaN;
  const rawWeek = prevWeekEl ? parseInt(prevWeekEl.value, 10) : NaN;
  const prevDaySales = Number.isFinite(rawDay) && rawDay > 0 ? Math.min(1000, rawDay) : defaultAvg;
  const prevWeekSales = Number.isFinite(rawWeek) && rawWeek > 0 ? Math.min(1000, rawWeek) : prevDaySales;
  const avgSales = Math.round((prevDaySales + prevWeekSales) / 2);

  const ctxSel = document.getElementById("kitchen-predict-context");
  const weatherSel = document.getElementById("kitchen-predict-weather");
  const contextVal = (ctxSel && ctxSel.value) || "weekday";
  const weather = (weatherSel && weatherSel.value) || "Sunny";

  let dayOfWeek = "Wednesday";
  let isHoliday = 0;
  let specialEvent = "None";

  if (contextVal === "friday") {
    dayOfWeek = "Friday";
  } else if (contextVal === "holiday") {
    dayOfWeek = "Saturday";
    isHoliday = 1;
  } else if (contextVal === "fest") {
    dayOfWeek = "Friday";
    specialEvent = "College Fest";
  } else if (contextVal === "sports") {
    dayOfWeek = "Friday";
    specialEvent = "Sports Meet";
  }

  // Canonical dish mapping so category-trained tree features (weather/event/holiday) apply across all 24 dishes
  let apiFoodItem = "Veg Biryani";
  if (dishName === "Chicken Biryani" || dishName === "Chicken Kathi Roll") {
    apiFoodItem = "Chicken Biryani";
  } else if (dishName === "Samosa & Cutting Chai" || dishName === "Crispy Onion Pakoda" || dishName === "Cheese Masala Maggi" || dishName === "Hot Gulab Jamun") {
    apiFoodItem = "Samosa & Chai";
  } else if (dishName === "Masala Dosa" || dishName === "Idli Vada Combo" || dishName === "Golden Puri Bhaji" || dishName === "South Indian Curd Rice") {
    apiFoodItem = "Masala Dosa";
  } else if (dishName === "Paneer Thali" || dishName === "Paneer Butter Masala & Roti" || dishName === "Paneer Tikka Kathi Roll") {
    apiFoodItem = "Paneer Thali";
  } else if (dishName === "Chole Bhature" || dishName === "Mumbai Pav Bhaji") {
    apiFoodItem = "Chole Bhature";
  } else if (dishName === "Veg Fried Rice" || dishName === "Egg Fried Rice" || dishName === "Veg Hakka Noodles") {
    apiFoodItem = "Fried Rice";
  } else if (dishName === "Grilled Cheese Sandwich" || dishName === "Thick Cold Coffee" || dishName === "Royal Mango Lassi" || dishName === "Fresh Sparkling Lime Soda" || dishName === "Brownie with Ice Cream") {
    apiFoodItem = "Sandwich";
  }

  const payload = {
    food_item: apiFoodItem,
    day_of_week: dayOfWeek,
    weather: weather,
    is_holiday: isHoliday,
    special_event: specialEvent,
    previous_day_sales: prevDaySales,
    previous_week_sales: prevWeekSales
  };

  const portionsEl = document.getElementById("kitchen-recommended-portions");
  const noteEl = document.getElementById("kitchen-recommendation-note");
  const stockBtn = document.getElementById("kitchen-update-stock-btn");

  let result = null;
  try {
    const res = await fetch(`${API_BASE}/api/predict`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      result = await res.json();
    }
  } catch (e) {}

  if (!result || result.status !== "success") {
    if (typeof FoodMLClientEngine !== "undefined") {
      result = FoodMLClientEngine.predict({ ...payload, food_item: dishName });
    }
  }

  if (!result) return;
  const recommended = Number(result.recommended_portions || avgSales);
  const predicted = Number(result.predicted_quantity || avgSales);
  const staticGuess = Math.round(avgSales * 1.15);
  const savedPlates = staticGuess - recommended;

  lastKitchenPrediction = {
    dishName,
    predicted,
    recommended
  };

  if (portionsEl) {
    portionsEl.textContent = `${recommended} Portions`;
  }
  if (stockBtn) {
    stockBtn.innerHTML = `<span>📦</span> Update Stock (${recommended} Plates)`;
  }
  if (noteEl) {
    if (isHoliday === 1 || savedPlates >= 4) {
      noteEl.textContent = `Random Forest predicted ${predicted} plates (+${result.buffer_percentage || 3}% buffer). Avoids cooking ~${Math.max(4, savedPlates)} extra plates so leftover food is not wasted!`;
    } else if (specialEvent !== "None" || (weather === "Rainy" && recommended > avgSales)) {
      noteEl.textContent = `Surge forecast: cook ${recommended} plates (+${result.buffer_percentage || 8}% buffer vs ~${avgSales} avg) so ${dishName} doesn't sell out mid-break.`;
    } else {
      noteEl.textContent = `Random Forest predicted ${predicted} plates + ${result.buffer_portions || 2} buffer (${recommended} total) vs ~${staticGuess} unguided guess — helps cut daily food waste.`;
    }
  }

  if (!silent) {
    showToast(`🤖 ${dishName}: Cook ${recommended} portions (Random Forest AI)`, "info");
  }
}

async function updateAndPredictKitchenDish() {
  const dishName = selectedKitchenDishName || "Veg Biryani";
  const prevDayEl = document.getElementById("kitchen-prev-day-input");
  const prevWeekEl = document.getElementById("kitchen-prev-week-input");
  const rawDay = prevDayEl ? parseInt(prevDayEl.value, 10) : NaN;
  const rawWeek = prevWeekEl ? parseInt(prevWeekEl.value, 10) : NaN;

  if (!Number.isFinite(rawDay) || rawDay <= 0 || !Number.isFinite(rawWeek) || rawWeek <= 0) {
    showToast("Please enter valid plate counts (at least 1 plate).", "warning");
    return;
  }

  const clampedDay = Math.min(1000, rawDay);
  const clampedWeek = Math.min(1000, rawWeek);
  const newAvg = Math.round((clampedDay + clampedWeek) / 2);
  KITCHEN_DISH_BASE_AVG[dishName] = newAvg;
  if (prevDayEl) prevDayEl.value = clampedDay;
  if (prevWeekEl) prevWeekEl.value = clampedWeek;

  const activeHint = document.querySelector(".dish-select-btn.active .dish-base-hint");
  if (activeHint) {
    activeHint.textContent = `Avg: ~${newAvg}`;
  }

  await runEasyKitchenPrediction(false);
}

async function applyPredictionToKitchenStock() {
  const dishName = (lastKitchenPrediction && lastKitchenPrediction.dishName) || selectedKitchenDishName || "Veg Biryani";
  const recommended = Math.max(1, parseInt((lastKitchenPrediction && lastKitchenPrediction.recommended) || 0, 10) || (KITCHEN_DISH_BASE_AVG[dishName] || 42));
  const dish = DISHES.find(d => d.name === dishName);

  if (dish) {
    updateItemStock(dish.id, recommended);
    try {
      await fetch(`${API_BASE}/api/inventory/update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          dish_id: dish.id,
          dish_name: dish.name,
          category: dish.category,
          price: dish.price,
          stock: recommended,
          threshold: 10
        })
      });
    } catch (e) {}
    showToast(`✅ Kitchen stock for ${dish.name} updated to ${recommended} plates!`, "success");
  } else {
    showToast(`Updated target portions for ${dishName}: ${recommended} plates`, "info");
  }
}

function handleStaffPasswordChange(e) {
  if (e) {
    try { e.preventDefault(); } catch (err) {}
  }
  const curInput = document.getElementById("current-pwd-input");
  const newInput = document.getElementById("new-pwd-input");

  const cur = curInput ? curInput.value.trim() : "";
  const newP = newInput ? newInput.value.trim() : "";

  if (!verifyKitchenPassword(cur)) {
    showToast("Current password incorrect!", "warning");
    return;
  }
  if (!newP || newP.length < 4) {
    showToast("New password must be at least 4 characters!", "warning");
    return;
  }

  setKitchenStaffPassword(newP);
  if (curInput) curInput.value = "";
  if (newInput) newInput.value = "";
  showToast("🔐 Staff password updated successfully!", "success");
}

function loadHistory() {
  try {
    const saved = localStorage.getItem("canteen_history");
    historyRecords = saved ? JSON.parse(saved) : [];
  } catch (e) {
    historyRecords = [];
  }
}

function renderHistoryTable() {
  const tbody = document.getElementById("history-table-body");
  if (!tbody) return;

  if (historyRecords.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; color:var(--text-muted); padding:20px;">No calculation history recorded yet. Run a prediction to save records!</td></tr>`;
    return;
  }

  let html = "";
  historyRecords.slice(-15).reverse().forEach(r => {
    html += `
      <tr>
        <td>${r.date || "N/A"}</td>
        <td><strong>${r.food_item || "N/A"}</strong></td>
        <td>${r.predicted_portions || 0}</td>
        <td>${r.batch_prep_kg || 0} kg</td>
        <td>${r.weather || "N/A"}</td>
        <td>${r.is_holiday ? "Yes" : "No"}</td>
        <td><span class="status-pill status-ready" style="font-size:0.75rem;">Verified</span></td>
      </tr>
    `;
  });
  tbody.innerHTML = html;
}

// =========================================================================
// 8B. KITCHEN PROFIT & LOSS (P&L) AND WEEKLY COMPARISON ENGINE
// =========================================================================
const DEFAULT_PNL_DATA = {
  status: "success",
  current_month: "September 2026",
  currency: "INR",
  summary: {
    total_monthly_revenue: 528400,
    total_cogs_ingredients: 284160,
    total_operating_overhead: 68740,
    total_monthly_expenses: 352900,
    total_monthly_profit: 175500,
    average_margin_percent: 33.2,
    total_waste_prevented_savings: 58400
  },
  weeks: [
    {
      id: "week1",
      label: "Week 1",
      date_range: "Aug 31 – Sep 06",
      orders_count: 1045,
      gross_revenue: 118200,
      ingredient_cogs: 64800,
      overhead_costs: 15800,
      total_expenses: 80600,
      net_profit: 37600,
      margin_percent: 31.8,
      waste_saved: 11200,
      wow_growth: 0.0,
      status: "Profitable",
      status_badge: "🟢 Normal Week",
      peak_day: "Wednesday",
      top_selling_dish: "Veg Biryani"
    },
    {
      id: "week2",
      label: "Week 2",
      date_range: "Sep 07 – Sep 13",
      orders_count: 1120,
      gross_revenue: 127600,
      ingredient_cogs: 69100,
      overhead_costs: 16600,
      total_expenses: 85700,
      net_profit: 41900,
      margin_percent: 32.8,
      waste_saved: 13400,
      wow_growth: 11.4,
      status: "Profitable",
      status_badge: "🟢 Growth Week",
      peak_day: "Friday",
      top_selling_dish: "Chicken Biryani"
    },
    {
      id: "week3",
      label: "Week 3",
      date_range: "Sep 14 – Sep 20",
      orders_count: 1215,
      gross_revenue: 139750,
      ingredient_cogs: 74460,
      overhead_costs: 17940,
      total_expenses: 92400,
      net_profit: 47350,
      margin_percent: 33.9,
      waste_saved: 15600,
      wow_growth: 13.0,
      status: "High Margin",
      status_badge: "🚀 High Margin",
      peak_day: "Thursday",
      top_selling_dish: "Masala Dosa"
    },
    {
      id: "week4",
      label: "Week 4 (Current)",
      date_range: "Sep 21 – Sep 27",
      orders_count: 1280,
      gross_revenue: 142850,
      ingredient_cogs: 75800,
      overhead_costs: 18400,
      total_expenses: 94200,
      net_profit: 48650,
      margin_percent: 34.1,
      waste_saved: 18200,
      wow_growth: 2.7,
      status: "Peak Rush",
      status_badge: "🔥 Campus Rush",
      peak_day: "Tuesday",
      top_selling_dish: "Chicken Kathi Roll"
    }
  ],
  top_dishes_pnl: [
    { dish: "Chicken Biryani", sales: 42600, cost: 22400, profit: 20200, margin: 47.4, portions: 284 },
    { dish: "Veg Biryani", sales: 28400, cost: 13900, profit: 14500, margin: 51.1, portions: 258 },
    { dish: "Masala Dosa", sales: 21600, cost: 7800, profit: 13800, margin: 63.9, portions: 270 },
    { dish: "Mumbai Pav Bhaji", sales: 17800, cost: 7900, profit: 9900, margin: 55.6, portions: 198 },
    { dish: "Samosa & Cutting Chai", sales: 14200, cost: 4900, profit: 9300, margin: 65.5, portions: 355 },
    { dish: "Thick Cold Coffee", sales: 11800, cost: 4200, profit: 7600, margin: 64.4, portions: 236 }
  ]
};

let currentPnLData = DEFAULT_PNL_DATA;
let selectedPnLWeekId = "week4";

async function loadAndRenderPnL() {
  try {
    const res = await fetch(`${API_BASE}/api/pnl`);
    if (res.ok) {
      const data = await res.json();
      if (data && data.weeks) {
        currentPnLData = data;
      }
    }
  } catch (err) {
    currentPnLData = DEFAULT_PNL_DATA;
  }

  // Factor today's live orders into current week
  if (Array.isArray(liveOrders) && liveOrders.length > 0 && currentPnLData.weeks) {
    const liveTotal = liveOrders.reduce((sum, o) => sum + (parseInt(o.total) || 0), 0);
    const w4 = currentPnLData.weeks.find(w => w.id === "week4");
    if (w4 && liveTotal > 0) {
      w4.live_extra_revenue = liveTotal;
    }
  }

  renderPnLSummary(selectedPnLWeekId);
  renderWeeklyComparisonBars();
  renderWeeklyComparisonTable();
  renderTopDishesPnL();
}

function selectPnLWeek(weekId, btnEl) {
  selectedPnLWeekId = weekId;
  document.querySelectorAll(".pnl-week-chip").forEach(b => {
    b.classList.remove("active");
    b.style.background = "#ffffff";
    b.style.color = "var(--text-main)";
    b.style.borderColor = "var(--border)";
    b.style.fontWeight = "700";
  });
  if (btnEl) {
    btnEl.classList.add("active");
    btnEl.style.background = "#4f46e5";
    btnEl.style.color = "#ffffff";
    btnEl.style.borderColor = "#4f46e5";
    btnEl.style.fontWeight = "800";
  }

  const badge = document.getElementById("pnl-selected-week-badge");
  if (badge) {
    if (weekId === "all") {
      badge.textContent = "Viewing: Full Month (4 Weeks Total)";
    } else {
      const w = (currentPnLData.weeks || []).find(x => x.id === weekId);
      badge.textContent = `Viewing: ${w ? w.label + ' (' + w.date_range + ')' : weekId}`;
    }
  }

  renderPnLSummary(weekId);
}

function formatINR(num) {
  return "₹" + Number(num).toLocaleString("en-IN");
}

function renderPnLSummary(weekId) {
  const revEl = document.getElementById("pnl-revenue-val");
  const revSubEl = document.getElementById("pnl-revenue-sub");
  const costEl = document.getElementById("pnl-cost-val");
  const costSubEl = document.getElementById("pnl-cost-sub");
  const profEl = document.getElementById("pnl-profit-val");
  const profSubEl = document.getElementById("pnl-profit-sub");
  const wasteEl = document.getElementById("pnl-waste-val");
  const wasteSubEl = document.getElementById("pnl-waste-sub");

  if (!currentPnLData || !currentPnLData.weeks) return;

  if (weekId === "all") {
    const s = currentPnLData.summary;
    if (revEl) revEl.textContent = formatINR(s.total_monthly_revenue);
    if (revSubEl) revSubEl.textContent = `All 4 Weeks Combined • ~4,660 orders`;
    if (costEl) costEl.textContent = formatINR(s.total_monthly_expenses);
    if (costSubEl) costSubEl.textContent = `Ingredients: ${formatINR(s.total_cogs_ingredients)} • Overhead: ${formatINR(s.total_operating_overhead)}`;
    if (profEl) {
      profEl.textContent = `+${formatINR(s.total_monthly_profit)}`;
      profEl.style.color = "#059669";
    }
    if (profSubEl) profSubEl.textContent = `${s.average_margin_percent}% Monthly Average Margin • Strong Financial Health`;
    if (wasteEl) wasteEl.textContent = formatINR(s.total_waste_prevented_savings);
    if (wasteSubEl) wasteSubEl.textContent = `Monthly food loss prevented by AI portioning`;
    return;
  }

  const week = currentPnLData.weeks.find(w => w.id === weekId) || currentPnLData.weeks[3];
  if (!week) return;

  const extra = week.live_extra_revenue || 0;
  const rev = week.gross_revenue + extra;
  const cost = week.total_expenses + Math.round(extra * 0.53);
  const profit = rev - cost;
  const margin = Math.round((profit / rev) * 1000) / 10;

  if (revEl) revEl.textContent = formatINR(rev);
  if (revSubEl) {
    const growthText = week.wow_growth > 0 ? `+${week.wow_growth}% vs prior week` : `Baseline week`;
    revSubEl.textContent = `${growthText} • ${week.orders_count} orders`;
  }

  if (costEl) costEl.textContent = formatINR(cost);
  if (costSubEl) costSubEl.textContent = `Ingredients: ${formatINR(week.ingredient_cogs)} • Overhead: ${formatINR(week.overhead_costs)}`;

  if (profEl) {
    profEl.textContent = profit >= 0 ? `+${formatINR(profit)}` : `-${formatINR(Math.abs(profit))}`;
    profEl.style.color = profit >= 0 ? "#059669" : "#dc2626";
  }
  if (profSubEl) profSubEl.textContent = `${margin}% Net Margin • ${week.status_badge || week.status}`;

  if (wasteEl) wasteEl.textContent = formatINR(week.waste_saved);
  if (wasteSubEl) wasteSubEl.textContent = `Saved via AI demand estimation on ${week.peak_day || 'Peak Day'}`;
}

function renderWeeklyComparisonBars() {
  const container = document.getElementById("pnl-weekly-bars-container");
  if (!container || !currentPnLData || !currentPnLData.weeks) return;

  const maxRev = Math.max(...currentPnLData.weeks.map(w => w.gross_revenue + (w.live_extra_revenue || 0)), 150000);

  let html = "";
  currentPnLData.weeks.forEach((w, idx) => {
    const isSelected = selectedPnLWeekId === w.id;
    const rev = w.gross_revenue + (w.live_extra_revenue || 0);
    const cost = w.total_expenses + Math.round((w.live_extra_revenue || 0) * 0.53);
    const profit = rev - cost;

    const revPct = Math.min(100, Math.round((rev / maxRev) * 100));
    const costPct = Math.min(100, Math.round((cost / maxRev) * 100));
    const profitPct = Math.min(100, Math.round((profit / maxRev) * 100));

    html += `
      <div class="manager-card" onclick="selectPnLWeek('${w.id}', document.getElementById('pnl-chip-${w.id}'))"
        style="cursor:pointer; border:1.5px solid ${isSelected ? '#4f46e5' : 'var(--border)'}; background:${isSelected ? '#f8faff' : '#ffffff'}; padding:14px; border-radius:12px; transition:all 0.2s;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <div>
            <div style="font-weight:800; font-size:0.95rem; color:var(--text-main);">${w.label}</div>
            <div style="font-size:0.75rem; color:var(--text-muted);">${w.date_range}</div>
          </div>
          <span style="font-size:0.72rem; font-weight:800; padding:2px 8px; border-radius:999px; ${w.wow_growth >= 0 ? 'background:#ecfdf5; color:#059669;' : 'background:#fee2e2; color:#dc2626;'}">
            ${idx === 0 ? 'Base' : (w.wow_growth >= 0 ? '▲ +' + w.wow_growth + '%' : '▼ ' + w.wow_growth + '%')}
          </span>
        </div>

        <!-- Metric Bars -->
        <div style="margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:2px;">
            <span style="color:#4f46e5; font-weight:700;">Revenue</span>
            <span style="font-weight:800;">${formatINR(rev)}</span>
          </div>
          <div style="height:6px; background:#e0e7ff; border-radius:999px; overflow:hidden;">
            <div style="width:${revPct}%; height:100%; background:#4f46e5; border-radius:999px;"></div>
          </div>
        </div>

        <div style="margin-bottom:8px;">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:2px;">
            <span style="color:#b45309; font-weight:700;">Costs</span>
            <span style="font-weight:800;">${formatINR(cost)}</span>
          </div>
          <div style="height:6px; background:#fef3c7; border-radius:999px; overflow:hidden;">
            <div style="width:${costPct}%; height:100%; background:#f59e0b; border-radius:999px;"></div>
          </div>
        </div>

        <div style="margin-bottom:10px;">
          <div style="display:flex; justify-content:space-between; font-size:0.76rem; margin-bottom:2px;">
            <span style="color:#059669; font-weight:700;">Net Profit (${w.margin_percent}%)</span>
            <span style="font-weight:900; color:#059669;">${formatINR(profit)}</span>
          </div>
          <div style="height:6px; background:#dcfce7; border-radius:999px; overflow:hidden;">
            <div style="width:${profitPct}%; height:100%; background:#10b981; border-radius:999px;"></div>
          </div>
        </div>

        <div style="font-size:0.74rem; color:var(--text-muted); text-align:right;">
          Click to inspect week →
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function renderWeeklyComparisonTable() {
  const tbody = document.getElementById("pnl-table-body");
  if (!tbody || !currentPnLData || !currentPnLData.weeks) return;

  let html = "";
  currentPnLData.weeks.forEach(w => {
    const isSelected = selectedPnLWeekId === w.id;
    const rev = w.gross_revenue + (w.live_extra_revenue || 0);
    const cost = w.total_expenses + Math.round((w.live_extra_revenue || 0) * 0.53);
    const profit = rev - cost;
    const margin = Math.round((profit / rev) * 1000) / 10;

    html += `
      <tr style="border-bottom:1px solid #f1f5f9; ${isSelected ? 'background:#eef2ff; font-weight:600;' : ''}">
        <td style="padding:10px 12px;">
          <strong>${w.label}</strong>
          <div style="font-size:0.75rem; color:var(--text-muted);">${w.date_range}</div>
        </td>
        <td style="padding:10px 12px;">${w.orders_count.toLocaleString("en-IN")}</td>
        <td style="padding:10px 12px; font-weight:800; color:#4f46e5;">${formatINR(rev)}</td>
        <td style="padding:10px 12px; color:var(--text-muted);">${formatINR(w.ingredient_cogs)}</td>
        <td style="padding:10px 12px; color:var(--text-muted);">${formatINR(w.overhead_costs)}</td>
        <td style="padding:10px 12px; font-weight:700; color:#b45309;">${formatINR(cost)}</td>
        <td style="padding:10px 12px; font-weight:900; color:#059669;">+${formatINR(profit)}</td>
        <td style="padding:10px 12px;">
          <span style="background:#ecfdf5; color:#059669; padding:2px 8px; border-radius:999px; font-weight:800; font-size:0.75rem;">
            ${margin}%
          </span>
        </td>
        <td style="padding:10px 12px; color:#0891b2; font-weight:700;">${formatINR(w.waste_saved)}</td>
        <td style="padding:10px 12px;">
          <span style="font-size:0.76rem; font-weight:800; color:#3730a3; background:#e0e7ff; padding:2px 8px; border-radius:999px;">
            ${w.status_badge || w.status}
          </span>
        </td>
      </tr>
    `;
  });

  const s = currentPnLData.summary;
  html += `
    <tr style="background:#f8fafc; border-top:2px solid var(--border); font-weight:900;">
      <td style="padding:12px;">MONTH TOTAL (4 WEEKS)</td>
      <td style="padding:12px;">4,660</td>
      <td style="padding:12px; color:#4f46e5;">${formatINR(s.total_monthly_revenue)}</td>
      <td style="padding:12px;">${formatINR(s.total_cogs_ingredients)}</td>
      <td style="padding:12px;">${formatINR(s.total_operating_overhead)}</td>
      <td style="padding:12px; color:#b45309;">${formatINR(s.total_monthly_expenses)}</td>
      <td style="padding:12px; color:#059669; font-size:1rem;">+${formatINR(s.total_monthly_profit)}</td>
      <td style="padding:12px; color:#059669;">${s.average_margin_percent}%</td>
      <td style="padding:12px; color:#0891b2;">${formatINR(s.total_waste_prevented_savings)}</td>
      <td style="padding:12px;">⭐ Excellent Health</td>
    </tr>
  `;

  tbody.innerHTML = html;
}

function renderTopDishesPnL() {
  const tbody = document.getElementById("pnl-dishes-table-body");
  if (!tbody || !currentPnLData || !currentPnLData.top_dishes_pnl) return;

  let html = "";
  currentPnLData.top_dishes_pnl.forEach(d => {
    html += `
      <tr style="border-bottom:1px solid #f1f5f9;">
        <td style="padding:10px 12px; font-weight:800; color:var(--text-main);">${d.dish}</td>
        <td style="padding:10px 12px;">${d.portions} portions</td>
        <td style="padding:10px 12px; font-weight:800; color:#4f46e5;">${formatINR(d.sales)}</td>
        <td style="padding:10px 12px; color:#b45309;">${formatINR(d.cost)}</td>
        <td style="padding:10px 12px; font-weight:900; color:#059669;">+${formatINR(d.profit)}</td>
        <td style="padding:10px 12px;">
          <span style="background:#ecfdf5; color:#059669; padding:2px 8px; border-radius:999px; font-weight:800; font-size:0.75rem;">
            ${d.margin}%
          </span>
        </td>
        <td style="padding:10px 12px;">
          <span style="font-size:0.75rem; font-weight:700; color:${d.margin > 55 ? '#059669' : '#4f46e5'};">
            ${d.margin > 55 ? '⭐ High Profit Anchor' : '🔥 Volume Bestseller'}
          </span>
        </td>
      </tr>
    `;
  });

  tbody.innerHTML = html;
}

function exportPnLReport() {
  window.print();
  showToast("📄 Generated Canteen Weekly P&L Summary Report!", "info");
}

// =========================================================================
// 9. SYSTEM HEALTH & UTILITIES
// =========================================================================
function isStaticPreviewOrigin() {
  if (typeof window === "undefined" || !window.location) return true;
  if (window.location.protocol === "file:") return true;
  const port = String(window.location.port || "");
  if (["5500", "5501", "3000", "5173", "8080"].includes(port)) return true;
  return false;
}

async function checkServerHealth() {
  const pill = document.getElementById("backend-status");
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);
    const res = await fetch(`${API_BASE}/api/health`, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (res.ok) {
      const data = await res.json().catch(() => null);
      if (data && data.status === "healthy") {
        isBackendConnected = true;
        if (pill) {
          pill.innerHTML = "● Kitchen API Online";
          pill.style.background = "#dcfce7";
          pill.style.color = "#16a34a";
        }
        return;
      }
    }
  } catch (e) {}

  isBackendConnected = false;
  if (pill) {
    pill.innerHTML = "● Kitchen Ready";
    pill.style.background = "#fff2ea";
    pill.style.color = "#ea580c";
  }
}

function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  while (container.children.length >= 2) {
    container.firstElementChild.remove();
  }

  const toast = document.createElement("div");
  toast.className = `toast toast-item ${type}`;
  toast.textContent = message;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.animation = "fadeOut 0.3s ease-out forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// =========================================================================
// 10. GLOBAL WINDOW ATTACHMENTS & INITIALIZATION
// =========================================================================
if (typeof window !== "undefined") {
  window.cycleTheme = cycleTheme;
  window.filterCategory = filterCategory;
  window.updateDishQty = updateDishQty;
  window.openCartModal = openCartModal;
  window.closeCartModal = closeCartModal;
  window.placeOrderAndGenerateToken = placeOrderAndGenerateToken;
  window.openTokenModal = openTokenModal;
  window.closeTokenModal = closeTokenModal;
  window.cancelOrder = cancelOrder;
  window.cancelCurrentTokenOrder = cancelCurrentTokenOrder;
  window.updateActiveOrderBanner = updateActiveOrderBanner;
  window.fetchLiveOrdersFromBackend = fetchLiveOrdersFromBackend;
  window.togglePasswordVisibility = togglePasswordVisibility;
  window.switchLoginTab = switchLoginTab;
  window.switchLoginRoleTab = switchLoginRoleTab;
  window.handlePortalStudentLogin = handlePortalStudentLogin;
  window.quickPortalStudentLogin = quickPortalStudentLogin;
  window.quickDemoStudentLogin = quickDemoStudentLogin;
  window.handlePortalWorkerLogin = handlePortalWorkerLogin;
  window.openAuthModal = openAuthModal;
  window.closeAuthModal = closeAuthModal;
  window.showAuthTab = showAuthTab;
  window.handleStudentFormSubmit = handleStudentFormSubmit;
  window.quickGatewayStudentLogin = quickGatewayStudentLogin;
  window.handleGatewayStudentLogin = handleGatewayStudentLogin;
  window.handleStudentLogin = handleStudentLogin;
  window.quickStudentLogin = quickStudentLogin;
  window.handleWorkerLogin = handleWorkerLogin;
  window.handleGatewayWorkerLogin = handleGatewayWorkerLogin;
  window.logoutUser = logoutUser;
  window.returnToGateway = returnToGateway;
  window.handleBrandClick = handleBrandClick;
  window.switchMainMode = switchMainMode;
  window.performSwitchMode = performSwitchMode;
  window.navigateToSection = navigateToSection;
  window.handleMenuAccessRequest = handleMenuAccessRequest;
  window.quickStaffLogin = quickStaffLogin;
  window.toggleStaffLoginForm = toggleStaffLoginForm;
  window.setSwiggyRating = setSwiggyRating;
  window.hoverSwiggyRating = hoverSwiggyRating;
  window.resetSwiggyRatingHover = resetSwiggyRatingHover;
  window.filterReviews = filterReviews;
  window.openAddReviewModal = openAddReviewModal;
  window.closeAddReviewModal = closeAddReviewModal;
  window.selectReviewRating = selectReviewRating;
  window.selectReviewCategoryChoice = selectReviewCategoryChoice;
  window.handleWebsiteReviewSubmit = handleWebsiteReviewSubmit;
  window.openMyOrdersModal = openMyOrdersModal;
  window.closeMyOrdersModal = closeMyOrdersModal;
  window.updateMyOrdersCount = updateMyOrdersCount;
  window.renderMyOrdersList = renderMyOrdersList;
  window.viewOrderTokenDetails = viewOrderTokenDetails;
  window.switchManagerTab = switchManagerTab;
  window.renderLiveOrders = renderLiveOrders;
  window.filterLiveOrders = filterLiveOrders;
  window.clearAllLiveOrders = clearAllLiveOrders;
  window.markOrderReady = markOrderReady;
  window.confirmTokenInKitchen = confirmTokenInKitchen;
  window.selectKitchenDish = selectKitchenDish;
  window.selectDishForKitchenCalc = selectDishForKitchenCalc;
  window.runEasyKitchenPrediction = runEasyKitchenPrediction;
  window.updateAndPredictKitchenDish = updateAndPredictKitchenDish;
  window.applyPredictionToKitchenStock = applyPredictionToKitchenStock;
  window.syncKitchenPlateInputs = syncKitchenPlateInputs;
  window.handleStaffPasswordChange = handleStaffPasswordChange;
  window.openNetworkShareModal = openNetworkShareModal;
  window.closeNetworkShareModal = closeNetworkShareModal;
  window.copyNetworkShareLink = copyNetworkShareLink;
  window.initUserAuth = initUserAuth;
  window.addTodaysSpecialToCart = addTodaysSpecialToCart;
  window.renderLoyaltyStampCard = renderLoyaltyStampCard;
  window.simulateOrderStreak = simulateOrderStreak;
  window.applyQuickCoupon = applyQuickCoupon;
  window.applyCartCoupon = applyCartCoupon;
  window.executeApplyCoupon = executeApplyCoupon;
  window.renderDishes = renderDishes;
  window.updateDishQty = updateDishQty;
  window.DISHES = DISHES;
  window.loadAndRenderPnL = loadAndRenderPnL;
  window.selectPnLWeek = selectPnLWeek;
  window.exportPnLReport = exportPnLReport;
  window.DEFAULT_PNL_DATA = DEFAULT_PNL_DATA;
    window.getAccounts = getAccounts;
  window.saveAccounts = saveAccounts;
  window.findAccount = findAccount;
  window.switchStudentAuthMode = switchStudentAuthMode;
  window.fillDemoStudent = fillDemoStudent;
  window.handleStudentSignIn = handleStudentSignIn;
  window.handleStudentRegister = handleStudentRegister;
  window.loginUser = loginUser;
  window.loadUserData = loadUserData;
  window.saveUserData = saveUserData;
  window.openProfileModal = openProfileModal;
  window.closeProfileModal = closeProfileModal;
  window.initInventory = initInventory;
  window.getInventory = getInventory;
  window.getInventoryItem = getInventoryItem;
  window.updateItemStock = updateItemStock;
  window.adjustItemStock = adjustItemStock;
  window.toggleItemStatus = toggleItemStatus;
  window.restockAll = restockAll;
  window.decrementOrderInventory = decrementOrderInventory;
  window.filterInventoryCategory = filterInventoryCategory;
  window.filterInventoryStatus = filterInventoryStatus;
  window.searchInventory = searchInventory;
  window.renderInventoryDashboard = renderInventoryDashboard;
  window.openCancelOrderModal = openCancelOrderModal;
  window.closeCancelOrderModal = closeCancelOrderModal;
  window.confirmCancellationWithCharge = confirmCancellationWithCharge;


  try {
    Object.defineProperty(window, "liveOrders", {
      get: () => liveOrders,
      set: (v) => { liveOrders = v; },
      configurable: true
    });
  } catch (e) {
    window.liveOrders = liveOrders;
  }

  try {
    Object.defineProperty(window, "currentUser", {
      get: () => currentUser,
      set: (v) => { currentUser = v; },
      configurable: true
    });
  } catch (e) {
    window.currentUser = currentUser;
  }

  try {
    Object.defineProperty(window, "myOrders", {
      get: () => myOrders,
      set: (v) => { myOrders = v; },
      configurable: true
    });
  } catch (e) {
    window.myOrders = myOrders;
  }

  try {
    Object.defineProperty(window, "cart", {
      get: () => cart,
      set: (v) => { cart = v; },
      configurable: true
    });
  } catch (e) {
    window.cart = cart;
  }

  try {
    Object.defineProperty(window, "lastPlacedOrder", {
      get: () => lastPlacedOrder,
      set: (v) => { lastPlacedOrder = v; },
      configurable: true
    });
  } catch (e) {
    window.lastPlacedOrder = lastPlacedOrder;
  }
}

// Cross-tab synchronization
if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("storage", (e) => {
    if (e.key === "savitha_live_orders") {
      try {
        liveOrders = JSON.parse(e.newValue || "[]");
        renderLiveOrders();
        updateLiveOrderBadge();
      } catch (err) {}
    } else if (e.key === "savitha_my_orders") {
      try {
        myOrders = JSON.parse(e.newValue || "[]");
        updateMyOrdersCount();
        renderMyOrdersList();
      } catch (err) {}
    }
  });
}

// DOM Ready Initialization
if (typeof document !== "undefined" && typeof document.addEventListener === "function") {
  document.addEventListener("DOMContentLoaded", async () => {
    initTheme();
    initUserAuth();
    updateKitchenPasswordDisplay();
    await loadCustomMenuOverrides(false);
    renderDishes();
    initManagerDefaults();
    updateLiveOrderBadge();
    updateMyOrdersCount();
    loadHistory();
    await checkServerHealth();
    loadFeedback();
    if (isBackendConnected) {
      await loadCustomMenuOverrides(true);
      renderDishes();
    }
    fetchLiveOrdersFromBackend();
    setInterval(checkServerHealth, 12000);
    setInterval(fetchLiveOrdersFromBackend, 4000);
  });
}


// =========================================================================
// NETWORK SHARE / OPEN ON MOBILE PHONE OR OTHER LAPTOPS
// =========================================================================
function openNetworkShareModal() {
  const modal = document.getElementById("network-share-modal");
  if (!modal) return;
  refreshNetworkShareQR();
  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function refreshNetworkShareQR() {
  let savedCustom = "";
  try { savedCustom = localStorage.getItem("savitha_custom_lan_url") || ""; } catch (e) {}
  let targetUrl = "";
  if (typeof window !== "undefined" && window.location && window.location.origin && window.location.origin.startsWith("http")) {
    const host = window.location.hostname || "";
    if (host && host !== "localhost" && host !== "127.0.0.1") {
      targetUrl = `http://${host}:5000/?login=1`;
    }
  }
  if (!targetUrl) {
    targetUrl = savedCustom || "http://10.188.231.16:5000/?login=1";
  }

  // Always show immediate preview, then override with live Wi-Fi IP from Flask /api/network-info
  applyNetworkShareUrl(targetUrl);

  const infoUrl = `${API_BASE}/api/network-info`;
  fetch(infoUrl)
    .then(r => r.ok ? r.json() : null)
    .then(data => {
      if (data && (data.login_url || data.lan_url)) {
        const liveUrl = data.login_url || `${String(data.lan_url).replace(/\/+$/, "")}/?login=1`;
        if (savedCustom && savedCustom !== liveUrl && /^http:\/\/10\.180\.141\.16/i.test(savedCustom)) {
          try { localStorage.removeItem("savitha_custom_lan_url"); } catch (e) {}
        }
        applyNetworkShareUrl(liveUrl);
      }
    })
    .catch(() => {
      applyNetworkShareUrl(targetUrl);
    });
}

function applyCustomShareUrl() {
  const inp = document.getElementById("network-custom-url-input");
  let val = (inp?.value || "").trim();
  if (!val) return;
  if (!val.startsWith("http://") && !val.startsWith("https://")) {
    val = "http://" + val;
  }
  if (!val.includes("?login=") && !val.includes("#login")) {
    val = val.replace(/\/+$/, "") + "/?login=1";
  }
  try { localStorage.setItem("savitha_custom_lan_url", val); } catch (e) {}
  applyNetworkShareUrl(val);
  showToast(`📱 Phone QR updated to ${val}`, "success");
}

function applyNetworkShareUrl(url) {
  const textEl = document.getElementById("network-share-url-text");
  const imgEl = document.getElementById("network-qr-image");
  const inpEl = document.getElementById("network-custom-url-input");
  if (textEl) textEl.textContent = url;
  if (inpEl) inpEl.value = url;
  if (imgEl) {
    imgEl.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(url)}`;
  }
}

function closeNetworkShareModal() {
  const modal = document.getElementById("network-share-modal");
  if (modal) modal.classList.remove("show");
}

function copyNetworkShareLink() {
  const textEl = document.getElementById("network-share-url-text");
  const url = textEl ? textEl.textContent : window.location.href;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url)
      .then(() => showToast("📋 Link copied! Open it on other phones or laptops.", "success"))
      .catch(() => fallbackCopy(url));
  } else {
    fallbackCopy(url);
  }
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  document.execCommand("copy");
  document.body.removeChild(ta);
  showToast("📋 Link copied! Open it on other phones or laptops.", "success");
}

// =========================================================================
// 11. LIVE TV DISPLAY WALLBOARD, COUNTER POS, KOT PRINT, RAW STORE,
//     DAILY HYGIENE CHECKLIST, STAFF ATTENDANCE, FACILITY LOG & PWA
// =========================================================================

function openDisplayMode() {
  if (document.getElementById("view-manager")?.classList.contains("show")) {
    previousDisplayMode = "manager";
  } else if (document.getElementById("view-order")?.style.display === "block") {
    previousDisplayMode = "order";
  } else {
    previousDisplayMode = "about";
  }
  performSwitchMode("display");
  if (displayRefreshTimer) clearInterval(displayRefreshTimer);
  displayRefreshTimer = setInterval(renderDisplayBoard, 3000);
}

function exitDisplayMode() {
  if (displayRefreshTimer) {
    clearInterval(displayRefreshTimer);
    displayRefreshTimer = null;
  }
  performSwitchMode(previousDisplayMode || "about");
}

function renderDisplayBoard() {
  const viewDisplay = document.getElementById("view-display");
  if (!viewDisplay || viewDisplay.style.display === "none") return;

  const clockEl = document.getElementById("display-live-clock");
  if (clockEl) {
    clockEl.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }
  const blockEl = document.getElementById("display-block-label");
  if (blockEl) {
    blockEl.textContent = `📍 ${selectedCampusBlock} • Counters 1–4`;
  }

  const readyOrders = liveOrders.filter(isReadyOrder);
  const prepOrders = liveOrders.filter(isPrepOrder);

  const readyCountEl = document.getElementById("display-ready-count");
  const prepCountEl = document.getElementById("display-prep-count");
  if (readyCountEl) readyCountEl.textContent = readyOrders.length;
  if (prepCountEl) prepCountEl.textContent = prepOrders.length;

  const readyBox = document.getElementById("display-ready-tokens");
  if (readyBox) {
    readyBox.innerHTML = readyOrders.length === 0
      ? `<div style="grid-column:1/-1; color:#94a3b8; font-size:0.9rem; padding:12px;">No tokens waiting at pickup right now.</div>`
      : readyOrders.map(o => `
          <div class="display-token-card">
            <div class="display-token-num">${escapeHtml(o.token)}</div>
            <div style="font-size:0.78rem; font-weight:800; color:#a7f3d0; margin-top:4px;">${escapeHtml(o.counterNo || "Counter 1")}</div>
            <div style="font-size:0.74rem; color:#ecfdf5;">${escapeHtml(o.customer || "Student")}</div>
          </div>
        `).join("");
  }

  const prepBox = document.getElementById("display-prep-tokens");
  if (prepBox) {
    prepBox.innerHTML = prepOrders.length === 0
      ? `<div style="color:#94a3b8; font-size:0.86rem;">All active orders are ready!</div>`
      : prepOrders.map(o => `<span class="display-prep-pill">${escapeHtml(o.token)} • ${escapeHtml(o.counterNo || "Counter 1")}</span>`).join("");
  }

  const menuBox = document.getElementById("display-menu-list");
  if (menuBox) {
    const inv = getInventory();
    menuBox.innerHTML = DISHES.map(d => {
      const invItem = inv[d.id] || { stock: 40, status: "in_stock" };
      const isOut = invItem.stock <= 0 || invItem.status === "out_of_stock";
      const isLow = !isOut && invItem.stock <= (invItem.threshold || 10);
      const badge = isOut
        ? `<span style="background:#ef4444; color:#fff; padding:2px 8px; border-radius:999px; font-size:0.72rem; font-weight:800;">Sold Out</span>`
        : (isLow
          ? `<span style="background:#f59e0b; color:#111827; padding:2px 8px; border-radius:999px; font-size:0.72rem; font-weight:800;">Few Left (${invItem.stock})</span>`
          : `<span style="background:#10b981; color:#064e3b; padding:2px 8px; border-radius:999px; font-size:0.72rem; font-weight:800;">Available</span>`);
      return `
        <div class="display-menu-row">
          <div style="display:flex; align-items:center; gap:8px;">
            <span>${d.isVeg ? "🟢" : "🔴"}</span>
            <strong style="color:#f8fafc;">${escapeHtml(d.name)}</strong>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <strong style="color:#38bdf8;">₹${d.price}</strong>
            ${badge}
          </div>
        </div>
      `;
    }).join("");
  }
}

// --- Walk-In Counter Billing POS & Printable KOT ---
let posCart = {};

function renderPOSMenu() {
  const grid = document.getElementById("pos-menu-grid");
  if (!grid) return;
  const q = (document.getElementById("pos-search-input")?.value || "").trim().toLowerCase();
  const inv = getInventory();
  const filtered = DISHES.filter(d => !q || d.name.toLowerCase().includes(q));

  grid.innerHTML = filtered.map(d => {
    const invItem = inv[d.id] || { stock: 40, status: "in_stock" };
    const isOut = invItem.stock <= 0 || invItem.status === "out_of_stock";
    return `
      <button type="button" class="pos-dish-tile" ${isOut ? "disabled" : ""} onclick="addPOSItem('${d.id}')">
        <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.72rem; font-weight:800;">
          <span>${d.isVeg ? "🟢 Veg" : "🔴 Non-Veg"}</span>
          <span style="color:${isOut ? '#dc2626' : '#059669'};">${isOut ? "Out" : `${invItem.stock} left`}</span>
        </div>
        <strong style="font-size:0.84rem; color:var(--text-main); line-height:1.2;">${escapeHtml(d.name)}</strong>
        <div style="font-size:0.95rem; font-weight:900; color:var(--primary); margin-top:auto;">₹${d.price}</div>
      </button>
    `;
  }).join("");
}

function addPOSItem(dishId) {
  const invItem = getInventoryItem(dishId);
  if (invItem && (invItem.stock <= 0 || invItem.status === "out_of_stock")) {
    showToast("Item is currently Sold Out!", "warning");
    return;
  }
  posCart[dishId] = (posCart[dishId] || 0) + 1;
  renderPOSCart();
}

function updatePOSQty(dishId, delta) {
  const next = (posCart[dishId] || 0) + delta;
  if (next <= 0) delete posCart[dishId];
  else posCart[dishId] = next;
  renderPOSCart();
}

function clearPOSCart() {
  posCart = {};
  renderPOSCart();
}

function renderPOSCart() {
  const box = document.getElementById("pos-cart-items");
  const totalEl = document.getElementById("pos-cart-total");
  if (!box) return;
  const entries = Object.entries(posCart);
  if (entries.length === 0) {
    box.innerHTML = `<div style="text-align:center; padding:32px 10px; color:var(--text-muted); font-size:0.85rem;">Tap dishes on the left to build a walk-in bill.</div>`;
    if (totalEl) totalEl.textContent = "₹0";
    return;
  }
  let total = 0;
  box.innerHTML = entries.map(([id, qty]) => {
    const dish = DISHES.find(d => d.id === id);
    if (!dish) return "";
    const lineTotal = dish.price * qty;
    total += lineTotal;
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:7px 0; border-bottom:1px solid var(--border); gap:6px; font-size:0.84rem;">
        <div style="flex:1; min-width:0;">
          <strong style="display:block; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHtml(dish.name)}</strong>
          <span style="font-size:0.74rem; color:var(--text-muted);">₹${dish.price} x ${qty}</span>
        </div>
        <div style="display:flex; align-items:center; gap:4px;">
          <button type="button" onclick="updatePOSQty('${id}', -1)" style="width:24px; height:24px; border-radius:6px; border:1px solid var(--border); cursor:pointer;">−</button>
          <span style="min-width:18px; text-align:center; font-weight:800;">${qty}</span>
          <button type="button" onclick="updatePOSQty('${id}', 1)" style="width:24px; height:24px; border-radius:6px; border:1px solid var(--border); cursor:pointer;">+</button>
        </div>
        <strong style="min-width:44px; text-align:right;">₹${lineTotal}</strong>
      </div>
    `;
  }).join("");
  if (totalEl) totalEl.textContent = `₹${total}`;
}

function checkoutPOSOrder() {
  const entries = Object.entries(posCart);
  if (entries.length === 0) {
    showToast("Add at least 1 dish to generate a counter bill!", "warning");
    return;
  }
  const custName = (document.getElementById("pos-customer-name")?.value || "").trim() || "Walk-In Guest";
  const payMethod = document.getElementById("pos-payment-method")?.value || "Cash";
  let total = 0;
  const items = entries.map(([id, qty]) => {
    const dish = DISHES.find(d => d.id === id);
    const price = dish ? dish.price : 50;
    total += price * qty;
    return { dishId: id, name: dish ? dish.name : id, qty, price };
  });

  const letters = ["P", "A", "B"];
  const token = `#${letters[Math.floor(Math.random() * letters.length)]}-${Math.floor(10 + Math.random() * 89)}`;
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const posOrder = {
    id: "pos_" + Date.now(),
    token,
    userId: "pos_walkin",
    username: "pos_walkin",
    customer: custName,
    customerName: custName,
    customer_name: custName,
    customerYear: "Walk-In POS",
    customer_year: "Walk-In POS",
    customerPhone: "",
    items,
    total,
    paymentMethod: payMethod,
    paymentStatus: "Paid",
    paymentChannel: payMethod === "UPI" ? "UPI" : "Manual Pay",
    upiRef: payMethod === "UPI" ? ("POS" + String(Date.now()).slice(-7)) : "",
    counterNo: assignCounterForItems(items),
    blockName: selectedCampusBlock || "Main Dining Complex",
    orderSource: "POS",
    time: timeStr,
    arrivalTime: timeStr,
    arrivalMinutes: 5,
    status: "Cooking",
    timestamp: Date.now()
  };

  recordPaymentHistoryEntry(posOrder);
  liveOrders.unshift(posOrder);
  try { localStorage.setItem("savitha_live_orders", JSON.stringify(liveOrders)); } catch (e) {}
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(posOrder)
    }).catch(() => {});
  }

  decrementOrderInventory(items);
  posCart = {};
  if (document.getElementById("pos-customer-name")) document.getElementById("pos-customer-name").value = "";
  renderPOSMenu();
  renderPOSCart();
  renderLiveOrders();
  updateLiveOrderBadge();
  showToast(`🧾 POS Bill Created! Token ${token} (${payMethod})`, "success");
  printOrderKOT(posOrder.id);
}

function printOrderKOT(orderId) {
  const modal = document.getElementById("kot-print-modal");
  const content = document.getElementById("kot-ticket-content");
  if (!modal || !content) return;
  const ord = (orderId ? (liveOrders.find(o => o.id === orderId) || myOrders.find(o => o.id === orderId)) : lastPlacedOrder) || liveOrders[0] || myOrders[0];
  if (!ord) {
    showToast("No order selected for KOT print.", "info");
    return;
  }
  const itemsHtml = (ord.items || []).map(i => `
    <div style="display:flex; justify-content:space-between;">
      <span>${i.qty} x ${escapeHtml(i.name)}</span>
      <span>₹${i.price * i.qty}</span>
    </div>
  `).join("");
  content.innerHTML = `
    <div style="text-align:center; border-bottom:1px dashed #6b7280; padding-bottom:8px; margin-bottom:8px;">
      <strong style="font-size:1rem;">SAVITHA CANTEEN KOT</strong><br>
      <span>${escapeHtml(ord.blockName || "Main Dining Complex")}</span><br>
      <span>${escapeHtml(ord.counterNo || "Counter 1")} • ${escapeHtml(ord.orderSource || "Online")}</span>
    </div>
    <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
      <strong>TOKEN: ${escapeHtml(ord.token)}</strong>
      <span>${escapeHtml(ord.time || "")}</span>
    </div>
    <div style="margin-bottom:8px;">Customer: ${escapeHtml(ord.customer || "Student")}</div>
    <div style="border-top:1px dashed #6b7280; border-bottom:1px dashed #6b7280; padding:6px 0; margin-bottom:8px;">
      ${itemsHtml}
    </div>
    <div style="display:flex; justify-content:space-between; font-weight:bold;">
      <span>TOTAL (${escapeHtml(ord.paymentMethod || "Paid")})</span>
      <span>₹${ord.total}</span>
    </div>
    <div style="text-align:center; margin-top:10px; font-size:0.74rem;">
      *** Thank You! Zero-Wait Campus Dining ***
    </div>
  `;
  modal.classList.add("show");
  const box = modal.querySelector(".modal-box");
  if (box) box.scrollTop = 0;
}

function closeKOTModal() {
  const modal = document.getElementById("kot-print-modal");
  if (modal) modal.classList.remove("show");
}

// --- Centralized Raw Material Store & AI BOM ---
const DEFAULT_RAW_INVENTORY = [
  { id: "raw_rice", name: "Basmati & Sona Masoori Rice", unit: "kg", stock: 85, min_threshold: 25, ai_need: 42 },
  { id: "raw_chicken", name: "Fresh Dressed Chicken", unit: "kg", stock: 28, min_threshold: 10, ai_need: 22 },
  { id: "raw_paneer", name: "Fresh Malai Paneer", unit: "kg", stock: 14, min_threshold: 5, ai_need: 12 },
  { id: "raw_oil", name: "Refined Sunflower Oil", unit: "L", stock: 32, min_threshold: 12, ai_need: 15 },
  { id: "raw_batter", name: "Dosa & Idli Fermented Batter", unit: "L", stock: 40, min_threshold: 15, ai_need: 32 },
  { id: "raw_potato", name: "Potatoes & Fresh Onions", unit: "kg", stock: 50, min_threshold: 15, ai_need: 28 },
  { id: "raw_milk", name: "Full-Cream Dairy Milk", unit: "L", stock: 36, min_threshold: 12, ai_need: 25 },
  { id: "raw_flour", name: "Wheat Atta & Besan Flour", unit: "kg", stock: 45, min_threshold: 12, ai_need: 20 },
  { id: "raw_cheese", name: "Mozzarella & Cheddar Cheese", unit: "kg", stock: 9, min_threshold: 3, ai_need: 7 },
  { id: "raw_spices", name: "Biryani Masala & Whole Spices", unit: "kg", stock: 12, min_threshold: 4, ai_need: 4 }
];

function getRawInventory() {
  try {
    const raw = localStorage.getItem("savitha_raw_inventory");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  localStorage.setItem("savitha_raw_inventory", JSON.stringify(DEFAULT_RAW_INVENTORY));
  return [...DEFAULT_RAW_INVENTORY];
}

function saveRawInventory(list) {
  try { localStorage.setItem("savitha_raw_inventory", JSON.stringify(list)); } catch (e) {}
}

function switchInventorySubTab(subtab, btn) {
  const dishesBtn = document.getElementById("inv-subtab-dishes-btn");
  const rawBtn = document.getElementById("inv-subtab-raw-btn");
  const dishesPane = document.getElementById("inventory-dishes-pane");
  const rawPane = document.getElementById("inventory-raw-store-pane");
  if (dishesBtn) dishesBtn.classList.toggle("active", subtab === "dishes");
  if (rawBtn) rawBtn.classList.toggle("active", subtab === "raw");
  if (dishesPane) dishesPane.style.display = subtab === "dishes" ? "block" : "none";
  if (rawPane) rawPane.style.display = subtab === "raw" ? "block" : "none";
  if (subtab === "raw") renderRawInventory();
}

function renderRawInventory() {
  const tbody = document.getElementById("raw-inventory-table-body");
  if (!tbody) return;
  const list = getRawInventory();
  tbody.innerHTML = list.map(item => {
    const isLow = item.stock <= item.min_threshold;
    const statusBadge = item.stock <= 0
      ? `<span style="background:#fee2e2; color:#dc2626; padding:3px 9px; border-radius:999px; font-size:0.74rem; font-weight:800;">🔴 Depleted</span>`
      : (isLow
        ? `<span style="background:#fef3c7; color:#b45309; padding:3px 9px; border-radius:999px; font-size:0.74rem; font-weight:800;">🟡 Reorder Soon</span>`
        : `<span style="background:#dcfce7; color:#15803d; padding:3px 9px; border-radius:999px; font-size:0.74rem; font-weight:800;">🟢 Sufficient</span>`);
    return `
      <tr style="border-bottom:1px solid var(--border);">
        <td style="padding:11px 16px; font-weight:800; color:var(--text-main);">${escapeHtml(item.name)}</td>
        <td style="padding:11px 14px; font-weight:900; color:var(--primary);">${item.stock} ${item.unit}</td>
        <td style="padding:11px 14px; font-weight:700; color:#475569;">~${item.ai_need || 15} ${item.unit}</td>
        <td style="padding:11px 14px; color:var(--text-muted);">${item.min_threshold} ${item.unit}</td>
        <td style="padding:11px 14px;">${statusBadge}</td>
        <td style="padding:11px 16px; text-align:right;">
          <button type="button" onclick="adjustRawStock('${item.id}', -5)" style="padding:4px 9px; border-radius:6px; border:1px solid var(--border); cursor:pointer; font-weight:800;">-5</button>
          <button type="button" onclick="adjustRawStock('${item.id}', 10)" style="padding:4px 10px; border-radius:6px; border:none; background:var(--primary); color:#fff; cursor:pointer; font-weight:800; margin-left:4px;">+10 ${item.unit}</button>
        </td>
      </tr>
    `;
  }).join("");
}

function adjustRawStock(itemId, delta) {
  const list = getRawInventory();
  const target = list.find(i => i.id === itemId);
  if (!target) return;
  target.stock = Math.max(0, Number((target.stock + delta).toFixed(1)));
  saveRawInventory(list);
  fetch(`${API_BASE}/api/raw-inventory/update`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id: itemId, stock: target.stock })
  }).catch(() => {});
  renderRawInventory();
}

function restockAllRawIngredients() {
  const list = getRawInventory();
  list.forEach(item => {
    if (item.stock <= item.min_threshold + 5) item.stock += 20;
  });
  saveRawInventory(list);
  renderRawInventory();
  showToast("🌾 Replenished low raw store ingredients (+20 units)!", "success");
}

// --- Daily FSSAI Checklist, Staff Attendance & Facility Management ---
const DEFAULT_CHECKLIST_TASKS = [
  { id: "chk_1", shift: "Morning 7:00 AM", assigned_to: "Lakshmi Devi", task_text: "Sanitize prep tables, knives & cutting boards", completed: true, verified_at: "07:05 AM" },
  { id: "chk_2", shift: "Morning 7:15 AM", assigned_to: "Ramesh Gowda", task_text: "Verify cooking oil quality & bain-marie temperature (≥65°C)", completed: true, verified_at: "07:20 AM" },
  { id: "chk_3", shift: "Pre-Lunch 11:30 AM", assigned_to: "Kavitha M.", task_text: "Check fresh drinking water RO TDS & dining hall cleanliness", completed: false, verified_at: "" },
  { id: "chk_4", shift: "Lunch Peak 12:30 PM", assigned_to: "Suresh Babu", task_text: "Verify Counters 1–4 token display screens & POS printers", completed: false, verified_at: "" },
  { id: "chk_5", shift: "Evening 4:30 PM", assigned_to: "Kavitha M.", task_text: "Log surplus food portions into AI waste tracker", completed: false, verified_at: "" },
  { id: "chk_6", shift: "Closing 8:30 PM", assigned_to: "Ramesh Gowda", task_text: "Cold-storage temperature check & gas valve safety lock", completed: false, verified_at: "" }
];

const DEFAULT_STAFF_ROSTER = [
  { id: "stf_1", staff_name: "Ramesh Gowda", role_title: "Head Chef (Biryani & Meals)", shift: "6:30 AM – 3:00 PM", status: "On Duty", check_in_time: "06:45 AM", check_out_time: "—" },
  { id: "stf_2", staff_name: "Lakshmi Devi", role_title: "South Indian Tiffin Counter 1", shift: "7:00 AM – 3:30 PM", status: "On Duty", check_in_time: "07:00 AM", check_out_time: "—" },
  { id: "stf_3", staff_name: "Suresh Babu", role_title: "Snacks, Tea & POS Counter 3", shift: "8:00 AM – 5:00 PM", status: "On Duty", check_in_time: "08:00 AM", check_out_time: "—" },
  { id: "stf_4", staff_name: "Kavitha M.", role_title: "Store & Hygiene Supervisor", shift: "11:00 AM – 8:30 PM", status: "Off Duty", check_in_time: "—", check_out_time: "—" }
];

const DEFAULT_FACILITY_ISSUES = [
  { id: "fac_1", area: "Drinking Water Station", issue: "Refill paper cup dispenser near Counter 2", priority: "Normal", status: "Open", reported_at: "10:15 AM" }
];

function renderOpsDashboard() {
  const dateKey = new Date().toISOString().slice(0, 10);
  // 1. Checklist
  let tasks = [];
  try {
    tasks = JSON.parse(localStorage.getItem(`savitha_checklist_${dateKey}`) || "null") || DEFAULT_CHECKLIST_TASKS.map(t => ({ ...t }));
  } catch (e) {
    tasks = DEFAULT_CHECKLIST_TASKS.map(t => ({ ...t }));
  }
  localStorage.setItem(`savitha_checklist_${dateKey}`, JSON.stringify(tasks));
  const doneCount = tasks.filter(t => t.completed).length;
  const progEl = document.getElementById("ops-checklist-progress");
  if (progEl) progEl.textContent = `${doneCount} / ${tasks.length} Done`;

  const chkBox = document.getElementById("ops-checklist-list");
  if (chkBox) {
    chkBox.innerHTML = tasks.map(t => `
      <label class="checklist-row" style="cursor:pointer;">
        <div style="display:flex; align-items:center; gap:10px; flex:1; min-width:0;">
          <input type="checkbox" ${t.completed ? "checked" : ""} onchange="toggleChecklistTask('${t.id}')" style="width:17px; height:17px; accent-color:#10b981; flex-shrink:0;">
          <div style="min-width:0;">
            <div style="font-weight:700; text-decoration:${t.completed ? "line-through" : "none"}; color:${t.completed ? "var(--text-muted)" : "var(--text-main)"};">${escapeHtml(t.task_text)}</div>
            <div style="font-size:0.72rem; color:var(--primary); font-weight:700;">
              ${escapeHtml(t.shift || "Daily")} • 👤 ${escapeHtml(t.assigned_to || "Kitchen Staff")}
              ${t.completed && t.verified_at ? ` • Verified @ ${escapeHtml(t.verified_at)}` : ""}
            </div>
          </div>
        </div>
        <span style="font-size:0.72rem; font-weight:800; color:${t.completed ? "#059669" : "#d97706"}; flex-shrink:0;">${t.completed ? "✓ Verified" : "Pending"}</span>
      </label>
    `).join("");
  }

  // 2. Staff Attendance (Check-In & Check-Out Details)
  let roster = [];
  try {
    roster = JSON.parse(localStorage.getItem(`savitha_attendance_${dateKey}`) || "null") || DEFAULT_STAFF_ROSTER.map(s => ({ ...s }));
  } catch (e) {
    roster = DEFAULT_STAFF_ROSTER.map(s => ({ ...s }));
  }
  localStorage.setItem(`savitha_attendance_${dateKey}`, JSON.stringify(roster));
  const onDuty = roster.filter(s => s.status === "On Duty").length;
  const attSum = document.getElementById("ops-attendance-summary");
  if (attSum) attSum.textContent = `${onDuty} / ${roster.length} On Duty`;

  const attBox = document.getElementById("ops-attendance-list");
  if (attBox) {
    attBox.innerHTML = roster.map(s => {
      const active = s.status === "On Duty";
      const checkedOut = s.status === "Checked Out";
      const statusPill = active
        ? `<span style="background:#dcfce7; color:#15803d; padding:2px 7px; border-radius:999px; font-size:0.68rem; font-weight:800;">🟢 On Duty</span>`
        : (checkedOut
          ? `<span style="background:#fef3c7; color:#b45309; padding:2px 7px; border-radius:999px; font-size:0.68rem; font-weight:800;">🟠 Checked Out</span>`
          : `<span style="background:#f1f5f9; color:#64748b; padding:2px 7px; border-radius:999px; font-size:0.68rem; font-weight:800;">⚪ Off Duty</span>`);
      return `
        <div class="attendance-row" style="flex-wrap:wrap;">
          <div style="flex:1; min-width:170px;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <strong style="color:var(--text-main);">${escapeHtml(s.staff_name)}</strong>
              ${statusPill}
            </div>
            <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px;">
              ${escapeHtml(s.role_title)}${s.shift ? ` • Shift: ${escapeHtml(s.shift)}` : ""}
            </div>
            <div style="font-size:0.73rem; font-weight:700; color:#334155; margin-top:2px;">
              In: <span style="color:#059669;">${escapeHtml(s.check_in_time || "—")}</span> &nbsp;|&nbsp; Out: <span style="color:#dc2626;">${escapeHtml(s.check_out_time || "—")}</span>
            </div>
          </div>
          <div style="display:flex; gap:5px; align-items:center;">
            ${!active ? `
              <button type="button" onclick="checkInWorker('${s.id}')"
                style="padding:5px 11px; border-radius:999px; border:none; font-size:0.74rem; font-weight:800; cursor:pointer; background:#10b981; color:#ffffff;">
                🟢 Check In
              </button>
            ` : `
              <button type="button" onclick="checkOutWorker('${s.id}')"
                style="padding:5px 11px; border-radius:999px; border:none; font-size:0.74rem; font-weight:800; cursor:pointer; background:#ef4444; color:#ffffff;">
                🔴 Check Out
              </button>
            `}
          </div>
        </div>
      `;
    }).join("");
  }

  // Render Check-In / Check-Out Event Log
  const logBox = document.getElementById("ops-attendance-log");
  if (logBox) {
    let logs = [];
    try { logs = JSON.parse(localStorage.getItem(`savitha_attendance_log_${dateKey}`) || "[]"); } catch (e) {}
    if (logs.length === 0) {
      logs = roster.filter(s => s.check_in_time && s.check_in_time !== "—").map(s => ({
        staff_name: s.staff_name,
        action: s.check_out_time && s.check_out_time !== "—" ? "Checked Out" : "Checked In",
        time: s.check_out_time && s.check_out_time !== "—" ? s.check_out_time : s.check_in_time,
        role_title: s.role_title
      }));
    }
    logBox.innerHTML = logs.length === 0
      ? `<div style="font-size:0.76rem; color:var(--text-muted);">No check-in / check-out activity logged yet today.</div>`
      : logs.slice(0, 12).map(l => `
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; padding:4px 8px; background:#f8fafc; border-radius:6px; border:1px solid #e2e8f0;">
            <span><strong>${escapeHtml(l.staff_name)}</strong> (${escapeHtml(l.role_title || "Staff")})</span>
            <span style="font-weight:800; color:${l.action.includes("Out") ? "#dc2626" : "#059669"};">${escapeHtml(l.action)} @ ${escapeHtml(l.time)}</span>
          </div>
        `).join("");
  }

  // Render full multi-day Check-In / Check-Out History table
  if (typeof renderAttendanceHistoryTable === "function") {
    renderAttendanceHistoryTable();
  }

  // 3. Facility Issues
  let issues = [];
  try {
    issues = JSON.parse(localStorage.getItem("savitha_facility_issues") || "null") || DEFAULT_FACILITY_ISSUES.map(i => ({ ...i }));
  } catch (e) {
    issues = DEFAULT_FACILITY_ISSUES.map(i => ({ ...i }));
  }
  localStorage.setItem("savitha_facility_issues", JSON.stringify(issues));
  const facBox = document.getElementById("ops-facility-list");
  if (facBox) {
    facBox.innerHTML = issues.map(iss => {
      const resolved = iss.status === "Resolved";
      return `
        <div class="facility-row">
          <div>
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span style="background:#eef2ff; color:#4338ca; font-size:0.72rem; font-weight:800; padding:2px 8px; border-radius:6px;">${escapeHtml(iss.area)}</span>
              ${iss.priority === "Urgent" ? `<span style="background:#fee2e2; color:#dc2626; font-size:0.7rem; font-weight:800; padding:2px 6px; border-radius:6px;">🔥 Urgent</span>` : ""}
              <span style="font-size:0.72rem; color:var(--text-muted);">${escapeHtml(iss.reported_at)}</span>
            </div>
            <div style="font-weight:700; margin-top:4px; color:var(--text-main);">${escapeHtml(iss.issue)}</div>
          </div>
          <button type="button" onclick="toggleFacilityStatus('${iss.id}')"
            style="padding:5px 12px; border-radius:8px; border:none; font-size:0.76rem; font-weight:800; cursor:pointer; background:${resolved ? "#dcfce7" : "#fef3c7"}; color:${resolved ? "#15803d" : "#b45309"};">
            ${resolved ? "✓ Resolved" : "Mark Resolved"}
          </button>
        </div>
      `;
    }).join("");
  }
}

function addChecklistTask(e) {
  if (e) e.preventDefault();
  const taskEl = document.getElementById("chk-task-input");
  const personEl = document.getElementById("chk-person-input");
  const shiftEl = document.getElementById("chk-shift-input");
  const taskText = (taskEl?.value || "").trim();
  const person = (personEl?.value || "").trim() || "Kitchen Staff";
  const shift = (shiftEl?.value || "").trim() || "Daily";
  if (!taskText) return;

  const dateKey = new Date().toISOString().slice(0, 10);
  const tasks = JSON.parse(localStorage.getItem(`savitha_checklist_${dateKey}`) || "[]");
  const newTask = {
    id: "chk_" + Date.now(),
    shift,
    assigned_to: person,
    task_text: taskText,
    completed: false,
    verified_at: ""
  };
  tasks.push(newTask);
  localStorage.setItem(`savitha_checklist_${dateKey}`, JSON.stringify(tasks));
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/ops/checklist`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...newTask, date_key: dateKey, completed_by: person })
    }).catch(() => {});
  }
  if (taskEl) taskEl.value = "";
  if (personEl) personEl.value = "";
  if (shiftEl) shiftEl.value = "";
  renderOpsDashboard();
  showToast(`📋 Assigned "${taskText}" to ${person}!`, "success");
}

function toggleChecklistTask(taskId) {
  const dateKey = new Date().toISOString().slice(0, 10);
  const tasks = JSON.parse(localStorage.getItem(`savitha_checklist_${dateKey}`) || "[]");
  const t = tasks.find(x => x.id === taskId);
  if (t) {
    t.completed = !t.completed;
    t.verified_at = t.completed ? new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) : "";
    localStorage.setItem(`savitha_checklist_${dateKey}`, JSON.stringify(tasks));
    if (isBackendConnected) {
      fetch(`${API_BASE}/api/ops/checklist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...t, date_key: dateKey, completed_by: t.assigned_to || "Kitchen Staff" })
      }).catch(() => {});
    }
  }
  renderOpsDashboard();
}

function addStaffWorker(e) {
  if (e) e.preventDefault();
  const nameEl = document.getElementById("stf-name-input");
  const roleEl = document.getElementById("stf-role-input");
  const shiftEl = document.getElementById("stf-shift-input");
  const staffName = (nameEl?.value || "").trim();
  const roleTitle = (roleEl?.value || "").trim() || "Canteen Staff";
  const shift = (shiftEl?.value || "").trim() || "Day Shift";
  if (!staffName) return;

  const dateKey = new Date().toISOString().slice(0, 10);
  const roster = JSON.parse(localStorage.getItem(`savitha_attendance_${dateKey}`) || "[]");
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const worker = {
    id: "stf_" + Date.now(),
    staff_name: staffName,
    role_title: roleTitle,
    shift,
    status: "On Duty",
    check_in_time: nowStr,
    check_out_time: "—"
  };
  const ts = Date.now();
  const logId = `attlog_${worker.id}_${ts}`;
  roster.push(worker);
  localStorage.setItem(`savitha_attendance_${dateKey}`, JSON.stringify(roster));
  appendAttendanceLog(dateKey, worker.staff_name, worker.role_title, "Checked In", nowStr, {
    log_id: logId,
    staff_id: worker.id,
    shift: worker.shift,
    check_in_time: nowStr,
    check_out_time: "—",
    duration: "",
    timestamp: ts
  });
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/ops/attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...worker,
        date_key: dateKey,
        action: "Checked In",
        event_time: nowStr,
        log_id: logId,
        timestamp: ts
      })
    }).catch(() => {});
  }
  if (nameEl) nameEl.value = "";
  if (roleEl) roleEl.value = "";
  if (shiftEl) shiftEl.value = "";
  renderOpsDashboard();
  showToast(`🪪 Added ${staffName} & checked in at ${nowStr}!`, "success");
}

function parseClockMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const m = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
  if (!m) return null;
  let hrs = parseInt(m[1], 10);
  const mins = parseInt(m[2], 10);
  const mer = (m[3] || "").toUpperCase();
  if (mer === "PM" && hrs < 12) hrs += 12;
  if (mer === "AM" && hrs === 12) hrs = 0;
  return hrs * 60 + mins;
}

function calculateShiftDuration(inTimeStr, outTimeStr) {
  const start = parseClockMinutes(inTimeStr);
  const end = parseClockMinutes(outTimeStr);
  if (start === null || end === null) return "";
  let diff = end - start;
  if (diff < 0) diff += 24 * 60;
  const h = Math.floor(diff / 60);
  const m = diff % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

function getAttendanceHistoryList() {
  let list = [];
  try {
    list = JSON.parse(localStorage.getItem("savitha_attendance_history") || "null");
  } catch (e) {
    list = null;
  }
  if (!Array.isArray(list)) {
    list = [];
    // Seed from existing daily attendance & logs stored locally so past check-ins are visible right away
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (!k) continue;
        if (k.startsWith("savitha_attendance_log_")) {
          const dKey = k.replace("savitha_attendance_log_", "");
          const dayLogs = JSON.parse(localStorage.getItem(k) || "[]");
          dayLogs.forEach((l, idx) => {
            list.push({
              log_id: `seed_log_${dKey}_${idx}_${l.staff_name}`,
              staff_id: "",
              date_key: dKey,
              staff_name: l.staff_name || "Staff",
              role_title: l.role_title || "Kitchen",
              shift: l.shift || "",
              action: l.action || "Checked In",
              event_time: l.time || "—",
              check_in_time: l.action === "Checked In" ? (l.time || "—") : (l.check_in_time || "—"),
              check_out_time: l.action === "Checked Out" ? (l.time || "—") : (l.check_out_time || "—"),
              duration: l.duration || "",
              timestamp: Date.parse(dKey) || (Date.now() - idx * 1000)
            });
          });
        } else if (k.startsWith("savitha_attendance_") && !k.startsWith("savitha_attendance_log_") && k !== "savitha_attendance_history") {
          const dKey = k.replace("savitha_attendance_", "");
          const dayRoster = JSON.parse(localStorage.getItem(k) || "[]");
          dayRoster.forEach((s, idx) => {
            if (s.check_in_time && s.check_in_time !== "—") {
              const hasOut = s.check_out_time && s.check_out_time !== "—";
              list.push({
                log_id: `seed_roster_${dKey}_${s.id || idx}`,
                staff_id: s.id || "",
                date_key: dKey,
                staff_name: s.staff_name || "Staff",
                role_title: s.role_title || "Kitchen",
                shift: s.shift || "",
                action: hasOut ? "Checked Out" : "Checked In",
                event_time: hasOut ? s.check_out_time : s.check_in_time,
                check_in_time: s.check_in_time,
                check_out_time: hasOut ? s.check_out_time : "—",
                duration: hasOut ? calculateShiftDuration(s.check_in_time, s.check_out_time) : "",
                timestamp: Date.parse(dKey) || Date.now()
              });
            }
          });
        }
      }
      // Deduplicate seeded items cleanly
      const seen = new Set();
      list = list.filter(item => {
        const sig = `${item.date_key}|${item.staff_name}|${item.action}|${item.event_time}`;
        if (seen.has(sig)) return false;
        seen.add(sig);
        return true;
      });
      localStorage.setItem("savitha_attendance_history", JSON.stringify(list));
    } catch (e) {}
  }
  return list;
}

function appendAttendanceLog(dateKey, staffName, roleTitle, action, timeStr, extra = {}) {
  try {
    const key = `savitha_attendance_log_${dateKey}`;
    const logs = JSON.parse(localStorage.getItem(key) || "[]");
    logs.unshift({ staff_name: staffName, role_title: roleTitle, action, time: timeStr });
    localStorage.setItem(key, JSON.stringify(logs.slice(0, 50)));

    const hist = getAttendanceHistoryList();
    const ts = extra.timestamp || Date.now();
    hist.unshift({
      log_id: extra.log_id || `attlog_${ts}`,
      staff_id: extra.staff_id || "",
      date_key: dateKey,
      staff_name: staffName,
      role_title: roleTitle || "Kitchen",
      shift: extra.shift || "",
      action,
      event_time: timeStr,
      check_in_time: extra.check_in_time || (action === "Checked In" ? timeStr : "—"),
      check_out_time: extra.check_out_time || (action === "Checked Out" ? timeStr : "—"),
      duration: extra.duration || "",
      timestamp: ts
    });
    localStorage.setItem("savitha_attendance_history", JSON.stringify(hist.slice(0, 500)));
  } catch (e) {}
}

function checkInWorker(staffId) {
  const dateKey = new Date().toISOString().slice(0, 10);
  const roster = JSON.parse(localStorage.getItem(`savitha_attendance_${dateKey}`) || "[]");
  const s = roster.find(x => x.id === staffId);
  if (!s) return;
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const ts = Date.now();
  const logId = `attlog_${s.id}_${ts}`;
  s.status = "On Duty";
  s.check_in_time = nowStr;
  s.check_out_time = "—";
  localStorage.setItem(`savitha_attendance_${dateKey}`, JSON.stringify(roster));
  appendAttendanceLog(dateKey, s.staff_name, s.role_title, "Checked In", nowStr, {
    log_id: logId,
    staff_id: s.id,
    shift: s.shift || "",
    check_in_time: nowStr,
    check_out_time: "—",
    duration: "",
    timestamp: ts
  });
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/ops/attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...s,
        date_key: dateKey,
        action: "Checked In",
        event_time: nowStr,
        log_id: logId,
        timestamp: ts
      })
    }).catch(() => {});
  }
  renderOpsDashboard();
  showToast(`🟢 ${s.staff_name} checked IN at ${nowStr}`, "success");
}

function checkOutWorker(staffId) {
  const dateKey = new Date().toISOString().slice(0, 10);
  const roster = JSON.parse(localStorage.getItem(`savitha_attendance_${dateKey}`) || "[]");
  const s = roster.find(x => x.id === staffId);
  if (!s) return;
  const nowStr = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const ts = Date.now();
  const logId = `attlog_${s.id}_${ts}`;
  const duration = calculateShiftDuration(s.check_in_time, nowStr);
  s.status = "Checked Out";
  s.check_out_time = nowStr;
  localStorage.setItem(`savitha_attendance_${dateKey}`, JSON.stringify(roster));
  appendAttendanceLog(dateKey, s.staff_name, s.role_title, "Checked Out", nowStr, {
    log_id: logId,
    staff_id: s.id,
    shift: s.shift || "",
    check_in_time: s.check_in_time || "—",
    check_out_time: nowStr,
    duration,
    timestamp: ts
  });
  if (isBackendConnected) {
    fetch(`${API_BASE}/api/ops/attendance`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...s,
        date_key: dateKey,
        action: "Checked Out",
        event_time: nowStr,
        duration,
        log_id: logId,
        timestamp: ts
      })
    }).catch(() => {});
  }
  renderOpsDashboard();
  showToast(`🔴 ${s.staff_name} checked OUT at ${nowStr}${duration ? ` (${duration})` : ""}`, "info");
}

async function loadAttendanceHistoryFromBackend() {
  if (!isBackendConnected) {
    renderAttendanceHistoryTable();
    return;
  }
  try {
    const resp = await fetch(`${API_BASE}/api/ops/attendance/history`);
    if (resp.ok) {
      const data = await resp.json();
      const serverList = Array.isArray(data.history) ? data.history : [];
      const localList = getAttendanceHistoryList();
      const byId = new Map();
      localList.forEach(item => {
        if (item.log_id) byId.set(item.log_id, item);
      });
      serverList.forEach(item => {
        if (item.log_id) byId.set(item.log_id, item);
      });
      const merged = Array.from(byId.values()).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0)).slice(0, 500);
      localStorage.setItem("savitha_attendance_history", JSON.stringify(merged));
    }
  } catch (e) {}
  renderAttendanceHistoryTable();
}

function refreshAttendanceHistory() {
  loadAttendanceHistoryFromBackend();
  showToast("🔄 Refreshed staff check-in & check-out history!", "info");
}

function resetAttendanceHistoryFilters() {
  const sEl = document.getElementById("att-hist-search");
  const dEl = document.getElementById("att-hist-date");
  const aEl = document.getElementById("att-hist-action");
  if (sEl) sEl.value = "";
  if (dEl) dEl.value = "";
  if (aEl) aEl.value = "all";
  renderAttendanceHistoryTable();
}

function renderAttendanceHistoryTable() {
  const tbody = document.getElementById("ops-attendance-history-tbody");
  const summaryEl = document.getElementById("att-hist-summary");
  if (!tbody) return;

  const q = (document.getElementById("att-hist-search")?.value || "").trim().toLowerCase();
  const dateFilter = (document.getElementById("att-hist-date")?.value || "").trim();
  const actionFilter = document.getElementById("att-hist-action")?.value || "all";

  const allLogs = getAttendanceHistoryList();
  const filtered = allLogs.filter(item => {
    if (dateFilter && item.date_key !== dateFilter) return false;
    if (actionFilter !== "all" && item.action !== actionFilter) return false;
    if (q) {
      const text = `${item.staff_name || ""} ${item.role_title || ""} ${item.shift || ""}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  if (summaryEl) {
    const checkIns = filtered.filter(x => x.action === "Checked In").length;
    const checkOuts = filtered.filter(x => x.action === "Checked Out").length;
    summaryEl.textContent = `${checkIns} Check-In${checkIns === 1 ? "" : "s"} • ${checkOuts} Check-Out${checkOuts === 1 ? "" : "s"}`;
  }

  if (filtered.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="7" style="padding:18px; text-align:center; color:var(--text-muted); font-size:0.84rem;">
          No check-in / check-out history records match the selected filters.
        </td>
      </tr>
    `;
    return;
  }

  tbody.innerHTML = filtered.slice(0, 150).map(item => {
    const isOut = item.action === "Checked Out";
    const actionBadge = isOut
      ? `<span style="background:#fee2e2; color:#b91c1c; padding:3px 9px; border-radius:999px; font-size:0.72rem; font-weight:800; white-space:nowrap;">🔴 Checked Out</span>`
      : `<span style="background:#dcfce7; color:#15803d; padding:3px 9px; border-radius:999px; font-size:0.72rem; font-weight:800; white-space:nowrap;">🟢 Checked In</span>`;
    const dur = item.duration || ((item.check_in_time && item.check_in_time !== "—" && item.check_out_time && item.check_out_time !== "—")
      ? calculateShiftDuration(item.check_in_time, item.check_out_time) : "");

    return `
      <tr style="border-bottom:1px solid #f1f5f9;">
        <td style="padding:10px 12px; font-weight:700; color:#475569; white-space:nowrap;">${escapeHtml(item.date_key || "—")}</td>
        <td style="padding:10px 12px; font-weight:800; color:var(--text-main);">${escapeHtml(item.staff_name || "Staff")}</td>
        <td style="padding:10px 12px; color:var(--text-muted); font-size:0.78rem;">
          ${escapeHtml(item.role_title || "Kitchen")}${item.shift ? `<div style="font-size:0.7rem; color:#64748b;">Shift: ${escapeHtml(item.shift)}</div>` : ""}
        </td>
        <td style="padding:10px 12px;">${actionBadge}</td>
        <td style="padding:10px 12px; font-weight:800; color:#059669; white-space:nowrap;">${escapeHtml(item.check_in_time || (isOut ? "—" : item.event_time) || "—")}</td>
        <td style="padding:10px 12px; font-weight:800; color:#dc2626; white-space:nowrap;">${escapeHtml(item.check_out_time || (isOut ? item.event_time : "—") || "—")}</td>
        <td style="padding:10px 12px; font-weight:700; color:#334155; white-space:nowrap;">${escapeHtml(dur || "—")}</td>
      </tr>
    `;
  }).join("");
}

function toggleStaffAttendance(staffId) {
  const dateKey = new Date().toISOString().slice(0, 10);
  const roster = JSON.parse(localStorage.getItem(`savitha_attendance_${dateKey}`) || "[]");
  const s = roster.find(x => x.id === staffId);
  if (!s) return;
  if (s.status === "On Duty") checkOutWorker(staffId);
  else checkInWorker(staffId);
}

function submitFacilityIssue(e) {
  if (e) e.preventDefault();
  const area = document.getElementById("facility-area-input")?.value || "Main Dining Hall";
  const issueText = (document.getElementById("facility-issue-input")?.value || "").trim();
  const priority = document.getElementById("facility-priority-input")?.value || "Normal";
  if (!issueText) return;
  const issues = JSON.parse(localStorage.getItem("savitha_facility_issues") || "[]");
  const newIssue = {
    id: "fac_" + Date.now(),
    area,
    issue: issueText,
    priority,
    status: "Open",
    reported_at: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };
  issues.unshift(newIssue);
  localStorage.setItem("savitha_facility_issues", JSON.stringify(issues));
  if (document.getElementById("facility-issue-input")) document.getElementById("facility-issue-input").value = "";
  fetch(`${API_BASE}/api/ops/facility`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newIssue)
  }).catch(() => {});
  renderOpsDashboard();
  showToast("🛠️ Facility ticket logged!", "info");
}

function toggleFacilityStatus(issueId) {
  const issues = JSON.parse(localStorage.getItem("savitha_facility_issues") || "[]");
  const target = issues.find(i => i.id === issueId);
  if (target) {
    target.status = target.status === "Resolved" ? "Open" : "Resolved";
    localStorage.setItem("savitha_facility_issues", JSON.stringify(issues));
    fetch(`${API_BASE}/api/ops/facility`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(target)
    }).catch(() => {});
  }
  renderOpsDashboard();
}

// --- PWA Install Support ---
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    const btn = document.getElementById("btn-pwa-install");
    if (btn) btn.innerHTML = `<span>📲</span> Install Savitha Canteen App Now (1-Click)`;
  });
}

function triggerPWAInstall() {
  const guide = document.getElementById("pwa-phone-install-guide");
  const isStandalone = window.matchMedia && window.matchMedia("(display-mode: standalone)").matches;
  if (isStandalone) {
    showToast("✅ Savitha Canteen is already running as an App!", "success");
    return;
  }
  if (deferredInstallPrompt) {
    if (guide) guide.style.display = "none";
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.then((choice) => {
      if (choice && choice.outcome === "accepted") {
        showToast("🎉 Installing Savitha Canteen App...", "success");
      }
      deferredInstallPrompt = null;
    }).catch(() => {});
  } else {
    if (guide) {
      guide.style.display = "block";
      guide.style.borderColor = "#4f46e5";
      guide.style.boxShadow = "0 0 0 3px rgba(79, 70, 229, 0.22)";
      try { guide.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch (e) {}
    }
    const isLocalHost = window.location && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");
    const isHttps = window.location && window.location.protocol === "https:";
    if (!isLocalHost && !isHttps) {
      showToast("📲 On phone Wi-Fi HTTP: tap browser ⋮ → 'Add to home screen' (or use HTTPS link for 1-click App install)!", "info");
    } else {
      showToast("📲 Click the Install App (⊕ / ⊞) icon in your browser address bar, or follow steps below!", "info");
    }
  }
}

function updateMobileBottomNavForContext(mode, activeStaffTab = "orders") {
  const nav = document.getElementById("mobile-bottom-nav");
  if (!nav) return;

  if (mode === "manager") {
    const activeOrdersCount = Array.isArray(liveOrders) ? liveOrders.filter(o => o.status !== "Picked Up").length : 0;
    nav.setAttribute("data-role-mode", "staff");
    nav.innerHTML = `
      <button type="button" class="mobile-nav-item ${activeStaffTab === "orders" ? "active" : ""}" id="mob-staff-live" onclick="switchManagerTab('orders')">
        <span class="mob-nav-icon">🔔</span>
        <span class="mob-nav-label">Live</span>
        <span class="mob-nav-badge" id="mob-staff-live-badge" style="${activeOrdersCount > 0 ? "display:flex;" : "display:none;"}">${activeOrdersCount}</span>
      </button>
      <button type="button" class="mobile-nav-item ${activeStaffTab === "pos" ? "active" : ""}" id="mob-staff-pos" onclick="switchManagerTab('pos')">
        <span class="mob-nav-icon">🧾</span>
        <span class="mob-nav-label">Counter POS</span>
      </button>
      <button type="button" class="mobile-nav-item ${activeStaffTab === "inventory" ? "active" : ""}" id="mob-staff-stock" onclick="switchManagerTab('inventory')">
        <span class="mob-nav-icon">📦</span>
        <span class="mob-nav-label">Stock/Menu</span>
      </button>
      <button type="button" class="mobile-nav-item ${activeStaffTab === "ops" ? "active" : ""}" id="mob-staff-ops" onclick="switchManagerTab('ops')">
        <span class="mob-nav-icon">📋</span>
        <span class="mob-nav-label">Staff/Ops</span>
      </button>
      <button type="button" class="mobile-nav-item" id="mob-nav-share" onclick="openNetworkShareModal()">
        <span class="mob-nav-icon">📱</span>
        <span class="mob-nav-label">Login QR</span>
      </button>
    `;
    return;
  }

  // Restore student/guest bottom nav if previously in staff mode
  if (nav.getAttribute("data-role-mode") === "staff") {
    nav.setAttribute("data-role-mode", "student");
    nav.innerHTML = `
      <button type="button" class="mobile-nav-item" id="mob-nav-about" onclick="navigateToSection('about')">
        <span class="mob-nav-icon">🏛️</span>
        <span class="mob-nav-label">About</span>
      </button>
      <button type="button" class="mobile-nav-item" id="mob-nav-menu" onclick="handleMenuAccessRequest()">
        <span class="mob-nav-icon">🍽️</span>
        <span class="mob-nav-label">Food Menu</span>
      </button>
      <button type="button" class="mobile-nav-item" id="mob-nav-orders" onclick="openMyOrdersModal()">
        <span class="mob-nav-icon">📦</span>
        <span class="mob-nav-label">Orders</span>
        <span class="mob-nav-badge" id="mob-orders-badge" style="display:none;">0</span>
      </button>
      <button type="button" class="mobile-nav-item" id="mob-nav-cart" onclick="openCartModal()">
        <span class="mob-nav-icon">🛒</span>
        <span class="mob-nav-label">Cart</span>
        <span class="mob-nav-badge" id="mob-cart-badge" style="display:none;">0</span>
      </button>
      <button type="button" class="mobile-nav-item" id="mob-nav-share" onclick="openNetworkShareModal()">
        <span class="mob-nav-icon">📱</span>
        <span class="mob-nav-label">Login QR</span>
      </button>
    `;
    if (typeof updateMyOrdersCount === "function") updateMyOrdersCount();
    if (typeof updateCartBar === "function") updateCartBar();
  }
}

// =========================================================================
// STAFF MENU & TODAY'S SPECIAL CUSTOMIZATION ENGINE
// =========================================================================
const DEFAULT_TODAYS_SPECIAL = {
  title: "Royal Dum Biryani Combo",
  desc: "Biryani Bowl + Pakoda + Chilled Lime Soda",
  price: 99,
  originalPrice: 149,
  badge: "🔥 TODAY'S SPECIAL",
  image: "assets/veg_biryani.jpg"
};

function getStoredJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

function saveStoredJson(key, val) {
  try {
    localStorage.setItem(key, JSON.stringify(val));
  } catch (e) {}
}

function applyTodaysSpecialToUI(specialObj) {
  if (!specialObj || typeof specialObj !== "object") return;
  const spec = { ...DEFAULT_TODAYS_SPECIAL, ...specialObj };
  const price = Math.max(1, parseInt(spec.price, 10) || 99);
  const origPrice = Math.max(price, parseInt(spec.originalPrice, 10) || price);
  const savePct = origPrice > price ? Math.round(((origPrice - price) / origPrice) * 100) : 0;

  const elBadge = document.getElementById("special-banner-badge");
  const elSave = document.getElementById("special-banner-save");
  const elDate = document.getElementById("special-banner-date");
  const elTitle = document.getElementById("special-banner-title");
  const elDesc = document.getElementById("special-banner-desc");
  const elPrice = document.getElementById("special-banner-price");
  const elOrig = document.getElementById("special-banner-orig-price");
  const elBtn = document.getElementById("btn-add-special-deal");
  const elImg = document.getElementById("special-banner-img");

  if (elBadge) elBadge.textContent = spec.badge || "🔥 TODAY'S SPECIAL";
  if (elSave) {
    elSave.textContent = savePct > 0 ? `Save ${savePct}%` : "Special Deal";
    elSave.style.display = "inline-block";
  }
  if (elDate) {
    elDate.textContent = spec.updatedDate || "Daily";
  }
  if (elTitle) elTitle.textContent = spec.title || "Today's Special";
  if (elDesc) elDesc.textContent = spec.desc || "";
  if (elPrice) elPrice.textContent = `₹${price}`;
  if (elOrig) {
    if (origPrice > price) {
      elOrig.textContent = `₹${origPrice}`;
      elOrig.style.display = "inline";
    } else {
      elOrig.style.display = "none";
    }
  }
  if (elBtn) elBtn.innerHTML = `<span class="cart-btn-icon">🛒</span> Add @ ₹${price}`;
  if (elImg && spec.image) elImg.src = spec.image;

  // Keep todays_special_combo in DISHES and inventory synced
  const fullName = `Today's Special: ${spec.title}`;
  const dishEntry = DISHES.find(d => d.id === "todays_special_combo");
  if (dishEntry) {
    dishEntry.name = fullName;
    dishEntry.price = price;
    dishEntry.originalPrice = origPrice > price ? origPrice : null;
    dishEntry.desc = spec.desc || dishEntry.desc;
    dishEntry.image = spec.image || dishEntry.image;
    dishEntry.demandStatus = `${spec.badge || "🔥 DEAL OF THE DAY"} • FLAT ₹${price}`;
  }
  const inv = getInventory();
  const invEntry = inv.find(i => i.id === "todays_special_combo");
  if (invEntry) {
    invEntry.name = fullName;
    invEntry.price = price;
    saveInventory();
  }
}

function upsertDishInCatalog(dishData) {
  if (!dishData || !dishData.id) return;
  const normalized = {
    id: String(dishData.id),
    name: String(dishData.name || "Untitled Dish"),
    category: String(dishData.category || "lunch"),
    price: Math.max(1, parseInt(dishData.price, 10) || 40),
    originalPrice: dishData.originalPrice ? Math.max(1, parseInt(dishData.originalPrice, 10) || 0) : null,
    isVeg: dishData.isVeg !== undefined ? Boolean(dishData.isVeg) : true,
    image: String(dishData.image || "assets/veg_biryani.jpg"),
    desc: String(dishData.desc || ""),
    demandStatus: String(dishData.demandStatus || "⭐ Chef's Fresh Pick"),
    rating: Number(dishData.rating) || 4.8,
    reviews: parseInt(dishData.reviews, 10) || 45
  };
  if (normalized.originalPrice && normalized.originalPrice <= normalized.price) {
    normalized.originalPrice = null;
  }

  const idx = DISHES.findIndex(d => d.id === normalized.id);
  if (idx !== -1) {
    DISHES[idx] = { ...DISHES[idx], ...normalized };
  } else {
    DISHES.push(normalized);
  }

  const inv = getInventory();
  const invIdx = inv.findIndex(i => i.id === normalized.id);
  if (invIdx !== -1) {
    inv[invIdx].name = normalized.name;
    inv[invIdx].category = normalized.category;
    inv[invIdx].price = normalized.price;
  } else {
    inv.push({
      id: normalized.id,
      name: normalized.name,
      category: normalized.category,
      price: normalized.price,
      stock: 50,
      threshold: 10,
      status: "in_stock",
      lastUpdated: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  }
  saveInventory();
}

function removeDishFromCatalog(dishId) {
  const dIdx = DISHES.findIndex(d => d.id === dishId);
  if (dIdx !== -1) DISHES.splice(dIdx, 1);

  const inv = getInventory();
  const iIdx = inv.findIndex(i => i.id === dishId);
  if (iIdx !== -1) {
    inv.splice(iIdx, 1);
    saveInventory();
  }
}

function refreshAllMenuViews() {
  renderDishes();
  renderInventoryDashboard();
  updateInventoryBadge();
  if (typeof renderPOSMenu === "function") renderPOSMenu();
  if (typeof renderDisplayBoard === "function") renderDisplayBoard();
}

async function loadCustomMenuOverrides(fetchFromApi = false) {
  // 1. Apply local overrides first so UI renders immediately
  const localDeleted = getStoredJson("savitha_deleted_dishes", []);
  localDeleted.forEach(id => removeDishFromCatalog(id));

  const localDishes = getStoredJson("savitha_custom_dishes", {});
  Object.values(localDishes).forEach(d => {
    if (!localDeleted.includes(d.id)) upsertDishInCatalog(d);
  });

  const localSpec = getStoredJson("savitha_todays_special", null);
  if (localSpec) applyTodaysSpecialToUI(localSpec);

  // 2. Sync with Flask backend if connected
  if (fetchFromApi && isBackendConnected) {
    try {
      const resp = await fetch(`${API_BASE}/api/menu`);
      if (resp.ok) {
        const data = await resp.json();
        const serverDeleted = Array.isArray(data.deleted_ids) ? data.deleted_ids : [];
        if (serverDeleted.length > 0) {
          saveStoredJson("savitha_deleted_dishes", serverDeleted);
          serverDeleted.forEach(id => removeDishFromCatalog(id));
        }
        if (Array.isArray(data.dishes) && data.dishes.length > 0) {
          const map = getStoredJson("savitha_custom_dishes", {});
          data.dishes.forEach(d => {
            if (!serverDeleted.includes(d.id)) {
              map[d.id] = d;
              upsertDishInCatalog(d);
            }
          });
          saveStoredJson("savitha_custom_dishes", map);
        }
        if (data.todays_special) {
          saveStoredJson("savitha_todays_special", data.todays_special);
          applyTodaysSpecialToUI(data.todays_special);
        }
        refreshAllMenuViews();
      }
    } catch (e) {}
  }
}

function populateSpecialPresetDropdown() {
  const presetSel = document.getElementById("edit-spec-preset");
  if (!presetSel) return;
  const options = ['<option value="">-- Choose a dish from menu to auto-fill --</option>'];
  DISHES.filter(d => d.id !== "todays_special_combo").forEach(d => {
    options.push(`<option value="${escapeHtml(d.id)}">${escapeHtml(d.name)} (₹${d.price})</option>`);
  });
  presetSel.innerHTML = options.join("");
}

function applySpecialPreset(dishId) {
  if (!dishId) return;
  const dish = DISHES.find(d => d.id === dishId);
  if (!dish) return;
  const orig = Number(dish.originalPrice || dish.price || 100);
  const offer = Math.max(10, Math.round(orig * 0.8));
  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? "";
  };
  setVal("edit-spec-title", `${dish.name} Special`);
  setVal("edit-spec-desc", dish.desc || `Fresh ${dish.name} at special daily price`);
  setVal("edit-spec-price", offer);
  setVal("edit-spec-orig-price", orig);
  setVal("edit-spec-badge", "🔥 TODAY'S SPECIAL");
  setVal("edit-spec-image", dish.image || "assets/veg_biryani.jpg");
}

function openEditSpecialModal() {
  populateSpecialPresetDropdown();
  const spec = getStoredJson("savitha_todays_special", null) || (() => {
    const combo = DISHES.find(d => d.id === "todays_special_combo");
    return combo ? {
      title: combo.name.replace(/^Today's Special:\s*/i, ""),
      desc: combo.desc,
      price: combo.price,
      originalPrice: combo.originalPrice || 149,
      badge: "🔥 TODAY'S SPECIAL",
      image: combo.image
    } : { ...DEFAULT_TODAYS_SPECIAL };
  })();

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? "";
  };
  setVal("edit-spec-preset", "");
  setVal("edit-spec-title", spec.title);
  setVal("edit-spec-desc", spec.desc);
  setVal("edit-spec-price", spec.price);
  setVal("edit-spec-orig-price", spec.originalPrice || "");
  setVal("edit-spec-badge", spec.badge || "🔥 TODAY'S SPECIAL");
  setVal("edit-spec-image", spec.image || "assets/veg_biryani.jpg");

  const updatedEl = document.getElementById("edit-spec-last-updated");
  if (updatedEl) {
    updatedEl.textContent = spec.updatedDate
      ? `Last Updated: ${spec.updatedDate} • Change anytime for today`
      : "Update daily special for all students";
  }

  const modal = document.getElementById("edit-special-modal");
  if (modal) modal.classList.add("show");
}

function closeEditSpecialModal() {
  const modal = document.getElementById("edit-special-modal");
  if (modal) modal.classList.remove("show");
}

async function saveTodaysSpecialEdit(event) {
  if (event) event.preventDefault();
  const title = (document.getElementById("edit-spec-title")?.value || "").trim();
  const desc = (document.getElementById("edit-spec-desc")?.value || "").trim();
  const price = parseInt(document.getElementById("edit-spec-price")?.value || "99", 10);
  const origRaw = document.getElementById("edit-spec-orig-price")?.value;
  const originalPrice = origRaw ? parseInt(origRaw, 10) : null;
  const badge = (document.getElementById("edit-spec-badge")?.value || "🔥 TODAY'S SPECIAL").trim();
  const image = (document.getElementById("edit-spec-image")?.value || "assets/veg_biryani.jpg").trim();

  if (!title || isNaN(price) || price < 1) {
    showToast("Please enter a valid deal title and price.", "warning");
    return;
  }

  const updatedDate = new Date().toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  const payload = { title, desc, price, originalPrice, badge, image, updatedDate };
  saveStoredJson("savitha_todays_special", payload);
  applyTodaysSpecialToUI(payload);
  refreshAllMenuViews();

  try {
    await fetch(`${API_BASE}/api/menu/special`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
  } catch (e) {}

  closeEditSpecialModal();
  showToast(`🌟 Updated Today's Special (${updatedDate}): "${title}" @ ₹${price}!`, "success");
}

function openEditDishModal(dishId) {
  const dish = DISHES.find(d => d.id === dishId) || getInventoryItem(dishId);
  if (!dish) {
    showToast("Dish not found.", "warning");
    return;
  }
  const titleEl = document.getElementById("edit-dish-modal-title");
  if (titleEl) titleEl.textContent = `Edit Dish: ${dish.name}`;

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? "";
  };
  setVal("edit-dish-id", dish.id);
  setVal("edit-dish-name", dish.name);
  setVal("edit-dish-category", dish.category || "lunch");
  setVal("edit-dish-veg", dish.isVeg === false ? "false" : "true");
  setVal("edit-dish-price", dish.price);
  setVal("edit-dish-orig-price", dish.originalPrice || "");
  setVal("edit-dish-demand", dish.demandStatus || "");
  setVal("edit-dish-image", dish.image || "assets/veg_biryani.jpg");
  setVal("edit-dish-desc", dish.desc || "");

  const delBtn = document.getElementById("btn-delete-dish");
  if (delBtn) {
    delBtn.style.display = dish.id === "todays_special_combo" ? "none" : "inline-flex";
  }

  const modal = document.getElementById("edit-dish-modal");
  if (modal) modal.classList.add("show");
}

function openAddNewDishModal() {
  const titleEl = document.getElementById("edit-dish-modal-title");
  if (titleEl) titleEl.textContent = "Add New Menu Dish";

  const setVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val ?? "";
  };
  setVal("edit-dish-id", "");
  setVal("edit-dish-name", "");
  setVal("edit-dish-category", "lunch");
  setVal("edit-dish-veg", "true");
  setVal("edit-dish-price", "");
  setVal("edit-dish-orig-price", "");
  setVal("edit-dish-demand", "⭐ Fresh Kitchen Addition");
  setVal("edit-dish-image", "assets/veg_biryani.jpg");
  setVal("edit-dish-desc", "");

  const delBtn = document.getElementById("btn-delete-dish");
  if (delBtn) delBtn.style.display = "none";

  const modal = document.getElementById("edit-dish-modal");
  if (modal) modal.classList.add("show");
}

function closeEditDishModal() {
  const modal = document.getElementById("edit-dish-modal");
  if (modal) modal.classList.remove("show");
}

async function saveDishEdit(event) {
  if (event) event.preventDefault();
  let dishId = (document.getElementById("edit-dish-id")?.value || "").trim();
  const name = (document.getElementById("edit-dish-name")?.value || "").trim();
  const category = (document.getElementById("edit-dish-category")?.value || "lunch").trim();
  const isVeg = (document.getElementById("edit-dish-veg")?.value || "true") === "true";
  const price = parseInt(document.getElementById("edit-dish-price")?.value || "0", 10);
  const origRaw = document.getElementById("edit-dish-orig-price")?.value;
  const originalPrice = origRaw ? parseInt(origRaw, 10) : null;
  const demandStatus = (document.getElementById("edit-dish-demand")?.value || "⭐ Chef's Fresh Pick").trim();
  const image = (document.getElementById("edit-dish-image")?.value || "assets/veg_biryani.jpg").trim();
  const desc = (document.getElementById("edit-dish-desc")?.value || "").trim();

  if (!name || isNaN(price) || price < 1) {
    showToast("Please enter a valid dish name and price.", "warning");
    return;
  }

  const isNew = !dishId;
  if (isNew) {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") || "dish";
    dishId = `custom_${slug}_${Date.now().toString().slice(-4)}`;
  }

  const existing = DISHES.find(d => d.id === dishId);
  const payload = {
    id: dishId,
    name,
    category,
    price,
    originalPrice,
    isVeg,
    image,
    desc,
    demandStatus,
    rating: existing ? existing.rating : 4.8,
    reviews: existing ? existing.reviews : 32
  };

  // Remove from deleted list if re-added
  const deleted = getStoredJson("savitha_deleted_dishes", []).filter(id => id !== dishId);
  saveStoredJson("savitha_deleted_dishes", deleted);

  const customMap = getStoredJson("savitha_custom_dishes", {});
  customMap[dishId] = payload;
  saveStoredJson("savitha_custom_dishes", customMap);

  upsertDishInCatalog(payload);
  refreshAllMenuViews();

  if (isBackendConnected) {
    try {
      await fetch(`${API_BASE}/api/menu/dish`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
    } catch (e) {}
  }

  closeEditDishModal();
  showToast(isNew ? `➕ Added "${name}" (₹${price}) to menu!` : `✅ Updated "${name}" (₹${price})!`, "success");
}

async function deleteCustomDish() {
  const dishId = (document.getElementById("edit-dish-id")?.value || "").trim();
  if (!dishId || dishId === "todays_special_combo") {
    showToast("Today's Special cannot be deleted — edit it instead.", "warning");
    return;
  }
  const dish = DISHES.find(d => d.id === dishId);
  const dishName = dish ? dish.name : dishId;

  const deleted = getStoredJson("savitha_deleted_dishes", []);
  if (!deleted.includes(dishId)) deleted.push(dishId);
  saveStoredJson("savitha_deleted_dishes", deleted);

  const customMap = getStoredJson("savitha_custom_dishes", {});
  delete customMap[dishId];
  saveStoredJson("savitha_custom_dishes", customMap);

  removeDishFromCatalog(dishId);
  refreshAllMenuViews();

  if (isBackendConnected) {
    try {
      await fetch(`${API_BASE}/api/menu/dish/${encodeURIComponent(dishId)}`, {
        method: "DELETE"
      });
    } catch (e) {}
  }

  closeEditDishModal();
  showToast(`🗑️ Removed "${dishName}" from menu.`, "info");
}

if (typeof window !== "undefined") {
  window.handleMenuSearch = handleMenuSearch;
  window.executeMenuSearch = executeMenuSearch;
  window.clearMenuSearch = clearMenuSearch;
  window.toggleCartCouponBox = toggleCartCouponBox;
  window.toggleCartCustomerEdit = toggleCartCustomerEdit;
  window.selectPaymentChannel = selectPaymentChannel;
  window.selectManualSubMethod = selectManualSubMethod;
  window.connectPhonePePay = connectPhonePePay;
  window.connectPaytmPay = connectPaytmPay;
  window.submitStaffManualPayment = submitStaffManualPayment;
  window.markManualOrderPaid = markManualOrderPaid;
  window.copyUpiId = copyUpiId;
  window.renderManagerPaymentHistory = renderManagerPaymentHistory;
  window.topUpUserWallet = topUpUserWallet;
  window.selectPaymentMethod = selectPaymentChannel;
  window.setSelectedBlock = setSelectedBlock;
  window.toggleOrderAlerts = toggleOrderAlerts;
  window.rateOrderDish = rateOrderDish;
  window.markOrderPickedUp = markOrderPickedUp;
  window.openDisplayMode = openDisplayMode;
  window.exitDisplayMode = exitDisplayMode;
  window.renderDisplayBoard = renderDisplayBoard;
  window.renderPOSMenu = renderPOSMenu;
  window.addPOSItem = addPOSItem;
  window.updatePOSQty = updatePOSQty;
  window.clearPOSCart = clearPOSCart;
  window.checkoutPOSOrder = checkoutPOSOrder;
  window.printOrderKOT = printOrderKOT;
  window.closeKOTModal = closeKOTModal;
  window.switchInventorySubTab = switchInventorySubTab;
  window.adjustRawStock = adjustRawStock;
  window.restockAllRawIngredients = restockAllRawIngredients;
  window.toggleChecklistTask = toggleChecklistTask;
  window.addChecklistTask = addChecklistTask;
  window.addStaffWorker = addStaffWorker;
  window.checkInWorker = checkInWorker;
  window.checkOutWorker = checkOutWorker;
  window.toggleStaffAttendance = toggleStaffAttendance;
  window.loadAttendanceHistoryFromBackend = loadAttendanceHistoryFromBackend;
  window.renderAttendanceHistoryTable = renderAttendanceHistoryTable;
  window.refreshAttendanceHistory = refreshAttendanceHistory;
  window.resetAttendanceHistoryFilters = resetAttendanceHistoryFilters;
  window.refreshNetworkShareQR = refreshNetworkShareQR;
  window.applyCustomShareUrl = applyCustomShareUrl;
  window.submitFacilityIssue = submitFacilityIssue;
  window.toggleFacilityStatus = toggleFacilityStatus;
  window.triggerPWAInstall = triggerPWAInstall;
  window.updateMobileBottomNavForContext = updateMobileBottomNavForContext;
  window.openStudentWhatsApp = openStudentWhatsApp;
  window.openEditSpecialModal = openEditSpecialModal;
  window.closeEditSpecialModal = closeEditSpecialModal;
  window.applySpecialPreset = applySpecialPreset;
  window.saveTodaysSpecialEdit = saveTodaysSpecialEdit;
  window.openTenthRewardModal = openTenthRewardModal;
  window.closeTenthRewardModal = closeTenthRewardModal;
  window.claimTenthRewardFromPopup = claimTenthRewardFromPopup;
  window.openEditDishModal = openEditDishModal;
  window.openAddNewDishModal = openAddNewDishModal;
  window.closeEditDishModal = closeEditDishModal;
  window.saveDishEdit = saveDishEdit;
  window.deleteCustomDish = deleteCustomDish;
  window.selectSwiggyPayOption = selectSwiggyPayOption;
  window.launchSelectedUpiApp = launchSelectedUpiApp;
  window.handleSwiggyPrimaryPayClick = handleSwiggyPrimaryPayClick;
  window.backToSwiggyMethodSelect = backToSwiggyMethodSelect;
  window.switchSwiggyPayTab = switchSwiggyPayTab;
  window.selectSwiggyBankOption = selectSwiggyBankOption;
  window.requestOrResendCheckoutOtp = requestOrResendCheckoutOtp;
  window.confirmCheckoutWithSmsOtp = confirmCheckoutWithSmsOtp;
  window.failSwiggySandboxPayment = failSwiggySandboxPayment;
  window.cancelSwiggyCheckoutModal = cancelSwiggyCheckoutModal;
  window.switchStudentAuthMode = switchStudentAuthMode;
  window.handleStudentRegister = handleStudentRegister;
  window.switchUserAccount = switchUserAccount;
}

if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", () => {
    updateWalletHeaderPill();
    updateAlertToggleUI();
    if (window.location && window.location.protocol.startsWith("http") && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("sw.js").catch(() => {});
    }
    if (window.location && window.location.search && window.location.search.includes("mode=display")) {
      setTimeout(() => openDisplayMode(), 150);
    }
  });
}
