async function fetchUserData() {
    const userGrid = document.getElementById('user-grid');
    if (!userGrid) return; // Stop if we're not on the right page
  
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users?_limit=6');
      const users = await response.json();
  
      // Clear the "Loading..." message
      userGrid.innerHTML = ''; 
  
      // Loop through each user and create a card for them
      users.forEach(user => {
        const card = document.createElement('div');
        card.className = 'bg-slate-100 p-4 rounded-lg shadow-md';
        card.innerHTML = `
          <h3 class="font-bold text-lg text-blue-700">${user.name}</h3>
          <p class="text-sm text-gray-600">${user.email}</p>
          <p class="text-sm text-gray-500">Works at: ${user.company.name}</p>
        `;
        userGrid.appendChild(card);
      });
  
    } catch (error) {
      userGrid.innerHTML = '<p class="text-red-500">Oops! Failed to load user data.</p>';
      console.error('API Error:', error);
    }
  }
  
  fetchUserData();