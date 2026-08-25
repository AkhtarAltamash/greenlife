// Rule-based client-side AI Eco Assistant for GreenLife
const AIAssistant = {
  knowledgeBase: [
    {
      keywords: ["water", "shower", "faucet", "leak", "tap", "drink"],
      response: "Water conservation tip: Installing aerators on your faucets can reduce water flow by 30-50% while maintaining spray pressure! Also try limiting showers to 5 minutes."
    },
    {
      keywords: ["plastic", "bottle", "recycle", "bag", "zero waste", "garbage", "trash"],
      response: "Recycling advice: Clear PET plastic bottles can be 100% recycled! Be sure to rinse them thoroughly, squeeze out excess air, and place them in your local plastic recycling bin."
    },
    {
      keywords: ["energy", "electric", "power", "light", "bulb", "unplug", "watt"],
      response: "Energy saving tip: Replacing traditional incandescent bulbs with high-efficiency LED lights consumes up to 85% less energy and eliminates phantom power drain when using smart power strips!"
    },
    {
      keywords: ["compost", "food", "scraps", "organic", "garden", "peel"],
      response: "Composting guidance: Layer kitchen food scraps (greens) with dry leaves or cardboard (browns) in a compost bin to turn food waste into nutrient-dense natural fertilizer."
    }
  ],

  generateResponse(query, userFocus = "Recycling") {
    const lower = query.toLowerCase();
    for (const item of this.knowledgeBase) {
      if (item.keywords.some(k => lower.includes(k))) {
        return item.response;
      }
    }
    return `Great question regarding sustainability! Based on your lifestyle focus (${userFocus}), we recommend starting with small daily changes like reducing single-use packaging and switching to energy-efficient appliances. Explore our Tips and Recycling sections for detailed step-by-step guides!`;
  }
};
