const PREDICTIONS_URL =
  "https://predictionsapi.onrender.com/predictions/random";

export async function getRandomPrediction() {
  try {
    const response = await fetch(PREDICTIONS_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Failed to fetch prediction:", error);
    throw error;
  }
}

export default getRandomPrediction;
