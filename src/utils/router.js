export function getCurrentPath() {
  return window.location.hash.replace("#", "") || "/";
}

export function navigateTo(path) {
  window.location.hash = path;
}
