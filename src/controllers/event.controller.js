import Event from '../models/Event.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const createEvent = asyncHandler(async (req, res) => {
  const { title, description, date, time, location, organizerName, eventBanner } = req.body;
  if (!title || !date || !time || !location || !organizerName) {
    return res.status(400).json({ message: 'title, date, time, location, organizerName are required' });
  }

  const event = await Event.create({
    title,
    description,
    date,
    time,
    location,
    organizerName,
    eventBanner,
    createdBy: req.user._id,
  });

  res.status(201).json({ event });
});

export const getEvents = asyncHandler(async (req, res) => {
  const events = await Event.find().sort({ createdAt: -1 }).populate('createdBy', 'name email');
  res.json({ events });
});

export const getEventById = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id).populate('createdBy', 'name email');
  if (!event) return res.status(404).json({ message: 'Event not found' });
  res.json({ event });
});

export const updateEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.createdBy.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden: not the creator' });
  }

  const allowed = ['title', 'description', 'date', 'time', 'location', 'organizerName', 'eventBanner'];
  for (const key of allowed) if (req.body[key] !== undefined) event[key] = req.body[key];
  await event.save();

  const updated = await Event.findById(event._id).populate('createdBy', 'name email');
  res.json({ event: updated, message: 'Event updated' });
});

export const deleteEvent = asyncHandler(async (req, res) => {
  const event = await Event.findById(req.params.id);
  if (!event) return res.status(404).json({ message: 'Event not found' });
  if (event.createdBy.toString() != req.user._id.toString()) {
    return res.status(403).json({ message: 'Forbidden: not the creator' });
  }

  await event.deleteOne();
  res.json({ message: 'Event deleted' });
});
