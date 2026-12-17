// Wrapper local — simule le runtime Scaleway Functions pour tester sans déployer
import http from 'http'
import { handle } from './contact.ts'

const server = http.createServer((req, res) => {
  const chunks: Buffer[] = []
  req.on('data', chunk => chunks.push(chunk))
  req.on('end', () => {
    handle({
      httpMethod: req.method ?? 'GET',
      headers: req.headers as Record<string, string>,
      body: Buffer.concat(chunks).toString(),
    })
      .then(result => {
        res.writeHead(result.statusCode, result.headers ?? {})
        res.end(result.body ?? '')
      })
      // Sans ce catch, une exception du handler laisserait la requête pendante
      .catch(err => {
        console.error(err)
        res.writeHead(500)
        res.end()
      })
  })
})

const PORT = parseInt(process.env.PORT ?? '8080', 10)
server.listen(PORT, () => console.log(`Dev server → http://localhost:${PORT}/api/contact`))
