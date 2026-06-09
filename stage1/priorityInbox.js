const axios = require("axios");

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJpc2hpdGEuMjNiMDEyMTI0MUBhYmVzLmFjLmluIiwiZXhwIjoxNzgwOTg2NzAyLCJpYXQiOjE3ODA5ODU4MDIsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJmN2ZhZWEzNS1kMzMzLTRkYjYtYTBkNS02OWFhZjM0YTA3NzgiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJpc2hpdGEgc2luZ2giLCJzdWIiOiIyYjMyMGVmNS1jMTJkLTRhNWEtODliNy0zMzE2NmM4ODc4NzUifSwiZW1haWwiOiJpc2hpdGEuMjNiMDEyMTI0MUBhYmVzLmFjLmluIiwibmFtZSI6ImlzaGl0YSBzaW5naCIsInJvbGxObyI6IjIzMDAzMjAxMjAxMTciLCJhY2Nlc3NDb2RlIjoiY1h1cWh0IiwiY2xpZW50SUQiOiIyYjMyMGVmNS1jMTJkLTRhNWEtODliNy0zMzE2NmM4ODc4NzUiLCJjbGllbnRTZWNyZXQiOiJYa3lFeURzamthTm11RWd6In0.BkjmUrlCEg5c2r8Km5l3oRsVOUsqQxEflGEqsVPASdI";

async function getTopNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`
        }
      }
    );

    const notifications = response.data.notifications;

    const weights = {
      Placement: 3,
      Result: 2,
      Event: 1
    };

    // Sort by priority first, then by latest timestamp
    notifications.sort((a, b) => {
      if (weights[b.Type] !== weights[a.Type]) {
        return weights[b.Type] - weights[a.Type];
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    const top10 = notifications.slice(0, 10);

    console.table(
      top10.map(notification => ({
        Type: notification.Type,
        Message: notification.Message,
        Timestamp: notification.Timestamp
      }))
    );

  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}

getTopNotifications();