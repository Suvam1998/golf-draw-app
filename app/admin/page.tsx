"use client"

import { generateDraw } from "@/lib/drawEngine"
import { useState } from "react"
import DrawReveal from "@/components/DrawReveal"

export default function Admin() {
  const [draw, setDraw] = useState<number[]>([])

  const runDraw = () => {
    const result = generateDraw()
    setDraw(result)
  }

  return (
    <div className="p-10">
      <h1>Admin Panel</h1>
      <button onClick={runDraw}>Run Draw</button>

      {draw.length > 0 && <DrawReveal numbers={draw} />}
    </div>
  )
}