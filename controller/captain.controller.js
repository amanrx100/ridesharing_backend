const captainService = require("../services/captain.service");
const captainModel = require("../models/captain.model");
const { validationResult } = require("express-validator");

//next → a function that, when called, passes control to the next middleware/route handler in the stack.
module.exports.registerCaptain = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const isCaptainAlreadyRegister = await captainModel.findOne({
    email: req.body.email,
  });

  if (isCaptainAlreadyRegister) {
    return res.status(400).json({ message: "Captain already registered" });
  }
  const { fullname, email, password, vehicle } = req.body;

  const hashedPassword = await captainModel.hashPassword(password);

  const captain = await captainService.createCaptain({
    firstname: fullname.firstname,
    lastname: fullname.lastname,
    email,
    password: hashedPassword,
    color: vehicle.color,
    plate: vehicle.plate,
    capacity: vehicle.capacity,
    vehicleType: vehicle.vehicleType,
  });
  const token = captain.generateAuthToken();

  res.status(201).json({ token, captain });
};
