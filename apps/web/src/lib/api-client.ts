import axios from "axios";
import { io } from "socket.io-client";

// API base URL from environment or default
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

// Axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Socket.IO client
export const socket = io(API_URL, {
  autoConnect: false,
  reconnection: true,
});

// Initialize socket connection
export const initSocket = () => {
  if (!socket.connected) {
    socket.connect();
  }
  return socket;
};
