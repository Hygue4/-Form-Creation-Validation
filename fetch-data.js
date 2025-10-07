// Step 1: Initialize the Async Function
async function fetchUserData() {
  // Step 2: Define the API URL
  const apiUrl = 'https://jsonplaceholder.typicode.com/users';

  // Step 3: Select the Data Container Element
  const dataContainer = document.getElementById('api-data');

  // Step 4: Fetch Data Using try-catch
  try {
    // Fetch data from API
    const response = await fetch(apiUrl);

    // Check if response is OK
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    // Convert response to JSON
    const users = await response.json();

    // Step 5: Clear the Loading Message
    dataContainer.innerHTML = '';

    // Step 6: Create and Append User List
    const userList = document.createElement('ul');
    userList.className = 'user-list';

    // Loop through each user and create list items
    users.forEach((user) => {
      const listItem = document.createElement('li');
      listItem.className = 'user-item';

      const userName = document.createElement('div');
      userName.className = 'user-name';
      userName.textContent = user.name;

      listItem.appendChild(userName);
      userList.appendChild(listItem);
    });

    // Append the user list to the container
    dataContainer.appendChild(userList);
  } catch (error) {
    // Step 7: Error Handling
    dataContainer.innerHTML = '';

    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = 'Failed to load user data.';

    dataContainer.appendChild(errorMessage);
    console.error('Error fetching user data:', error);
  }
}

// Step 8: Invoke fetchUserData on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function () {
  // Fetch data when page loads
  fetchUserData();

  // Add refresh button functionality
  document.getElementById('refresh-btn').addEventListener('click', function () {
    // Show loading message again
    const dataContainer = document.getElementById('api-data');
    dataContainer.innerHTML = '<div class="loading">Loading user data...</div>';

    // Fetch data again
    fetchUserData();
  });
});
