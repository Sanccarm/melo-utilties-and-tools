import { Link } from "@tanstack/react-router";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"


export default function Header() {
  return (
    <div className="w-full bg-card border-border border-b">
      <div className="flex justify-between max-w-6xl mx-auto px-6 w-full">
        <Link to="/"><h1 className="py-4 font-bold text-4xl tracking-tighter text-primary">Network Utilities and Tools</h1></Link>
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link to="/subnet-calculator">Subnet Calculator</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link to="/bandwidth-calculator">Bandwidth Calculator</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </div>
  )
}
