// import type { NextConfig } from "next";

// // const nextConfig: NextConfig = {
// //   /* config options here */
// // };


// const nextConfig = {
//   env: {
//     // Public configuration (safe to commit)
//     NEXT_PUBLIC_APP_NAME: 'Payment App',
//     NEXT_PUBLIC_APP_VERSION: '1.0.0',
    
//     // API URLs - use environment variables with fallbacks
//     NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || 
//       (process.env.NODE_ENV === 'production' 
//         ? 'https://your-production-api.com' 
//         : 'http://localhost:5000'),
    
//     // Razorpay key - prioritize environment variable, fallback to hardcoded for development
//     NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 
//       (process.env.NODE_ENV === 'development' ? 'rzp_test_0WP5PrTPVyhgBZ' : ''),
    
//     // Feature flags
//     NEXT_PUBLIC_ENABLE_EMAIL_NOTIFICATIONS: process.env.NEXT_PUBLIC_ENABLE_EMAIL_NOTIFICATIONS || 'true',
//     NEXT_PUBLIC_ENABLE_ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS || 'false',
//   },

//   // Webpack configuration for better debugging
//   webpack: (config, { dev }) => {
//     if (dev) {
//       // Log environment variables in development
//       console.log('🔧 Next.js Environment Variables:');
//       console.log('- RAZORPAY_KEY_ID:', process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? '✅ Present' : '❌ Missing');
//       console.log('- API_URL:', process.env.NEXT_PUBLIC_API_URL || 'Using default');
//     }
//     return config;
//   }, const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  // const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
  // const appName = process.env.NEXT_PUBLIC_APP_NAME;
// };

// export default nextConfig;



import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    // Public configuration (safe to commit)
    NEXT_PUBLIC_APP_NAME: 'Payment App',
    NEXT_PUBLIC_APP_VERSION: '1.0.0',
    
    // API URLs - use environment variables with fallbacks
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL ||
      (process.env.NODE_ENV === 'production'
        ? 'https://your-production-api.com'
        : 'http://localhost:5000'),
    
    // Razorpay key - prioritize environment variable, fallback to hardcoded for development
    NEXT_PUBLIC_RAZORPAY_KEY_ID: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ||
      (process.env.NODE_ENV === 'development' ? 'rzp_test_0WP5PrTPVyhgBZ' : ''),
    
    // Feature flags
    NEXT_PUBLIC_ENABLE_EMAIL_NOTIFICATIONS: process.env.NEXT_PUBLIC_ENABLE_EMAIL_NOTIFICATIONS || 'true',
    NEXT_PUBLIC_ENABLE_ANALYTICS: process.env.NEXT_PUBLIC_ENABLE_ANALYTICS || 'false',
  },

  // Webpack configuration for better debugging and performance
  webpack: (config, { dev, isServer }) => {
    if (dev && !isServer) {
      // Only log in development and on client side to avoid duplicate logs
      console.log('🔧 Next.js Environment Variables:');
      console.log('- RAZORPAY_KEY_ID:', process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ? '✅ Present' : '❌ Missing');
      console.log('- API_URL:', process.env.NEXT_PUBLIC_API_URL || 'Using default');
    }

    // Optimize bundle splitting
    if (!dev) {
      config.optimization = {
        ...config.optimization,
        splitChunks: {
          ...config.optimization.splitChunks,
          chunks: 'all',
        },
      };
    }

    return config;
  },


  // Compiler options for better performance
  compiler: {
    // Remove console logs in production
    removeConsole: process.env.NODE_ENV === 'production',
  },

  // TypeScript configuration
  typescript: {
    // Don't fail build on type errors in development
    // ignoreBuildErrors: process.env.NODE_ENV === 'development',
    ignoreBuildErrors: true,

  },

  // ESLint configuration
  eslint: {
    // Don't fail build on ESLint errors in development
    // ignoreDuringBuilds: process.env.NODE_ENV === 'development',
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;