// dashboard.js
function goToStore(store) {
    window.location.href = `store.html?store=${encodeURIComponent(store)}`;
}