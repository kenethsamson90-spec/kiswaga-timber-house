const http = require('http')
const fs = require('fs')
const path = require('path')

const DIST = path.join(__dirname, '../../dist')
const port = process.env.PORT || 5000

function contentType(file) {
  const ext = path.extname(file).toLowerCase()
  switch (ext) {
    case '.html': return 'text/html; charset=utf-8'
    case '.js': return 'application/javascript; charset=utf-8'
    case '.css': return 'text/css; charset=utf-8'
    case '.json': return 'application/json; charset=utf-8'
    case '.svg': return 'image/svg+xml'
    case '.png': return 'image/png'
    case '.jpg': case '.jpeg': return 'image/jpeg'
    case '.woff': return 'font/woff'
    case '.woff2': return 'font/woff2'
    default: return 'application/octet-stream'
  }
}

const server = http.createServer(function (req, res) {
  // Map root to index.html
  var reqPath = decodeURIComponent(req.url.split('?')[0])
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html'
  var filePath = path.join(DIST, reqPath)

  fs.stat(filePath, function (err, stats) {
    if (err || !stats.isFile()) {
      // fallback to index.html for SPA routing
      var indexPath = path.join(DIST, 'index.html')
      if (fs.existsSync(indexPath)) {
        sendFile(indexPath, res)
        return
      }
      res.statusCode = 404
      res.end('Not found')
      return
    }
    sendFile(filePath, res)
  })
})

function sendFile(filePath, res) {
  var stream = fs.createReadStream(filePath)
  res.setHeader('Content-Type', contentType(filePath))

  // Security headers for local verification (mirror production config)
  res.setHeader('Strict-Transport-Security', 'max-age=63072000; includeSubDomains; preload')
  res.setHeader('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com 'unsafe-inline'; font-src https://fonts.gstatic.com data:; img-src 'self' https://images.unsplash.com data:; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; upgrade-insecure-requests")
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Referrer-Policy', 'no-referrer-when-downgrade')
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=(), payment=(), interest-cohort=()')

  stream.pipe(res)
}

server.listen(port, function () {
  console.log('Local verification server running on http://localhost:' + port + '/')
})
