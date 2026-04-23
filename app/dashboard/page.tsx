import ScoreForm from "@/components/ScoreForm"

export default function Dashboard() {
  return (
    <div className="p-10">
      <h1 className="text-2xl">Dashboard</h1>
      <ScoreForm userId={"demo-user"} />
    </div>
  )
}