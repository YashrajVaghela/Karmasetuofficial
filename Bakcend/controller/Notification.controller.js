const Notification  = require('../models/Notification');
const Booking = require('../models/BookingRequest');
const { Status } = require('whatsapp-web.js');

module.exports.NotificationServices = async (req, res) => {
  try {
    const id = req.params.id;
    if(id){
       const response= await Notification.find({ServiceProvider:id}).populate('User','ServiceProvider')
       if(response){
          res.status(200).json({response});
       }
    }
    
  } catch (e) {
    console.error("Notification error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

module.exports.NotificationServicesAfterAccepted= async (req,res)=>{
  try {
    const Bid = req.params.Bid; // Booking ID from URL params
    const { id } = req.body; // Notification ID from request body

    if (!Bid || !id) {
      return res.status(400).json({ error: "Booking ID and Notification ID are required" });
    }

    // Update booking status to "Accepted"
    const updatedBooking = await Booking.findByIdAndUpdate(
      Bid,
      { status: "Accepted" },
      { new: true } // Return the updated document
    );

    // Delete the notification
    const deletedNotification = await Notification.findByIdAndDelete(id);

    if (!updatedBooking || !deletedNotification) {
      return res.status(404).json({ error: "Booking or Notification not found" });
    }

    console.log("Updated Booking:", updatedBooking);
    res.status(200).json({ 
      message: "Booking accepted and notification deleted",
      booking: updatedBooking,
      notification: deletedNotification 
    });
  } catch (e) {
    console.error("Notification error:", e);
    res.status(500).json({ error: "Internal Server Error" });
  }
}
