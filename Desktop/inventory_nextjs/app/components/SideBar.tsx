import { UserButton } from "@stackframe/stack";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Sidebar({currentPath = "/dashboard"}: {currentPath: string;}) {

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Inventory", href: "/inventory", icon: Package },
    { name: "Add Product", href: "/add-product", icon: Plus },
    { name: "Settings", href: "/settings", icon: Settings },
  ]

  return (
    <div className="fixed left-0 top-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10">
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Image src="/myLogo.svg" alt="Logo" width={40} height={40} />
          <span className="text-lg font-semibold">Inventry-App</span>
          </div>
        </div>
        <nav className="space-y-1">
          <div className="text-xs font-semibold text-gray-400 uppercase">
            Inventory
          </div>
          {navigation.map((item, key) => {
            const IconComponent = item.icon;
            const isActive = currentPath === item.href;
            return(
              <Link href={item.href} key={key} className={`flex items-center space-x-3 px-2 py-2 rounded-lg ${isActive ? 'bg-blue-50 text-gray-900' : ' hover:bg-gray-800 text-gray-300'}`}>
                <IconComponent className="h-5 w-5" />
                <span className="text-sm">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="absolute bottom-0 left-0 right-0 p-6 border-top border-gray-700">
          <div className="flex items-center justify-between">
            <UserButton showUserInfo />
          </div>
        </div>
    </div>
  );
}