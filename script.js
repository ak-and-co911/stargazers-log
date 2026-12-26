const repositoryList = document.querySelector("#repositories");
const statusMessage = document.querySelector("#status");

async function renderRepositories() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) {
      throw new Error(`Could not load repositories (${response.status}).`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list.");
    }

    for (const repository of repositories) {
      const item = document.createElement("li");
      item.className = "repository";

      const link = document.createElement("a");
      link.href = repository.url;
      link.textContent = repository.name;
      link.target = "_blank";
      link.rel = "noopener noreferrer";

      const description = document.createElement("p");
      description.textContent = repository.description;

      const meta = document.createElement("p");
      meta.className = "repository-meta";
      meta.textContent = `${repository.language} · ${repository.stars.toLocaleString()} stars`;

      item.append(link, description, meta);
      repositoryList.append(item);
    }

    statusMessage.hidden = true;
  } catch (error) {
    statusMessage.textContent = `Unable to load starred repositories: ${error.message}`;
  }
}

renderRepositories();
