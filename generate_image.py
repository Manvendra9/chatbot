import google.generativeai as genai

# 🔹 Configure Gemini API with your key
genai.configure(api_key="YOUR_REAL_KEY")

def generate_ai_image(prompt):
    """Generate AI-powered image using Gemini API."""
    model = genai.GenerativeModel("gemini-1.5-flash")  # Use Gemini's image model
    response = model.generate_content(prompt)
    return response.text.strip()  # Gemini currently returns text descriptions

prompt = input("Enter image description: ")
print(generate_ai_image(prompt))
