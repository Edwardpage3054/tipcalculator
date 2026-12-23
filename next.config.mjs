// /** @type {import('next').NextConfig} */
// const nextConfig = {
//     basePath: '/tipcalculator',
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/tipcalculator/cocoaflowreview',
        destination: 'https://www.google.com/maps/place/CocoaFlow/@44.4130907,-79.7106598,17z/data=!3m2!4b1!5s0x882aa2efd05ac6bd:0xd8599a6b7a8a595c!4m6!3m5!1s0x882aa3817cbbbdc9:0xda2797b62f257057!8m2!3d44.4130869!4d-79.7080849!16s%2Fg%2F11x_jhbjnf?entry=ttu&g_ep=EgoyMDI1MTEyMy4xIKXMDSoASAFQAw%3D%3D', // replace with actual review link
        permanent: true,
      },
      // Old picture links -> new address
      {
        source: '/tipcalculator/DropSetPinDescriptions/A0.PNG',
        destination: '/image/dropsetpin/description/A0.png',
        permanent: false,
      },
      {
        source: '/tipcalculator/DropSetPinDescriptions/:file',
        destination: '/image/dropsetpin/description/:file',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
