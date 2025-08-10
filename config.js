
module.exports = {
    // Server Configuration
    PORT: process.env.PORT || 3000,
    HOST: process.env.HOST || '0.0.0.0',
    
    // Bot Configuration
    MAX_VIEWS: parseInt(process.env.MAX_VIEWS) || 100,
    MIN_VIEWS: parseInt(process.env.MIN_VIEWS) || 1,
    
    // Timing Configuration
    MIN_WATCH_DURATION: parseInt(process.env.MIN_WATCH_DURATION) || 45000, // 45 seconds
    MAX_WATCH_DURATION: parseInt(process.env.MAX_WATCH_DURATION) || 105000, // 105 seconds
    MIN_BREAK_TIME: parseInt(process.env.MIN_BREAK_TIME) || 10000, // 10 seconds
    MAX_BREAK_TIME: parseInt(process.env.MAX_BREAK_TIME) || 15000, // 15 seconds
    
    // Screenshot Configuration
    SCREENSHOT_INTERVAL: parseInt(process.env.SCREENSHOT_INTERVAL) || 6, // milliseconds
    MAX_SCREENSHOTS: parseInt(process.env.MAX_SCREENSHOTS) || 1000,
    
    // Browser Configuration
    HEADLESS_MODE: process.env.HEADLESS_MODE !== 'false', // true by default
    BROWSER_TIMEOUT: parseInt(process.env.BROWSER_TIMEOUT) || 60000,
    
    // Development Configuration
    NODE_ENV: process.env.NODE_ENV || 'development',
    DEBUG_MODE: process.env.DEBUG_MODE === 'true',
    
    // Supported countries and their configurations
    SUPPORTED_COUNTRIES: [
        'United States', 'United Kingdom', 'France', 'Japan', 'Germany',
        'Spain', 'Australia', 'Brazil', 'China', 'Italy', 'Russia',
        'South Korea', 'India', 'Saudi Arabia', 'Netherlands'
    ]
};
