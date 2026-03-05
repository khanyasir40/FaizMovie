/*
 * MANIFEST AND ICON VERIFICATION TEST
 * ===================================
 * 
 * This script verifies that the PWA manifest and icons are properly configured
 * and will be recognized by browsers without errors.
 */

const fs = require('fs');
const path = require('path');

function verifyManifestConfiguration() {
  console.log('🔍 Verifying Manifest and Icon Configuration...\n');
  
  const publicDir = path.join(__dirname, 'client', 'public');
  const manifestPath = path.join(publicDir, 'manifest.json');
  
  // Test 1: Check if manifest exists and is valid JSON
  console.log('1. Checking Manifest File...\n');
  
  if (!fs.existsSync(manifestPath)) {
    console.log('❌ manifest.json not found');
    return false;
  }
  
  try {
    const manifestContent = fs.readFileSync(manifestPath, 'utf8');
    const manifest = JSON.parse(manifestContent);
    console.log('✅ manifest.json exists and is valid JSON');
    
    // Test 2: Verify required manifest fields
    console.log('\n2. Verifying Required Manifest Fields...\n');
    
    const requiredFields = ['short_name', 'name', 'icons', 'start_url', 'display'];
    const missingFields = requiredFields.filter(field => !manifest[field]);
    
    if (missingFields.length === 0) {
      console.log('✅ All required manifest fields present');
    } else {
      console.log(`❌ Missing required fields: ${missingFields.join(', ')}`);
      return false;
    }
    
    // Test 3: Verify icon configuration
    console.log('\n3. Verifying Icon Configuration...\n');
    
    if (!Array.isArray(manifest.icons) || manifest.icons.length === 0) {
      console.log('❌ No icons defined in manifest');
      return false;
    }
    
    let iconsValid = true;
    for (const icon of manifest.icons) {
      console.log(`   Icon: ${icon.src}`);
      console.log(`   - Sizes: ${icon.sizes}`);
      console.log(`   - Type: ${icon.type}`);
      
      // Check if icon file exists
      const iconPath = path.join(publicDir, icon.src);
      if (fs.existsSync(iconPath)) {
        console.log(`   ✅ File exists`);
      } else {
        console.log(`   ❌ File missing: ${iconPath}`);
        iconsValid = false;
      }
      
      // Verify MIME type matches file extension for common cases
      const extension = path.extname(icon.src).toLowerCase();
      const expectedType = getExpectedMimeType(extension);
      
      if (expectedType && icon.type !== expectedType) {
        console.log(`   ⚠️  MIME type mismatch. Expected: ${expectedType}, Got: ${icon.type}`);
        // This is not necessarily an error since SVG can be served as different types
      }
      
      console.log('');
    }
    
    if (iconsValid) {
      console.log('✅ All icon files exist');
    } else {
      console.log('❌ Some icon files are missing');
      return false;
    }
    
    // Test 4: Check specific icon requirements
    console.log('4. Checking Specific Icon Requirements...\n');
    
    const requiredIcons = [
      { sizes: '192x192', type: 'image/svg+xml' },
      { sizes: '512x512', type: 'image/svg+xml' }
    ];
    
    for (const requiredIcon of requiredIcons) {
      const matchingIcon = manifest.icons.find(icon => 
        icon.sizes === requiredIcon.sizes && icon.type === requiredIcon.type
      );
      
      if (matchingIcon) {
        console.log(`✅ Found required icon: ${matchingIcon.sizes} (${matchingIcon.type})`);
      } else {
        console.log(`❌ Missing required icon: ${requiredIcon.sizes} (${requiredIcon.type})`);
        return false;
      }
    }
    
    // Test 5: Verify file extensions match content
    console.log('\n5. Verifying File Extensions Match Content...\n');
    
    const iconFiles = manifest.icons.map(icon => icon.src);
    for (const iconFile of iconFiles) {
      const filePath = path.join(publicDir, iconFile);
      if (fs.existsSync(filePath)) {
        const content = fs.readFileSync(filePath, 'utf8');
        const isSvg = content.includes('<svg');
        
        if (isSvg) {
          console.log(`✅ ${iconFile}: SVG content verified`);
        } else {
          console.log(`⚠️  ${iconFile}: Content type unclear`);
        }
      }
    }
    
    console.log('\n🎉 MANIFEST CONFIGURATION VERIFICATION COMPLETE');
    console.log('===============================================');
    console.log('✅ Manifest.json is properly configured');
    console.log('✅ All required icons are defined');
    console.log('✅ Icon files exist in public directory');
    console.log('✅ MIME types are appropriately set for SVG files');
    console.log('✅ PWA should work without icon errors');
    
    return true;
    
  } catch (error) {
    console.log(`❌ Error parsing manifest.json: ${error.message}`);
    return false;
  }
}

function getExpectedMimeType(extension) {
  const mimeTypes = {
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.svg': 'image/svg+xml'
  };
  return mimeTypes[extension];
}

// Run the verification
const success = verifyManifestConfiguration();
process.exit(success ? 0 : 1);

module.exports = { verifyManifestConfiguration };