from flask import Flask, request, jsonify, render_template
import google.generativeai as genai

app = Flask(__name__, static_folder="static", template_folder="templates")

# Configure Gemini API
genai.configure(api_key="YOUR_REAL_KEY")
model = genai.GenerativeModel("gemini-1.5-flash")  # Ensure correct model name

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    try:
        user_message = request.json.get("message", "")
        if not user_message:
            return jsonify({"bot_response": "Please enter a message."}), 400

        response = model.generate_content(user_message)
        bot_response = response.text if response else "Sorry, I didn't understand that."

        return jsonify({"bot_response": bot_response})

    except Exception as e:
        print("Chatbot Error:", str(e))  # Print error in terminal
        return jsonify({"bot_response": "Error: Chatbot is unavailable."}), 500

if __name__ == "__main__":
    app.run(debug=True)
