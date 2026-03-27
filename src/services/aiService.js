export const analyzeImage = async (imageSrc) => {
  // Simulate API Delay
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mock Data - In a real app, you'd send imageSrc to Gemini
  const mockResults = [
    {
      disease: "Tomato Late Blight",
      confidence: 94,
      description: "A serious fungal disease caused by Phytophthora infestans.",
      remedies: "Remove infected leaves, improve air circulation.",
      treatment: "Copper-based fungicides or Mancozeb."
    },
    {
      disease: "Rice Blast",
      confidence: 88,
      description: "Caused by the fungus Magnaporthe oryzae, affecting leaves and stems.",
      remedies: "Avoid excessive nitrogen, use resistant varieties.",
      treatment: "Tricyclazole or Azoxystrobin applications."
    }
  ];

  return mockResults[Math.floor(Math.random() * mockResults.length)];
};