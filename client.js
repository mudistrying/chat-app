const WebSocket = require('ws')
const readLine = require('readline')

const rl = readLine.createInterface({
    input: process.stdin,
    output: process.stdout
})
const ws = new WebSocket('ws://localhost:8080')

ws.on('open', () => {
  console.log('Connected to the WebSocket server')
  promptForMessage()
})

ws.on('error', (error) => {
    console.error('WebSocker error:', error)
})

ws.on('close', () => {
    console.log('Disconnected from server')
    process.exit(0)
})

function promptForMessage() {
    rl.question('Enter a message (or "exit to quit"): ', (message) => {
    if (message.toLowerCase() === 'exit') {
      ws.close();
      rl.close();
      return;
    }

    ws.send(message)
    promptForMessage()
    
    })
}




