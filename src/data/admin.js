export const adminCollections = {
  orders: { label: "Orders", states: ["new", "preparing", "completed", "cancelled"], initial: "new" },
  reservations: { label: "Reservations", states: ["pending", "reviewed", "closed", "cancelled"], initial: "pending" },
  messages: { label: "Contact messages", states: ["unread", "read", "archived"], initial: "unread" },
};

export const stateLabel = state => state.charAt(0).toUpperCase() + state.slice(1);
