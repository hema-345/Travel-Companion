export const onMessageReceive = (msg, currentUserId, selectedUser, setMessages, setSeenMessages) => {
  const isBetweenUsers =
    (msg.sender === currentUserId && msg.receiver === selectedUser?.id) ||
    (msg.receiver === currentUserId && msg.sender === selectedUser?.id);

  if (isBetweenUsers) {
    setMessages((prev) => [...prev, msg]);
    setSeenMessages((prev) => [...prev, msg.id]);
    console.log("✅ Message received & displayed:", msg);
  } else {
    console.log("ℹ️ Message received but not relevant to current chat");
  }
};
