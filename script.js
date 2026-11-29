const updateElement = document.getElementById("last-updated");
const API = "https://api.github.com/repos/chanyongkeong8180/ykportfolio";

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-SG", {
    timeZone: "Asia/Singapore",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
};

async function fetchDate () {
  try {
    const response = await fetch(API);

    if (!response.ok) {
      throw new Error("API Error:", response.status);
    }

    const repo = await response.json();

    if (updateElement && repo.pushed_at) {
      updateElement.textContent = formatDate(repo.pushed_at);
      updateElement.dateTime = repo.pushed_at;
    }
  }

  catch (error) {
    console.log("Failed to fetch Github dates:", error);

    if (updateElement) {
      updateElement.textContent = "Unavailable";
    }
  }
}

fetchDate();