import Stats from '../models/Stats.js';

// Get a stat by key (e.g., 'happyBrides')
export const getStat = async (req, res) => {
  try {
    const { key } = req.params;
    let stat = await Stats.findOne({ key });
    if (!stat) {
      // Create default if missing
      stat = new Stats({ key, value: 0 });
      await stat.save();
    }
    res.json({ key: stat.key, value: stat.value });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Increment a stat (e.g., when a bride places an order)
export const incrementStat = async (req, res) => {
  try {
    const { key } = req.params;
    const stat = await Stats.findOneAndUpdate(
      { key },
      { $inc: { value: 1 } },
      { new: true, upsert: true }
    );
    res.json({ key: stat.key, value: stat.value });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};