const express = require('express');
const { MerkleTree } = require('merkletreejs');
const router = express.Router();

// Generate Merkle tree for prize distribution
router.post('/generate', async (req, res) => {
  try {
    const { winners, amounts } = req.body;
    
    // Create leaves for Merkle tree
    const leaves = winners.map((winner, index) => {
      const data = `${winner}:${amounts[index]}`;
      return Buffer.from(data, 'utf8');
    });
    
    // Generate Merkle tree
    const tree = new MerkleTree(leaves, require('crypto').createHash('sha256'));
    const root = tree.getHexRoot();
    
    // Generate proofs for each winner
    const proofs = leaves.map((leaf, index) => ({
      winner: winners[index],
      amount: amounts[index],
      proof: tree.getHexProof(leaf),
      leaf: leaf.toString('hex')
    }));
    
    res.json({
      merkleRoot: root,
      proofs,
      tree: tree.toString()
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verify Merkle proof
router.post('/verify', async (req, res) => {
  try {
    const { merkleRoot, proof, leaf } = req.body;
    
    const tree = new MerkleTree([], require('crypto').createHash('sha256'));
    const isValid = tree.verify(proof, leaf, merkleRoot);
    
    res.json({ valid: isValid });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
