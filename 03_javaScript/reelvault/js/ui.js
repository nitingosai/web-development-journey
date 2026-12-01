import { addMovieBtn, renderMovies } from "./app.js";

const tabs = document.getElementsByClassName("menu-tab");

export function updateCollectionRadio(e) {
  const tabId = e.target.closest("a").id;
  const radioId = tabId.slice(0, -4);
  updateCurrentTab(tabId);
  document.getElementById(radioId).checked = true;
  renderMovies();
}

export function updateCurrentTab(currentTabId) {
  for (let tab of tabs) {
    tab.classList.remove("highlight-el");
    tab.removeAttribute("aria-current");
  }
  const activeTab = document.getElementById(currentTabId);
  activeTab.classList.add("highlight-el");
  activeTab.setAttribute("aria-current", "location");
}

export function controlModal(e) {
  if (e.target.id === addMovieBtn.id) {
    document.getElementById("add-movie-modal").classList.remove("hide-modal");
  } else {
    document.getElementById("add-movie-modal").classList.add("hide-modal");
  }
}
