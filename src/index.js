// CircuitAI - Main Entry Point
console.log('CircuitAI System Starting...');

// System Components
const components = {
  ai: require('./modules/ai-processor'),
  ocr: require('./modules/ocr-engine'),
  schematic: require('./modules/schematic-manager'),
  repair: require('./modules/repair-guide'),
  payment: require('./modules/payment-gateway')
};

// Initialize system
async function initializeSystem() {
  console.log('Initializing CircuitAI System...');
  
  try {
    // Initialize all components
    for (const [name, module] of Object.entries(components)) {
      if (module.initialize) {
        await module.initialize();
        console.log(\✓ \ initialized\);
      }
    }
    
    console.log('✅ CircuitAI System Ready!');
    return true;
  } catch (error) {
    console.error('❌ System initialization failed:', error);
    return false;
  }
}

// Export
module.exports = {
  initializeSystem,
  components
};

// Auto-start if main module
if (require.main === module) {
  initializeSystem();
}
