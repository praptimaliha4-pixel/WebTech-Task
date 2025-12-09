function analyzeText() {
    let text = document.getElementById("textInput").value.trim();
    if (text === "") {
        document.getElementById("result").innerHTML = "<p>Please enter some text.</p>";
        return;
    }

    let charCount = text.length;
    let words = text.split(" ").filter(w => w !== "");
    let wordCount = words.length;
    let reversed = text.split("").reverse().join("");

    document.getElementById("result").innerHTML = `
        <p><strong>Total Characters:</strong> ${charCount}</p>
        <p><strong>Total Words:</strong> ${wordCount}</p>
        <p><strong>Reversed Text:</strong> ${reversed}</p>
    `;
}
