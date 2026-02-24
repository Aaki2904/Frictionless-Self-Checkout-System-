auth.onAuthStateChanged(user => {

    if (!user) {
        alert("User not logged in");
        return;
    }

    const billList = document.getElementById('billList');
    const monthFilter = document.getElementById('monthFilter');

    // Populate month options
    for (let i = 0; i < 12; i++) {
        const option = document.createElement('option');
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        option.value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        option.text = date.toLocaleString('default', { month: 'long', year: 'numeric' });
        monthFilter.appendChild(option);
    }

    monthFilter.addEventListener('change', loadBills);
    loadBills();

    function loadBills() {

        const selectedMonth = monthFilter.value;

        db.collection('users')
          .doc(user.uid)
          .collection('bills')
          .orderBy('date', 'desc')
          .get()
          .then(snapshot => {

              billList.innerHTML = '';

              snapshot.forEach(doc => {
                  const bill = doc.data();
                  const billDate = bill.date.toDate();

                  if (selectedMonth &&
                      !billDate.toISOString().startsWith(selectedMonth)) return;

                  const li = document.createElement('li');
                  li.innerHTML = `
                      <p>Date: ${billDate.toLocaleString()}</p>
                      <p>Store: ${bill.store}</p>
                      <p>Items: ${bill.items.map(item => item.name).join(', ')}</p>
                      <p>Total: ₹${bill.total}</p>
                      <p>Status: ${bill.status} ✅</p>
                  `;
                  billList.appendChild(li);
              });

          })
          .catch(error => {
              alert("Error loading bills: " + error.message);
          });
    }

});
