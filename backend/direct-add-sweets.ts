import SweetModel from './models/mock-sweet.model';
import { Types } from 'mongoose';

// Mock Sweet type for direct manipulation
interface MockSweet {
  _id: Types.ObjectId;
  name: string;
  category: string;
  description?: string;
  price: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
}

// Access the in-memory storage directly (we know it's an array called 'sweets')
declare const sweets: MockSweet[];

// Indian sweet data from JSON input
const indianSweets = [
  {
    "id": 1,
    "name": "Gulab Jamun",
    "category": "MILK_BASED",
    "price_per_kg": 420,
    "gst_percent": 5,
    "stock_kg": 25,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 2,
    "name": "Rasgulla",
    "category": "BENGALI",
    "price_per_kg": 380,
    "gst_percent": 5,
    "stock_kg": 18,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 3,
    "name": "Kaju Katli",
    "category": "DRY_FRUIT",
    "price_per_kg": 980,
    "gst_percent": 5,
    "stock_kg": 12,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 4,
    "name": "Motichoor Ladoo",
    "category": "NORTH_INDIAN",
    "price_per_kg": 520,
    "gst_percent": 5,
    "stock_kg": 20,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 5,
    "name": "Mysore Pak",
    "category": "FESTIVE",
    "price_per_kg": 640,
    "gst_percent": 5,
    "stock_kg": 10,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 6,
    "name": "Gajar Halwa",
    "category": "HALWA",
    "price_per_kg": 480,
    "gst_percent": 5,
    "stock_kg": 15,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 7,
    "name": "Moong Dal Halwa",
    "category": "HALWA",
    "price_per_kg": 720,
    "gst_percent": 5,
    "stock_kg": 8,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 8,
    "name": "Rasmalai",
    "category": "MILK_BASED",
    "price_per_kg": 520,
    "gst_percent": 5,
    "stock_kg": 10,
    "is_available": true,
    "is_sugar_free": false
  },
  {
    "id": 9,
    "name": "Sugar-Free Kaju Katli",
    "category": "SUGAR_FREE",
    "price_per_kg": 1150,
    "gst_percent": 5,
    "stock_kg": 5,
    "is_available": true,
    "is_sugar_free": true
  },
  {
    "id": 10,
    "name": "Sugar-Free Badam Barfi",
    "category": "SUGAR_FREE",
    "price_per_kg": 1080,
    "gst_percent": 5,
    "stock_kg": 4,
    "is_available": true,
    "is_sugar_free": true
  }
];

// Add sweets using the model's create method
const addSweets = async () => {
  try {
    console.log('🍬 Adding Indian sweets to the database...');
    
    // Clear existing sweets first
    const existingSweets = await SweetModel.findAll();
    for (const sweet of existingSweets) {
      await SweetModel.delete(sweet.id);
    }
    console.log(`✅ Cleared ${existingSweets.length} existing sweets`);
    
    // Add each sweet from the provided data
    for (const sweetData of indianSweets) {
      const createData = {
        name: sweetData.name,
        category: sweetData.category,
        // Store price as price per kg
        price: sweetData.price_per_kg,
        // Store stock as quantity in kg
        quantity: Math.round(sweetData.stock_kg),
        description: `${sweetData.name} - ₹${sweetData.price_per_kg}/kg includes ${sweetData.gst_percent}% GST. ${sweetData.is_sugar_free ? 'Sugar-free option.' : ''}`
      };
      
      const newSweet = await SweetModel.create(createData);
      console.log(`✅ Added: ${newSweet.name} - ₹${newSweet.price}/kg - ${newSweet.quantity}kg in stock`);
    }
    
    // Verify all sweets were added
    const updatedSweets = await SweetModel.findAll();
    console.log('\n🎉 Sweet database populated successfully!');
    console.log(`✅ Added ${updatedSweets.length} Indian sweets`);
    
    // Display all sweets in a table format
    console.table(updatedSweets.map(sweet => ({
      id: sweet.id.substring(0, 8), // Show part of ID for brevity
      name: sweet.name,
      category: sweet.category,
      price: `₹${sweet.price}`,
      quantity: `${sweet.quantity}kg`
    })));
    
  } catch (error) {
    console.error('❌ Error adding sweets:', error);
  }
};

// Run the function
addSweets();
