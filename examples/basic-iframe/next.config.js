/**
 * @type {import('next').NextConfig}
 */
const config = {
  output: 'standalone',
  async rewrites() {
    return [
      {
        source: '/admin',
        destination: '/admin/index.html',
      },
    ]
  },
}
module.exports = config
