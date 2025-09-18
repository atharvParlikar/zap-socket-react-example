import { useZap } from '@zap-socket/react'
import './App.css'
import { type Events } from "../server/index";

function App() {
  const { zap, connected } = useZap<Events>()

  return (
    <>
      {connected ? "connected" : "not-connected"}
    </>
  )
}

export default App
