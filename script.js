// PERSONALISE YOUR PORTFOLIO HERE.
// Replace the example details below with your own information.

const yourEmail = "your.email@example.com";
const yourGithub = "https://github.com/your-username";
const swasthyaVoiceUrl = ""; // Paste your live project URL between the quotes.

document.getElementById("emailLink").href = `mailto:${yourEmail}`;
document.getElementById("githubLink").href = yourGithub;

const projectLink = document.getElementById("projectLink");
if (swasthyaVoiceUrl.trim() !== "") {
  projectLink.href = swasthyaVoiceUrl;
  projectLink.target = "_blank";
  projectLink.rel = "noopener";
  projectLink.textContent = "View SwasthyaVoice ↗";
} else {
  projectLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Add your live SwasthyaVoice website URL in script.js first.");
  });
}

document.getElementById("year").textContent = new Date().getFullYear();
