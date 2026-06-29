const dotenv = require('dotenv')
dotenv.config()

const nextConfig = {
  reactStrictMode: true,

  images: {
    domains: [
      'i.ibb.co',
    ],
    // Allow local images from public folder
  },

};

module.exports = nextConfig;
