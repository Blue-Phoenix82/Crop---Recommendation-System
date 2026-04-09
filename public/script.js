async function getRecommendation() {
    const soil = document.getElementById("soil").value;
    const temp = document.getElementById("temp").value;
    const rainfall = document.getElementById("rainfall").value;

    const resultDiv = document.getElementById("result");

    // Loading state
    resultDiv.style.display = "block";
    resultDiv.innerText = "⏳ Calculating...";

    const response = await fetch("/recommend", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            soil,
            temp: parseFloat(temp),
            rainfall: parseFloat(rainfall)
        })
    });

    const data = await response.json();

    // Show result
    resultDiv.innerText = "🌾 Recommended Crop: " + data.crop;
}