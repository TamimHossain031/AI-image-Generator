document.addEventListener("DOMContentLoaded", function () {
  const promptInput = document.querySelector(".prompt-input");
  const promptDisplay = document.querySelector(".prompt-display");
  const generateBtn = document.querySelector(".generate-btn");
  const imagePlaceholders = document.querySelectorAll(".image-placeholder");

  // Update prompt display when input changes
  promptInput.addEventListener("input", function () {
    promptDisplay.textContent =
      this.value || "Enter a prompt to generate images";
  });

  // Generate button click handler
  generateBtn.addEventListener("click", function () {
    const prompt = promptInput.value.trim();

    if (!prompt) {
      alert("Please enter a prompt");
      return;
    }

    // Simulate loading
    generateBtn.disabled = true;
    generateBtn.textContent = "Generating...";

    imagePlaceholders.forEach((placeholder) => {
      placeholder.innerHTML =
        '<div style="text-align:center;"><div class="loader"></div><p>Generating image...</p></div>';
    });

    // In a real app, you would call an AI image generation API here
    // For this demo, we'll simulate a delay and show placeholders
    setTimeout(() => {
      generateBtn.disabled = false;
      generateBtn.textContent = "Generate";

      // Display simulated images (in a real app, these would be from an API)
      imagePlaceholders.forEach((placeholder) => {
        placeholder.innerHTML = `
                            <img src="https://via.placeholder.com/400/cccccc/969696?text=${encodeURIComponent(
                              prompt
                            )}" 
                                 alt="Generated image" 
                                 style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
                        `;
      });
    }, 2000);
  });
});
