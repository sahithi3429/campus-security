export async function POST(request: Request) {
  try {
    const { alertId, channels, recipients, message } = await request.json()

    // Simulate sending notifications through different channels
    const notifications = []

    for (const channel of channels) {
      for (const recipient of recipients) {
        const notification = {
          id: `NOTIF_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          alertId,
          channel, // 'email', 'sms', 'push', 'dashboard'
          recipient,
          message,
          status: "sent",
          sentAt: new Date().toISOString(),
        }

        // Simulate different delivery times and success rates
        if (Math.random() > 0.95) {
          notification.status = "failed"
          notification.error = "Delivery failed"
        } else {
          notification.deliveredAt = new Date(Date.now() + Math.random() * 5000).toISOString()
        }

        notifications.push(notification)
      }
    }

    // Log notification attempts (in a real app, this would be stored in database)
    console.log(`[NOTIFICATION SYSTEM] Sent ${notifications.length} notifications for alert ${alertId}`)

    return Response.json({
      notifications,
      success: true,
      sent: notifications.filter((n) => n.status === "sent").length,
      failed: notifications.filter((n) => n.status === "failed").length,
    })
  } catch (error) {
    console.error("Notification Error:", error)
    return Response.json({ error: "Failed to send notifications" }, { status: 500 })
  }
}

export async function GET() {
  try {
    // Return notification history/status
    const mockNotifications = [
      {
        id: "NOTIF_001",
        alertId: "ALT_001",
        channel: "dashboard",
        recipient: "SEC_001",
        message: "Suspicious Activity Alert",
        status: "delivered",
        sentAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 9 * 60 * 1000).toISOString(),
      },
      {
        id: "NOTIF_002",
        alertId: "ALT_002",
        channel: "sms",
        recipient: "SEC_001",
        message: "CRITICAL: Fire Alert - Library Storage",
        status: "delivered",
        sentAt: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        deliveredAt: new Date(Date.now() - 29 * 60 * 1000).toISOString(),
      },
    ]

    return Response.json({
      notifications: mockNotifications,
      total: mockNotifications.length,
    })
  } catch (error) {
    console.error("Get Notifications Error:", error)
    return Response.json({ error: "Failed to fetch notifications" }, { status: 500 })
  }
}
