const Booking = require('../models/BookingRequest');
const User = require('../models/User');
const ServiceProviderModel = require('../models/ServiceProvider');
module.exports.BookMyService= async(req,res)=>{
      
        try {
          const { user,serviceProvider,status,serviceDate,transactionId,price}= req.body;
          
          const request_user = await User.findById({id:user});
          const service_provider = await ServiceProviderModel.findById(id=serviceProvider);
          console.log(request_user);
          
          if (!request_user || !service_provider) {
            return res.status(400).json({ error: "User or service Provider is not exist  " });
          }
        
          const newBooking = new Booking({
                   user:request_user.id,
                   serviceProvider:service_provider.id,
                   status,
                   serviceDate,
                   transactionId,
                   price
          });
      
          const nb = await newBooking.save();
          console.log(nb);
          
          res.status(200).json("service is Booked");
        } catch (e) {
          console.log(e);
          res.status(500).json({ error: "Internal Server Error", e });
        }
}