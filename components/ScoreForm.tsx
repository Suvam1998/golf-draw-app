"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function ScoreForm({ userId }: any) {
  const [score, setScore] = useState("")
  const [date, setDate] = useState("")

  const submit = async () => {
    const { data: scores } = await supabase
      .from("scores")
      .select("*")
      .eq("user_id", userId)
      .order("date", { ascending: false })

    if (scores.length >= 5) {
      await supabase
        .from("scores")
        .delete()
        .eq("id", scores[scores.length - 1].id)
    }

    await supabase.from("scores").insert({
      user_id: userId,
      score: Number(score),
      date
    })
  }

  return (
    <div className="p-4 bg-white/10 rounded-xl">
      <input placeholder="Score" onChange={e => setScore(e.target.value)} />
      <input type="date" onChange={e => setDate(e.target.value)} />
      <button onClick={submit}>Submit</button>
    </div>
  )
}