import { Types } from 'mongoose';
import fs from 'fs';
import path from 'path';

// Define the mock sweet format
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

// Convert to mock sweet format
const mockSweetsData: MockSweet[] = indianSweets.map(sweet => ({
  _id: new Types.ObjectId(),
  name: sweet.name,
  category: sweet.category,
  description: `${sweet.name} - ₹${sweet.price_per_kg}/kg includes ${sweet.gst_percent}% GST. ${sweet.is_sugar_free ? 'Sugar-free option.' : ''}`,
  price: sweet.price_per_kg,
  quantity: Math.round(sweet.stock_kg),
  created_at: new Date(),
  updated_at: new Date()
}));

// Create the new model file content
const generateModelFile = () => {
  const sweetsArrayStr = JSON.stringify(mockSweetsData, (key, value) => {
    if (key === '_id') return `new Types.ObjectId("${value}")`;
    if (key === 'created_at' || key === 'updated_at') return `new Date("${value}")`;
    return value;
  }, 2).replace(/"new Types.ObjectId\("([^"]+)"\)"/g, 'new Types.ObjectId("$1")')
    .replace(/"new Date\("([^"]+)"\)"/g, 'new Date("$1")');
  
  return `import { Types } from 'mongoose';
import { SweetResponse, CreateSweetInput, UpdateSweetInput } from '../types';

// Custom type for mock Sweet
type MockSweet = {
  _id: Types.ObjectId;
  name: string;
  category: string;
  description?: string;
  price: number;
  quantity: number;
  created_at: Date;
  updated_at: Date;
};

// In-memory storage for sweets - Indian sweets data
const sweets: MockSweet[] = ${sweetsArrayStr};

class MockSweetModel {
  /**
   * Create a new sweet
   */
  async create(sweetData: CreateSweetInput): Promise<SweetResponse> {
    // Create new sweet with an ObjectId
    const newSweetId = new Types.ObjectId();
    const newSweet: MockSweet = {
      _id: newSweetId,
      ...sweetData,
      created_at: new Date(),
      updated_at: new Date()
    };
    
    // Add to in-memory storage
    sweets.push(newSweet);
    
    // Return formatted response
    return {
      id: newSweetId.toString(),
      ...sweetData,
      created_at: newSweet.created_at,
      updated_at: newSweet.updated_at
    };
  }
  
  /**
   * Get all sweets
   */
  async findAll(): Promise<SweetResponse[]> {
    return sweets.map(sweet => ({
      id: sweet._id.toString(),
      name: sweet.name,
      category: sweet.category,
      description: sweet.description,
      price: sweet.price,
      quantity: sweet.quantity,
      created_at: sweet.created_at,
      updated_at: sweet.updated_at
    }));
  }
  
  /**
   * Get sweet by ID
   */
  async findById(id: string): Promise<SweetResponse | null> {
    const sweet = sweets.find(sweet => sweet._id.toString() === id);
    
    if (!sweet) {
      return null;
    }
    
    return {
      id: sweet._id.toString(),
      name: sweet.name,
      category: sweet.category,
      description: sweet.description,
      price: sweet.price,
      quantity: sweet.quantity,
      created_at: sweet.created_at,
      updated_at: sweet.updated_at
    };
  }
  
  /**
   * Search sweets by various criteria
   */
  async search(params: { 
    name?: string; 
    category?: string; 
    minPrice?: number; 
    maxPrice?: number 
  }): Promise<SweetResponse[]> {
    const { name, category, minPrice, maxPrice } = params;
    
    // Filter sweets based on criteria
    const filteredSweets = sweets.filter(sweet => {
      // Name filter (case insensitive)
      if (name && !sweet.name.toLowerCase().includes(name.toLowerCase())) {
        return false;
      }
      
      // Category filter (case insensitive)
      if (category && !sweet.category.toLowerCase().includes(category.toLowerCase())) {
        return false;
      }
      
      // Price range filter
      if (minPrice !== undefined && sweet.price < minPrice) {
        return false;
      }
      
      if (maxPrice !== undefined && sweet.price > maxPrice) {
        return false;
      }
      
      return true;
    });
    
    // Format response
    return filteredSweets.map(sweet => ({
      id: sweet._id.toString(),
      name: sweet.name,
      category: sweet.category,
      description: sweet.description,
      price: sweet.price,
      quantity: sweet.quantity,
      created_at: sweet.created_at,
      updated_at: sweet.updated_at
    }));
  }
  
  /**
   * Update a sweet
   */
  async update(id: string, sweetData: UpdateSweetInput): Promise<SweetResponse | null> {
    // Find sweet index
    const sweetIndex = sweets.findIndex(sweet => sweet._id.toString() === id);
    
    if (sweetIndex === -1) {
      return null;
    }
    
    // Update the sweet
    sweets[sweetIndex] = {
      ...sweets[sweetIndex],
      ...sweetData,
      updated_at: new Date()
    };
    
    const updatedSweet = sweets[sweetIndex];
    
    // Format response
    return {
      id: updatedSweet._id.toString(),
      name: updatedSweet.name,
      category: updatedSweet.category,
      description: updatedSweet.description,
      price: updatedSweet.price,
      quantity: updatedSweet.quantity,
      created_at: updatedSweet.created_at,
      updated_at: updatedSweet.updated_at
    };
  }
  
  /**
   * Delete a sweet
   */
  async delete(id: string): Promise<boolean> {
    const initialLength = sweets.length;
    const sweetIndex = sweets.findIndex(sweet => sweet._id.toString() === id);
    
    if (sweetIndex === -1) {
      return false;
    }
    
    sweets.splice(sweetIndex, 1);
    return initialLength > sweets.length;
  }
  
  /**
   * Purchase a sweet (decrease quantity)
   */
  async purchase(id: string, quantity: number): Promise<SweetResponse | null> {
    // Find sweet
    const sweetIndex = sweets.findIndex(sweet => sweet._id.toString() === id);
    
    if (sweetIndex === -1 || sweets[sweetIndex].quantity < quantity) {
      return null;
    }
    
    // Update the sweet quantity
    sweets[sweetIndex].quantity -= quantity;
    sweets[sweetIndex].updated_at = new Date();
    
    const updatedSweet = sweets[sweetIndex];
    
    // Format response
    return {
      id: updatedSweet._id.toString(),
      name: updatedSweet.name,
      category: updatedSweet.category,
      description: updatedSweet.description,
      price: updatedSweet.price,
      quantity: updatedSweet.quantity,
      created_at: updatedSweet.created_at,
      updated_at: updatedSweet.updated_at
    };
  }
  
  /**
   * Restock a sweet (increase quantity)
   */
  async restock(id: string, quantity: number): Promise<SweetResponse | null> {
    // Find sweet
    const sweetIndex = sweets.findIndex(sweet => sweet._id.toString() === id);
    
    if (sweetIndex === -1) {
      return null;
    }
    
    // Update the sweet quantity
    sweets[sweetIndex].quantity += quantity;
    sweets[sweetIndex].updated_at = new Date();
    
    const updatedSweet = sweets[sweetIndex];
    
    // Format response
    return {
      id: updatedSweet._id.toString(),
      name: updatedSweet.name,
      category: updatedSweet.category,
      description: updatedSweet.description,
      price: updatedSweet.price,
      quantity: updatedSweet.quantity,
      created_at: updatedSweet.created_at,
      updated_at: updatedSweet.updated_at
    };
  }
}

export default new MockSweetModel();
`;
};

// Create the updated model file
const updateModelFile = () => {
  try {
    const filePath = path.resolve(__dirname, 'models/mock-sweet.model.ts');
    const backupPath = path.resolve(__dirname, 'models/mock-sweet.model.backup.ts');
    
    // Backup the existing file
    if (fs.existsSync(filePath)) {
      fs.copyFileSync(filePath, backupPath);
      console.log(`✅ Backed up original file to ${backupPath}`);
    }
    
    // Write new model file with Indian sweets
    fs.writeFileSync(filePath, generateModelFile());
    console.log(`✅ Updated ${filePath} with Indian sweets data`);
    console.log(`🍬 Added ${indianSweets.length} Indian sweets to the model`);
    
    console.log('\n📝 Sweet details:');
    console.table(indianSweets.map(sweet => ({
      name: sweet.name,
      category: sweet.category,
      price: `₹${sweet.price_per_kg}/kg`,
      stock: `${sweet.stock_kg}kg`,
      sugar_free: sweet.is_sugar_free ? 'Yes' : 'No'
    })));
    
  } catch (error) {
    console.error('❌ Error updating sweet model:', error);
  }
};

// Execute the update
updateModelFile();
