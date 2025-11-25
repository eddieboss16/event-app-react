const Joi = require('joi');

// User registration schema
const registerUserSchema = Joi.object({
    username: Joi.string().alphanum().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required(),
    profileImage: Joi.string().uri().optional(), // Validate profile image URL/path (optional)
});
// User login schema
const loginUserSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

// Event creation schema
const eventSchema = Joi.object({
    title: Joi.string().required(),
    description: Joi.string().optional(),
    date: Joi.date().required(),
    time: Joi.string().regex(/^([01]\d|2[0-3]):([0-5]\d)$/).optional(), // HH:mm format
    venue: Joi.string().optional(),
    category: Joi.string().valid(
        'music', 'concert', 'comedy', 'education', 'technology', 'sports', 'art', 'health', 'business', 'fashion',
        'kids entertainment', 'festivals'
    ).required(),
    picture: Joi.string().optional(), // URL or path to the event picture
    ticketTypes: Joi.array().items(
        Joi.object({
            type: Joi.string().valid('VIP', 'Regular', 'VVIP').required(),
            price: Joi.number().positive().required(),
            quantity: Joi.number().integer().positive().required(),
        })
    ).min(1).required(), // Ensure at least one ticket type is provided
});

// Ticket purchase schema
const purchaseTicketSchema = Joi.object({
    eventId: Joi.string().length(24).required(), // Ensure eventId matches the correct format (ObjectId)
    tickets: Joi.array().items(
      Joi.object({
        type: Joi.string().valid('VIP', 'Regular', 'VVIP').required(), // Ensure ticket types are valid
        quantity: Joi.number().integer().positive().required(),
      })
    ).min(1).required() // Ensure at least one ticket is provided
  });
  


module.exports = { registerUserSchema, loginUserSchema, eventSchema, purchaseTicketSchema };
