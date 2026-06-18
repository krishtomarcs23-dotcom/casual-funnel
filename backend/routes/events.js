const express = require('express');
const Event = require('../models/Event');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const event = await Event.create({
      session_id: req.body.session_id,
      event_type: req.body.event_type,
      page_url: req.body.page_url,
      timestamp: new Date(req.body.timestamp),
      x: req.body.x,
      y: req.body.y,
    });
    res.status(201).json({ ok: true, id: event._id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/sessions', async (req, res) => {
  try {
    const sessions = await Event.aggregate([
      { $group: { _id: '$session_id', total_events: { $sum: 1 } } },
      { $sort: { total_events: -1 } },
    ]);
    res.json(sessions.map(s => ({ session_id: s._id, total_events: s.total_events })));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/sessions/:session_id', async (req, res) => {
  try {
    const events = await Event.find({ session_id: req.params.session_id }).sort({ timestamp: 1 });
    res.json(events);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/clicks', async (req, res) => {
  try {
    const { page_url } = req.query;
    if (!page_url) return res.status(400).json({ error: 'page_url is required' });

    const clicks = await Event.find({ event_type: 'click', page_url }).select('x y timestamp');
    res.json(clicks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
