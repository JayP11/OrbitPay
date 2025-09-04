const express = require('express');
const router = express.Router();

// Get all prize pools
router.get('/', async (req, res) => {
  try {
    // TODO: Implement database query
    const prizes = [
      {
        id: 1,
        organizer: '0x456...',
        totalAmount: 15000,
        winnerCount: 25,
        status: 'active',
        createdAt: new Date().toISOString(),
        metadata: 'Web3 Hackathon 2024'
      }
    ];
    res.json(prizes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create new prize pool
router.post('/', async (req, res) => {
  try {
    const { winners, amounts, metadata, merkleRoot } = req.body;
    
    // TODO: Implement prize pool creation logic
    const prize = {
      id: Date.now(),
      winners,
      amounts,
      metadata,
      merkleRoot,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    
    res.status(201).json(prize);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get prize pool by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    // TODO: Implement database query
    res.json({ id, message: 'Prize pool details' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Claim prize
router.post('/:id/claim', async (req, res) => {
  try {
    const { id } = req.params;
    const { winner, winnerIndex, merkleProof } = req.body;
    
    // TODO: Implement prize claiming logic with Merkle proof verification
    res.json({ 
      id, 
      winner, 
      claimed: true, 
      timestamp: new Date().toISOString() 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
