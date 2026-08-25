// Central data loading manager with instant file:// fallback support
const DataManager = {
  tips: [
    {
      "id": "tip-1",
      "title": "Reduce Household Water Usage by 30%",
      "category": "Water",
      "readTime": "4 min read",
      "difficulty": "Easy",
      "impact": "High Impact",
      "image": "images/mt76z3dt-7981rw8.png",
      "shortDescription": "Simple daily modifications to your bathroom and kitchen routines can drastically reduce water waste.",
      "fullDescription": "Water conservation is one of the most effective ways to lower your environmental footprint. By making simple adjustments to daily household habits, such as installing low-flow aerators, turning off taps while brushing teeth, and fixing minor leaks promptly, an average home can save thousands of gallons of water annually.",
      "steps": [
        "Install aerators on all bathroom and kitchen faucets.",
        "Limit showers to 5 minutes or less.",
        "Turn off running water while brushing teeth or shaving.",
        "Fix dripping faucets immediately to avoid wasting up to 20 gallons daily."
      ],
      "keyTakeaways": [
        "Saves up to 1,000 gallons per month.",
        "Reduces monthly utility bills.",
        "Protects local watershed ecosystems."
      ],
      "featured": true
    },
    {
      "id": "tip-2",
      "title": "Mastering Home Composting Basics",
      "category": "Recycling",
      "readTime": "5 min read",
      "difficulty": "Medium",
      "impact": "High Impact",
      "image": "images/mt76z3dt-eztq76b.png",
      "shortDescription": "Turn kitchen scraps and yard waste into rich nutrient dense soil for your garden.",
      "fullDescription": "Composting diverts food scraps and organic waste from landfills, where they would otherwise release harmful methane emissions. Learn how to balance greens and browns to create nutrient-packed compost right in your backyard or kitchen balcony.",
      "steps": [
        "Select a dedicated compost bin or outdoor area.",
        "Layer nitrogen-rich greens (fruit peels, coffee grounds) with carbon-rich browns (dry leaves, cardboard).",
        "Keep compost moist like a wrung-out sponge.",
        "Turn the pile every 1-2 weeks to introduce oxygen."
      ],
      "keyTakeaways": [
        "Diverts over 30% of household waste from landfills.",
        "Enriches soil quality naturally without chemical fertilizers.",
        "Reduces household greenhouse gas emissions."
      ],
      "featured": true
    },
    {
      "id": "tip-3",
      "title": "Energy-Efficient Home Lighting Setup",
      "category": "Energy",
      "readTime": "3 min read",
      "difficulty": "Easy",
      "impact": "Medium Impact",
      "image": "images/mt76z3dt-rw3uc1x.png",
      "shortDescription": "Switching to LED lights and smart power strips dramatically slashes home energy consumption.",
      "fullDescription": "Lighting accounts for nearly 15% of a typical residential electricity bill. Upgrading to LED bulbs, taking advantage of natural daylighting, and unplugging phantom energy drainers can effortlessly lower your electricity footprint.",
      "steps": [
        "Replace traditional incandescent bulbs with high-efficiency LEDs.",
        "Use smart plugs or power strips with auto shutdown for electronics.",
        "Maximize natural sunlight by opening blinds during daytime hours.",
        "Clean light fixtures regularly to ensure maximum luminosity."
      ],
      "keyTakeaways": [
        "LED bulbs use up to 85% less energy than standard incandescent light bulbs.",
        "LEDs last up to 25 times longer.",
        "Cut household electricity expenses substantially."
      ],
      "featured": true
    },
    {
      "id": "tip-4",
      "title": "Zero-Waste Grocery Shopping Guide",
      "category": "Sustainable Living",
      "readTime": "6 min read",
      "difficulty": "Medium",
      "impact": "High Impact",
      "image": "images/mt76z3dt-2ek4kct.png",
      "shortDescription": "Avoid single-use plastics entirely with reusable produce bags and bulk store shopping habits.",
      "fullDescription": "Shopping zero-waste is easier than it seems. By preparing before visiting the grocery store with cotton bags, glass jars, and a clear list, you can purchase fresh produce and dry goods without taking home single-use plastic packaging.",
      "steps": [
        "Bring your own mesh produce bags and tote bags to the market.",
        "Buy dry items like rice, oats, and nuts from bulk bins.",
        "Choose items packaged in glass or cardboard over plastic containers.",
        "Support local farmers markets for fresher, package-free produce."
      ],
      "keyTakeaways": [
        "Eliminates hundreds of single-use plastic bags per year.",
        "Reduces food waste by buying exact bulk quantities needed.",
        "Supports local organic producers and eco-conscious businesses."
      ],
      "featured": false
    }
  ],

  products: [
    {
      "id": "prod-1",
      "name": "Bamboo Toothbrush Set",
      "category": "Personal Care",
      "price": 3.99,
      "rating": 4.8,
      "reviewsCount": 128,
      "image": "images/mt76xov9-ezbk79n.png",
      "shortDescription": "Biodegradable organic bamboo handle with soft charcoal-infused bristles.",
      "fullDescription": "Replace single-use plastic toothbrushes with this lightweight organic bamboo toothbrush set. Crafted from sustainably harvested bamboo with soft charcoal-infused bristles.",
      "features": [
        "100% Organically Grown Bamboo Handle",
        "Soft Charcoal-Infused BPA-Free Bristles",
        "Biodegradable & Eco-Friendly Packaging",
        "Naturally Antibacterial Properties"
      ],
      "featured": true
    },
    {
      "id": "prod-2",
      "name": "Reusable Water Bottle",
      "category": "Accessories",
      "price": 12.99,
      "rating": 4.9,
      "reviewsCount": 210,
      "image": "images/mt76xov9-jqfea0u.png",
      "shortDescription": "Vacuum insulated double-wall stainless steel bottle. Keeps drinks cold for 24h.",
      "fullDescription": "Say goodbye to disposable plastic bottles forever. Made from food-grade 18/8 stainless steel, this double-wall vacuum insulated flask keeps cold drinks chilly for 24h.",
      "features": [
        "18/8 Food Grade Stainless Steel",
        "BPA-Free & Leakproof Lid",
        "Keeps cold 24h / hot 12h",
        "Sweat-Proof Powder Coat Finish"
      ],
      "featured": true
    },
    {
      "id": "prod-3",
      "name": "Eco Laundry Detergent",
      "category": "Home & Kitchen",
      "price": 8.99,
      "rating": 4.7,
      "reviewsCount": 94,
      "image": "images/mt76xov9-1x7cj1k.png",
      "shortDescription": "Plant-powered concentrated sheets, zero-waste plastic free cardboard packaging.",
      "fullDescription": "Plant-powered laundry detergent sheets that dissolve completely in hot or cold water. Pre-measured sheets eliminate heavy plastic jugs and messy liquids.",
      "features": [
        "Zero-Waste Cardboard Packaging",
        "Dissolves Completely in Cold Water",
        "Hypoallergenic & Sensitive Skin Safe",
        "Phosphate-Free & Biodegradable Formula"
      ],
      "featured": true
    },
    {
      "id": "prod-4",
      "name": "Organic Cotton Tote Bag",
      "category": "Accessories",
      "price": 6.50,
      "rating": 4.6,
      "reviewsCount": 78,
      "image": "images/mt76y1x3-gces3ep.png",
      "shortDescription": "Heavy-duty organic cotton canvas shopping tote for plastic-free groceries.",
      "fullDescription": "Durable, washable organic cotton canvas tote bag with reinforced handles. Holds up to 30 lbs of fresh market produce.",
      "features": [
        "100% Certified Organic Cotton",
        "Reinforced Double-Stitched Handles",
        "Machine Washable & Reusable",
        "Zero Plastic Material"
      ],
      "featured": false
    },
    {
      "id": "prod-5",
      "name": "Beeswax Food Wraps (Set of 3)",
      "category": "Home & Kitchen",
      "price": 14.50,
      "rating": 4.8,
      "reviewsCount": 112,
      "image": "images/mt76y1x3-ibgeygh.png",
      "shortDescription": "Natural beeswax coated organic cotton wraps replacing single-use cling plastic wrap.",
      "fullDescription": "Washable, reusable food wraps crafted from organic cotton infused with sustainably sourced beeswax, jojoba oil, and tree resin.",
      "features": [
        "Set of Small, Medium & Large Wraps",
        "100% Natural Organic Cotton & Beeswax",
        "Reusable for Up to 1 Year",
        "Fully Compostable at End of Life"
      ],
      "featured": false
    },
    {
      "id": "prod-6",
      "name": "Glass Meal Prep Containers",
      "category": "Home & Kitchen",
      "price": 22.99,
      "rating": 4.9,
      "reviewsCount": 165,
      "image": "images/mt76y1x3-si52rhy.png",
      "shortDescription": "High borosilicate glass food storage containers with bamboo airtight lids.",
      "fullDescription": "Oven-safe borosilicate glass containers featuring eco-friendly bamboo wood lids with silicone airtight seals.",
      "features": [
        "Oven, Microwave & Dishwasher Safe Glass",
        "Airtight Natural Bamboo Lids",
        "Stain & Odor Resistant",
        "Stackable Space Saving Design"
      ],
      "featured": false
    }
  ],

  recycling: [
    {
      "id": "recy-1",
      "itemName": "Plastic Water & Soda Bottles",
      "category": "Recycle",
      "binType": "Recycle",
      "binColor": "#164b2a",
      "description": "Clear PET #1 plastic bottles and beverage containers.",
      "preparation": "Empty liquid, rinse thoroughly, squeeze to flatten, and replace cap before binning."
    },
    {
      "id": "recy-2",
      "itemName": "Glass Jars & Beverage Bottles",
      "category": "Recycle",
      "binType": "Recycle",
      "binColor": "#164b2a",
      "description": "Clear, green, and brown food jars and drink bottles.",
      "preparation": "Rinse clean of food residue. Metal caps can be recycled separately."
    },
    {
      "id": "recy-3",
      "itemName": "Banana Peels & Vegetable Scraps",
      "category": "Compost",
      "binType": "Compost",
      "binColor": "#92400e",
      "description": "Raw or cooked fruit, vegetable peels, coffee grounds, and tea bags.",
      "preparation": "Add directly to green organic compost bin. Keep free of plastic stickers."
    },
    {
      "id": "recy-4",
      "itemName": "Household AA/AAA Batteries",
      "category": "Hazardous",
      "binType": "Hazardous",
      "binColor": "#991b1b",
      "description": "Alkaline, lithium, and rechargeable household batteries.",
      "preparation": "Tape battery terminals with electrical tape. Drop off at e-waste recycling depots."
    },
    {
      "id": "recy-5",
      "itemName": "Cardboard Boxes & Paperboard",
      "category": "Recycle",
      "binType": "Recycle",
      "binColor": "#164b2a",
      "description": "Clean shipping boxes, cereal boxes, and paper packaging.",
      "preparation": "Flatten all boxes completely. Remove plastic tape and bubble wrap."
    },
    {
      "id": "recy-6",
      "itemName": "Aluminum Beverage Cans",
      "category": "Recycle",
      "binType": "Recycle",
      "binColor": "#164b2a",
      "description": "Clean soda, juice, and canned food aluminum containers.",
      "preparation": "Rinse thoroughly to prevent attracting insects."
    }
  ],

  challenges: [
    {
      "id": "ch-1",
      "title": "7 Day Plastic-Free Challenge",
      "category": "Waste Reduction",
      "frequency": "Weekly",
      "points": 50,
      "description": "Avoid single-use plastic bags, straws, bottles, and food containers for seven consecutive days.",
      "actionSteps": [
        "Carry a reusable canvas tote bag for all shopping trips.",
        "Refill a stainless steel water bottle instead of buying bottled water.",
        "Refuse plastic cutlery and straws when ordering takeout food.",
        "Store leftovers in glass or reusable beeswax wraps."
      ]
    },
    {
      "id": "ch-2",
      "title": "Unplug Phantom Power Energy Drainers",
      "category": "Energy Saving",
      "frequency": "Daily",
      "points": 20,
      "description": "Turn off power strips and unplug chargers and appliances when not actively in use.",
      "actionSteps": [
        "Unplug phone & laptop chargers when battery reaches 100%.",
        "Switch off power strips connected to TV, gaming consoles, and desktop speakers overnight.",
        "Turn off lights whenever leaving a room."
      ]
    },
    {
      "id": "ch-3",
      "title": "5-Minute Shower Conservation Challenge",
      "category": "Water Saving",
      "frequency": "Daily",
      "points": 25,
      "description": "Cap daily shower time to 5 minutes to conserve up to 1,000 gallons of fresh water per month.",
      "actionSteps": [
        "Set a 5-minute timer on your phone before stepping into the shower.",
        "Turn off the shower head while lathering soap or shampooing.",
        "Install a low-flow aerator shower head."
      ]
    },
    {
      "id": "ch-4",
      "title": "Zero Food Waste Week",
      "category": "Sustainable Living",
      "frequency": "Weekly",
      "points": 40,
      "description": "Plan meals in advance, compost food scraps, and consume all purchased groceries without disposal.",
      "actionSteps": [
        "Create a strict meal plan and grocery list before shopping.",
        "Store vegetables in proper airtight containers to extend freshness.",
        "Compost all raw fruit and vegetable peels."
      ]
    }
  ],

  gallery: [
    {
      "id": "gal-1",
      "title": "Home Energy Saving Guide",
      "category": "Videos",
      "type": "video",
      "mediaUrl": "images/mt76z3ej-4u4fl1h.png",
      "description": "Educational video tutorial demonstrating simple ways to eliminate phantom power draw in your living space."
    },
    {
      "id": "gal-2",
      "title": "Ocean Plastic Reduction",
      "category": "Images",
      "type": "image",
      "mediaUrl": "images/mt76yzhf-jhxnmzv.png",
      "description": "High resolution community documentary imagery showcasing beach cleanup activities."
    },
    {
      "id": "gal-3",
      "title": "Composting Scraps Tutorial",
      "category": "Videos",
      "type": "video",
      "mediaUrl": "images/mt76z3ej-kc68csy.png",
      "description": "Step-by-step video guide on balancing nitrogen and carbon in urban balcony compost bins."
    },
    {
      "id": "gal-4",
      "title": "Recycling Sorting Index",
      "category": "Posters",
      "type": "image",
      "mediaUrl": "images/mt76yzhf-lg017uk.png",
      "description": "Printable infographic poster summarizing local municipal waste sorting guidelines."
    },
    {
      "id": "gal-5",
      "title": "Zero-Waste Kitchen Secrets",
      "category": "Videos",
      "type": "video",
      "mediaUrl": "images/mt76z3ej-pf16n5k.png",
      "description": "Video walkthrough showing how to store fresh produce without plastic wraps or bags."
    },
    {
      "id": "gal-6",
      "title": "Sustainable Living Poster",
      "category": "Posters",
      "type": "image",
      "mediaUrl": "images/mt76yzhf-sdxuhga.png",
      "description": "Community action poster highlighting 10 daily sustainable habits for urban households."
    }
  ],

  async loadAllData() {
    try {
      const [tipsRes, prodRes, recyRes, chalRes, galRes] = await Promise.all([
        fetch('data/tips.json').then(r => r.json()),
        fetch('data/products.json').then(r => r.json()),
        fetch('data/recycling.json').then(r => r.json()),
        fetch('data/challenges.json').then(r => r.json()),
        fetch('data/gallery.json').then(r => r.json())
      ]);

      if (tipsRes && tipsRes.length) this.tips = tipsRes;
      if (prodRes && prodRes.length) this.products = prodRes;
      if (recyRes && recyRes.length) this.recycling = recyRes;
      if (chalRes && chalRes.length) this.challenges = chalRes;
      if (galRes && galRes.length) this.gallery = galRes;
      return true;
    } catch (err) {
      console.log("Using instant local fallback dataset (file:// mode active)");
      return true;
    }
  },

  getTipById(id) { return this.tips.find(t => t.id === id); },
  getProductById(id) { return this.products.find(p => p.id === id); },
  getChallengeById(id) { return this.challenges.find(c => c.id === id); }
};
