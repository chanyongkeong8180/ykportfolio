const createElement = document.getElementById("first-created");
const updateElement = document.getElementById("last-updated");

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-SG", {
    timeZone: "Asia/Singapore",
    day: "2-digit",
    month: "long",
    year: "numeric"
  });
};

async function fetchDate () {
  try {
    const response = await fetch("https://api.github.com/repos/chanyongkeong8180/ykportfolio");

    if (!response.ok) {
      throw new Error("API Error:", response.status);
    }

    const repo = await response.json();

    if(createElement && repo.created_at) {
      createElement.textContent = formatDate(repo.created_at);
      createElement.dateTime = repo.created_at;
    }

    if (updateElement && repo.pushed_at) {
      updateElement.textContent = formatDate(repo.pushed_at);
      updateElement.dateTime = repo.pushed_at;
    }
  }

  catch (error) {
    console.log("Failed to fetch Github dates:", error);

    if (createElement) {
      createElement.textContent = "Temporarily Unavailable";
    }

    if (updateElement) {
      updateElement.textContent = "Temporarily Unavailable";
    }
  }
}

fetchDate();