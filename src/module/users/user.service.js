import { UserModel } from "../../database/model/user.model.js";

export const createNewUser = async (req, res) => {
  let { name, email, password, role } = req.body;
  const emailExist = await UserModel.findOne({ where: { email } });
  if (emailExist) {
    return res.status(409).json({ message: "Email already exists." });
  }

  const newUser = UserModel.build({ name, email, password, role });
  await newUser.save();
  return res.status(201).json({ message: "User added successfully." });
};

export const createOrUpdateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email, password, role } = req.body;

  await UserModel.upsert(
    {
      id: parseInt(id),
      name,
      email,
      password,
      role,
    },
    { validate: false }
  );

  return res
    .status(200)
    .json({ message: "User created or updated successfully" });
};

export const getUserByEmail = async (req, res) => {
  const { email } = req.query;

  const user = await UserModel.findOne({ where: { email } });

  if (!user) {
    return res.status(404).json({ message: "no user found" });
  }

  return res.status(200).json({ user });
};

export const getUserById = async (req, res) => {
  const { id } = req.params;

  const user = await UserModel.findByPk(id, {
    attributes: { exclude: ["role"] },
  });

  if (!user) {
    return res.status(404).json({ message: "no user found" });
  }

  return res.status(200).json(user);
};
