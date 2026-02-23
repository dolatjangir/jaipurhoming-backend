import prisma from "../utils/prisma.js";

/* ADD PROPERTY */
export const addProperty = async (req, res) => {
  try {
    const { title, description, price, location , type } = req.body;

    const property = await prisma.property.create({
      data: {
        title,
        description,
        type,
        price: Number(price),
        location,
        image: req.file.filename,
      },
    });

    res.status(201).json(property);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* GET ALL PROPERTIES */
export const getProperties = async (req, res) => {
  const properties = await prisma.property.findMany();
  res.json(properties);
};

/* DELETE PROPERTY */
export const deleteProperty = async (req, res) => {
  const { id } = req.params;

  await prisma.property.delete({
    where: { id: Number(id) },
  });

  res.json({ message: "Property deleted" });
};

// update property
export const updateProperty = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, price, location , type } = req.body;

    const existingProperty = await prisma.property.findUnique({
      where: { id: Number(id) },
    });

    if (!existingProperty) {
      return res.status(404).json({ message: "Property not found" });
    }

    const updatedProperty = await prisma.property.update({
      where: { id: Number(id) },
      data: {
        title: title ?? existingProperty.title,
        type : type ?? existingProperty.title,
        description: description ?? existingProperty.description,
        price: price ? Number(price) : existingProperty.price,
        location: location ?? existingProperty.location,
        image: req.file ? req.file.filename : existingProperty.image,
      },
    });

    res.json(updatedProperty);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
