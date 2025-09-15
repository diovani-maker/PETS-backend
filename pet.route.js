const express = require('express');
const router = express.Router();
const { getPets, getPet, createPet, updatePet, deletePet } = require('../controllers/pet.controller.js');

router.get('/', getPets);
router.get('/:id', getPet);
router.post('/', createPet);
router.put('/:id', updatePet);
router.delete('/:id', deletePet);

module.exports = router;
