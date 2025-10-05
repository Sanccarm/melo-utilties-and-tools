import { Link } from "@tanstack/react-router";


export default function Header() {
  return (
    <div className="w-full bg-card border-border border-b">
      <div className="max-w-6xl mx-auto px-6 w-full">
        <Link to="/"><h1 className="py-4 font-bold text-4xl tracking-tighter text-primary">Network Utilities and Tools</h1></Link>
      </div>
    </div>
  )
}
