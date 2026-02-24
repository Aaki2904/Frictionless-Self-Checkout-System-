// ai.js
const allProducts = Object.values(products).flatMap(Object.values);

function getRecommendations() {
    const query = document.getElementById('query').value.toLowerCase();
    let match = query.match(/under\s*₹?\s*(\d+)/);

    const budget = match ? parseInt(match[1]) : Infinity;
    const itemType = query.match(/a (\w+)/) ? query.match(/a (\w+)/)[1] : '';

    let recommendations = allProducts.filter(p => p.name.toLowerCase().includes(itemType) && p.price < budget);
    recommendations.sort((a, b) => a.price - b.price);

    const recDiv = document.getElementById('recommendations');
    recDiv.innerHTML = '';
    if (recommendations.length === 0) {
        recDiv.innerHTML = '<p>No items available under this budget.</p>';
    } else {
        recDiv.innerHTML = '<h2>Recommended:</h2>';
        recommendations.forEach(p => {
            const store = Object.keys(products).find(s => products[s][Object.keys(products[s]).find(code => products[s][code].name === p.name)]);
            recDiv.innerHTML += `<p>${store} ${p.name} – ₹${p.price}</p>`;
        });
    }
}