auth.onAuthStateChanged(user => {

    if (!user) {
        alert("User not logged in");
        return;
    }

    let budget = 5000; // default

    // Load saved budget
    db.collection('users').doc(user.uid).get().then(doc => {
        if (doc.exists && doc.data().budget) {
            budget = doc.data().budget;
            document.getElementById('monthlyBudget').value = budget;
        }
        loadAnalysis();
    });

    // Save budget
    window.setBudget = function () {
        budget = parseInt(document.getElementById('monthlyBudget').value) || 5000;

        db.collection('users')
          .doc(user.uid)
          .set({ budget: budget }, { merge: true })
          .then(() => {
              loadAnalysis();
          })
          .catch(error => {
              alert("Error saving budget: " + error.message);
          });
    };

    async function loadAnalysis() {

        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

        const bills = await db.collection('users')
            .doc(user.uid)
            .collection('bills')
            .where('date', '>=', monthStart)
            .get();

        let totalSpending = 0;

        bills.docs.forEach(doc => {
            const bill = doc.data();
            totalSpending += bill.total;
        });

        document.getElementById('totalSpending').innerText = totalSpending;

        const remaining = budget - totalSpending;
        const percentage = budget > 0 
    ? Math.min((totalSpending / budget) * 100, 100) 
    : 0;

const progressBar = document.getElementById("progressBar");
const percentageText = document.getElementById("percentageUsed");

progressBar.style.width = percentage + "%";
percentageText.innerText = `You have used ${percentage.toFixed(1)}% of your budget`;

if (percentage < 60) {
    progressBar.style.background = "linear-gradient(to right, #00C896, #6C63FF)";
} else if (percentage < 90) {
    progressBar.style.background = "linear-gradient(to right, #FFA500, #FF4C4C)";
} else {
    progressBar.style.background = "linear-gradient(to right, #FF0000, #8B0000)";
}

        document.getElementById('remaining').innerText = remaining;

        if (remaining < 0) {
            document.getElementById('warning').innerText =
                `Budget exceeded by ₹${-remaining}`;
        } else {
            document.getElementById('warning').innerText = "";
        }
    }

});
