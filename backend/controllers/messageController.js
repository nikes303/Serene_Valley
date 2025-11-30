import Message from "../models/Message.js";
import Notification from "../models/Notification.js";
import asyncHandler from "express-async-handler";
// @desc    Create a new message from contact form
// @route   POST /api/messages
// @access  Public
export const createMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;
  const newMessage = await Message.create({
    name,
    email,
    message,
    // If user is logged in, attach their ID
    user: req.user ? req.user._id : null,
  });

  // Notify admin
  await Notification.create({
    message: `New contact message from ${name}.`,
    type: "info",
  });

  res.status(201).json(newMessage);
});

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private (Admin)
export const getAllMessages = asyncHandler(async (req, res) => {
  const messages = await Message.find({}).sort({ createdAt: -1 });
  res.json(messages);
});

// @desc    Reply to a message
// @route   PUT /api/messages/:id/reply
// @access  Private (Admin)
export const replyToMessage = asyncHandler(async (req, res) => {
  const { reply } = req.body;
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({ error: "Message not found" });
  }

  message.reply = reply;
  const updatedMessage = await message.save();

  // If the message was sent by a registered user, notify them
  if (message.user) {
    await Notification.create({
      user: message.user,
      message: `An admin has replied to your query: "${reply}"`,
      type: "info",
    });
  }
  // Optionally, you could add logic here to email the reply to message.email

  res.json(updatedMessage);
});

// @desc    Delete a message
// @route   DELETE /api/messages/:id
// @access  Private (Admin)
export const deleteMessage = asyncHandler(async (req, res) => {
  const message = await Message.findById(req.params.id);

  if (!message) {
    return res.status(404).json({ message: "Message not found" });
  }

  await message.deleteOne();
  res.status(204).send(); // No content
});
