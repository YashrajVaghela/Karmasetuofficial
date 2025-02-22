const { validationResult } = require("express-validator");
const createServiceProvider = require("../Services/ServiceProvider.Service");
const ServiceProviderModel = require("../models/ServiceProvider");
const BlackListToken = require("../models/BlackListToken");

module.exports.register = async function(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { firstName, lastName, email, phone, password, profileImage, location, service } = req.body;
        const existingServiceProvider = await ServiceProviderModel.findOne({ email });
        if (existingServiceProvider) {
            return res.status(400).json({ error: "Email already registered!" });
        }

        const hashPassword = await ServiceProviderModel.hashPassword(password);
        const serviceProvider = await createServiceProvider({ firstName, lastName, email, phone, password: hashPassword, profileImage, location, service });

        const token = await serviceProvider.generateAuthToken();
        res.cookie('token', token);
        
        res.status(200).json({ token, serviceProvider });
    } catch (e) {
        console.log(e);
        
        res.status(500).json({ error: "Internal Server Error", e });
    }
};

module.exports.login = async function(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    try {
        const { email, password } = req.body;
        const serviceProvider = await ServiceProviderModel.findOne({ email }).select('+password');
        if (!serviceProvider) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        const isMatch = await serviceProvider.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({ error: "Invalid email or password" });
        }

        const token = await serviceProvider.generateAuthToken();
        res.cookie('token', token);
        res.status(200).json({ token, serviceProvider });
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: "Internal Server Error", e });
    }
};

module.exports.profile = async function(req, res, next) {
    try {
        const serviceProvider = req.serviceProvider;
        res.status(200).json({ serviceProvider });
    } catch (e) {
        console.log(e);
        res.status(500).json({ error: "Internal Server Error", e });
    }
};

module.exports.logout = async function(req, res, next) {
    try {
        const token = req.cookies.token || req.header("Authorization")?.replace("Bearer ", "");
        if (!token) {
            return res.status(401).json({ error: "Please login first" });
        }

        await BlackListToken.create({ token });
        res.clearCookie("token");

        res.status(200).json({ message: "Logged out successfully, token blacklisted" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Internal Server Error" });
    }
};

