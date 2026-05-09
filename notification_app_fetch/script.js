async function loadNotifications() {
  try {
    const response = await fetch("http://localhost:5000/api/notifications")

    const data = await response.json()

    const container = document.getElementById("notifications")

    container.innerHTML = ""

    data.notifications.forEach(notification => {
      const div = document.createElement("div")

      div.className = "card"

      div.innerHTML = `
        <h3>${notification.Type}</h3>
        <p>${notification.Message}</p>
        <small>${notification.Timestamp}</small>
      `

      container.appendChild(div)
    })
  } catch (error) {
     console.log(error)
  }
}