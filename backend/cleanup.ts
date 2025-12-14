import fs from 'fs';
import path from 'path';

/**
 * Script to clean up backup files created during development
 */
const cleanupBackupFiles = () => {
  const backupFiles = [
    // List of backup files to remove
    path.resolve(__dirname, 'models/mock-sweet.model.backup.ts'),
    path.resolve(__dirname, 'models/mock-sweet.model.error.backup.ts'),
    path.resolve(__dirname, 'fixed-sweet-model.ts'),
    path.resolve(__dirname, 'direct-add-sweets.ts'),
    path.resolve(__dirname, 'add-sweets.ts'),
    path.resolve(__dirname, 'update-sweet-model.ts'),
    path.resolve(__dirname, 'fix-sweet-model.ts'),
    path.resolve(__dirname, 'fixed-auth.controller.ts')
  ];
  
  console.log('🧹 Cleaning up backup and temporary files...');
  let removedCount = 0;
  
  for (const file of backupFiles) {
    if (fs.existsSync(file)) {
      try {
        fs.unlinkSync(file);
        console.log(`✅ Removed: ${file}`);
        removedCount++;
      } catch (error) {
        console.error(`❌ Failed to remove ${file}:`, error);
      }
    }
  }
  
  console.log(`\n🎉 Cleanup complete! Removed ${removedCount} files.`);
};

// Run the cleanup
cleanupBackupFiles();
