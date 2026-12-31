const express = require('express');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = http.createServer(app);
const port = process.env.PORT || 9000;

app.get('/', (req, res) => {
  res.send('PeerJS server is running');
});

const peerServer = ExpressPeerServer(server, {
  proxied: true,
  path: '/myapp',
  key: 'peerjs'
});

app.use(peerServer);

server.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
