import json
from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

with open("dictionary.json", "r", encoding="utf-8") as f:
    raw_dictionary = json.load(f)

dictionary = {en.lower(): fi for en, fi in raw_dictionary.items()}


def translate(word: str):
    return dictionary.get(word.lower())


@app.route("/translate/<string:word>")
def translate_word(word: str):
    finnish_word = translate(word)
    if finnish_word is None:
        return jsonify({"error": "Word not found"}), 404
    return jsonify({
        "English": word.lower(),
        "Finnish": finnish_word,
    })


@app.route("/words")
def words():
    return jsonify(list(dictionary.keys()))

@app.route("/add?en<string: en_word>&<string: fi_word>")
def add_words(en_word: str, fi_word: str, filename='dictionary.json'):
    """
    args = request.args
    word_on_english = args.get("word_on_english", type=str)
    word_on_finnish = args.get("word_on_finnish", type=str)
    """
    with open(filename, "r", encoding="utf-8") as file:
        file_data = json.load(file)
        if en_word in file_data or fi_word in file_data:
            return jsonify({"error": "Word could not be added"})
        else:
            file_data.append({str(str.capitalize(en_word)): str(fi_word)})
            json.dump(file_data, file, indent=4)
            return jsonify({"Word": "Succesfully added"})

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3000, debug=True)