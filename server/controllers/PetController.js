const Pet = require("../models/Pet");

module.exports = class PetController {
  static async create(req, res) {
    const { name, age, color, image, available } = req.body;

    const pet = new Pet({ name, age, color, image, available });

    try {
      const newPet = await pet.save();
      res.status(201).json({ message: "Pet cadastrado!", newPet });
    } catch (error) {
      res.status(500).json({ message: error });
    }
  }

  static async getAll(req, res) {
    try {
      const pets = await Pet.find().sort("-createdAt");
      res.status(200).json({ pets });
    } catch (error) {
      res.status(500).json({ message: error });
    }
  }
};
