import Dog from '../models/Dog.js';

export const createDog = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'name is required' });
    const dog = await Dog.create({ name, description, owner: req.user.id });
    res.status(201).json(dog);
  } catch (err) {
    next(err);
  }
};

export const adoptDog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { message } = req.body;
    const dog = await Dog.findById(id);
    if (!dog) return res.status(404).json({ message: 'Dog not found' });
    if (dog.status === 'adopted') return res.status(409).json({ message: 'Dog already adopted' });
    if (dog.owner.toString() === req.user.id) return res.status(403).json({ message: 'You cannot adopt your own dog' });
    dog.status = 'adopted';
    dog.adopter = req.user.id;
    dog.adoptionMessage = message || 'Thank you!';
    await dog.save();
    res.json(dog);
  } catch (err) {
    next(err);
  }
};

export const removeDog = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dog = await Dog.findById(id);
    if (!dog) return res.status(404).json({ message: 'Dog not found' });
    if (dog.owner.toString() !== req.user.id) return res.status(403).json({ message: 'You can only remove your own dogs' });
    if (dog.status === 'adopted') return res.status(409).json({ message: 'Adopted dogs cannot be removed' });
    await dog.deleteOne();
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

export const listMyRegisteredDogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const filter = { owner: req.user.id };
    if (status && ['available', 'adopted'].includes(status)) {
      filter.status = status;
    }
    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Dog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Dog.countDocuments(filter)
    ]);
    res.json({
      data: items,
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)) || 1
    });
  } catch (err) {
    next(err);
  }
};

export const listMyAdoptedDogs = async (req, res, next) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);
    const filter = { adopter: req.user.id, status: 'adopted' };
    const [items, total] = await Promise.all([
      Dog.find(filter).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Dog.countDocuments(filter)
    ]);
    res.json({
      data: items,
      page: Number(page),
      limit: Number(limit),
      total,
      totalPages: Math.ceil(total / Number(limit)) || 1
    });
  } catch (err) {
    next(err);
  }
};
