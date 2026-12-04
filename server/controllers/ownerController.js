import User from "../models/User.js";
import imagekit from "../configs/imageKit.js";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
import fs from "fs";
import { toFile } from "@imagekit/nodejs";

export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id } = req.user;
        await User.findByIdAndUpdate(_id, { role: "owner" })
        res.json({ success: true, message: "Now you can list cars" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })

    }
}

// API to List Car

export const addCar = async (req, res) => {
    try {
        const { _id } = req.user;
        let car = JSON.parse(req.body.carData);
        const imageFile = req.file;

        if (!imageFile) {
            return res.json({ success: false, message: "Please upload an image" })
        }

        // Upload Image to ImageKit  
        const file = await toFile(imageFile.buffer, imageFile.originalname);
        const response = await imagekit.files.upload({
            file,
            fileName: imageFile.originalname,
            folder: '/cars'
        })

        // optimization through imagekit URL transformation 
        var optimizedImageURL = imagekit.url({
            path: response.filePath,
            transformation: [
                { width: '1280' }, // width resizing
                { quality: '80' }, // compression
                { format: 'webp' } // convert to modern format
            ]
        });

        const image = optimizedImageURL;
        await Car.create({ ...car, owner: _id, image })

        res.json({ success: true, message: "Car Added" })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }

}

// API to List Owner Cars
export const getOwnerCars = async (req, res) => {
    try {
        const { _id } = req.user;
        const cars = await Car.find({ owner: _id })
        res.json({ success: true, cars })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// API to Toggle Car Availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body
        const car = await Car.findById(carId)

        // Checking is car belongs to the user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        car.isAvailable = !car.isAvailable;
        await car.save()

        res.json({ success: true, message: "Availability Toggled" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// API to delete a car
export const deleteCar = async (req, res) => {
    try {
        const { _id } = req.user;
        const { carId } = req.body
        const car = await Car.findById(carId)

        // Checking is car belongs to the user
        if (car.owner.toString() !== _id.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        car.owner = null;
        car.isAvailable = false;

        await car.save()

        res.json({ success: true, message: "Car Removed" })
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// API to get Dashboard Data
export const getDashboardData = async (req, res) => {
    try {
        const { _id, role } = req.user;

        if (role !== 'owner') {
            return res.json({ success: false, message: "Unauthorized" })
        }

        const cars = await Car.find({ owner: _id })
        const bookings = await Booking.find({ owner: _id }).populate('car').sort({ createdAt: -1 });

        const pendingBookings = await Booking.find({ owner: _id, status: "pending" })
        const completedBookings = await Booking.find({ owner: _id, status: "confirmed" })

        // Calculated monthlyRevenue from bookings where status is confirmed
        const monthlyRevenue = bookings.slice().filter(booking => booking.status === 'confirmed').reduce((acc, booking) => acc + booking.price, 0)

        const dashboardData = {
            totalCars: cars.length,
            totalBookings: bookings.length,
            pendingBookings: pendingBookings.length,
            completedBookings: completedBookings.length,
            recentBookings: bookings.slice(0, 3),
            monthlyRevenue
        }

        res.json({ success: true, dashboardData });


    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }
}

// API to update user image

export const updateUserImage = async (req, res) => {
    try {
        const { _id } = req.user;

        const imageFile = req.file;

        if (!imageFile) {
            return res.json({ success: false, message: "Please select an image to upload" })
        }

        // Upload Image to ImageKit  
        const file = await toFile(imageFile.buffer, imageFile.originalname);
        const response = await imagekit.files.upload({
            file,
            fileName: imageFile.originalname,
            folder: '/users'
        })

        // optimization through imagekit URL transformation 
        var optimizedImageURL = imagekit.url({
            path: response.filePath,
            transformation: [
                { width: '400' }, // width resizing
                { quality: 'auto' }, // compression
                { format: 'webp' } // convert to modern format
            ]
        });

        const image = optimizedImageURL;
        await User.findByIdAndUpdate(_id, { image })
        res.json({ success: true, message: "Image Updated" })

    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message })
    }

}

// API to update owner/admin profile name
export const updateOwnerName = async (req, res) => {
    try {
        const { _id, role } = req.user;
        if (!req.user || (role !== "owner" && role !== "admin")) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const { name } = req.body;
        if (!name || !name.trim()) {
            return res.json({ success: false, message: "Admin name cannot be empty" });
        }

        const cleanName = name.trim();
        if (cleanName.length < 2 || cleanName.length > 60) {
            return res.json({ success: false, message: "Name must be between 2 and 60 characters" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            _id,
            { name: cleanName },
            { returnDocument: "after" }
        ).select("-password");

        if (!updatedUser) {
            return res.json({ success: false, message: "Admin account not found" });
        }

        res.json({
            success: true,
            message: "Admin name updated successfully",
            user: updatedUser,
        });
    } catch (error) {
        console.log(error.message);
        res.json({ success: false, message: error.message });
    }
}
