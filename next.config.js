// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   experimental: {
//     appDir: true,
//   },
//   images: {
//     domains: ['res.cloudinary.com', 'firebasestorage.googleapis.com', 'img.icons8.com', 'raw.githubusercontent.com', 'i.imgur.com', 'img.freepik.com','media.geeksforgeeks.org']
//   }
// }

// module.exports = nextConfig


/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'res.cloudinary.com', 
      'firebasestorage.googleapis.com', 
      'img.icons8.com',
      'via.placeholder.com'
    ], // Removed unused domains, add more if necessary
  },
  // If you are using the appDir for routing, keep the experimental section; otherwise, it's removed
  experimental: {
    appDir: true,  // If you're using this feature, keep it; if not, remove it
  },
}

module.exports = nextConfig

