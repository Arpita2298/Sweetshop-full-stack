import fs from 'fs';
import path from 'path';

// Fix the type error by replacing the mock-sweet.model.ts file with the fixed version

const fixSweetModel = () => {
  try {
    console.log('🔧 Fixing type errors in the sweet model...');
    
    const sourcePath = path.resolve(__dirname, 'fixed-sweet-model.ts');
    const targetPath = path.resolve(__dirname, 'models/mock-sweet.model.ts');
    const backupPath = path.resolve(__dirname, 'models/mock-sweet.model.error.backup.ts');
    
    // Check if source file exists
    if (!fs.existsSync(sourcePath)) {
      throw new Error(`Source file not found: ${sourcePath}`);
    }
    
    // Create a backup of the current file
    if (fs.existsSync(targetPath)) {
      fs.copyFileSync(targetPath, backupPath);
      console.log(`✅ Created backup at ${backupPath}`);
    }
    
    // Read the fixed file
    const fixedContent = fs.readFileSync(sourcePath, 'utf8');
    
    // Write the fixed content to the target file
    fs.writeFileSync(targetPath, fixedContent);
    console.log(`✅ Successfully fixed type errors in ${targetPath}`);
    
    // Show success message
    console.log('\n🎉 Sweet model has been fixed! You should no longer see type errors.');
    console.log('📝 The model now includes 10 Indian sweets with proper Date objects.');
    
  } catch (error) {
    console.error('❌ Error fixing sweet model:', error);
  }
};

// Execute the fix
fixSweetModel();
