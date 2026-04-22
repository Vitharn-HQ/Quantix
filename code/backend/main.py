from fastapi import FastAPI
import random
import time

app = FastAPI(title="Quantix Trading Engine")

STOCKS = {
    "VTN": {"price": 150.0, "volatility": 0.02},
    "TECH": {"price": 2400.0, "volatility": 0.015},
    "GREEN": {"price": 85.0, "volatility": 0.03},
    "CRYP": {"price": 65000.0, "volatility": 0.05}
}

@app.get("/market-data")
async def get_market_data():
    # Update prices with random walk
    for symbol in STOCKS:
        change = STOCKS[symbol]["price"] * STOCKS[symbol]["volatility"] * random.uniform(-1, 1)
        STOCKS[symbol]["price"] = round(STOCKS[symbol]["price"] + change, 2)
    
    return {
        "timestamp": time.time(),
        "prices": STOCKS,
        "sentiment": random.choice(["Bullish", "Bearish", "Neutral"]),
        "ai_prediction": "VTN is showing strong resistance at 155.0."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8005)
