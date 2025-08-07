"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"
import { Youtube } from 'lucide-react'

export default function Component() {
  const { toast } = useToast()

  const handleComingSoonClick = () => {
    toast({
      title: "Coming Soon",
      description: "This feature is coming soon. Stay tuned!",
      duration: 3000,
    })
  }

  return (
    <div
      className="min-h-screen relative"
      style={{
        background: "linear-gradient(135deg, #ff6b6b 0%, #ffd93d 100%)",
      }}
    >
      <div className="flex items-center justify-center min-h-screen p-8 py-16">
        <Card className="bg-gray-900 text-white p-10 py-12 rounded-3xl max-w-2xl w-full mx-auto shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-6">
              Welcome To <span className="text-yellow-400">Hope X</span>
            </h1>

            {/* Logo */}
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 rounded-full border-4 border-yellow-400 p-1 bg-gray-800 overflow-hidden">
                <img src="/hope-x-logo.jpg" alt="Hope X Logo" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>

            {/* Description */}
            <div className="text-gray-300 text-lg leading-relaxed mb-8 text-left">
              <p className="text-center mb-4">🌐 <strong>Welcome to Hope X – Your Tech Hub!</strong></p>
              <p className="mb-4"><em>At Hope X, we bring you powerful tools and resources to level up your digital world:</em></p>
              <ul className="list-none space-y-2 mb-4">
                <li>• 🤖 Bot Deployments</li>
                <li>• 🛠 Termux Tools & Scripts</li>
                <li>• 📦 Premium APKs</li>
                <li>• 🌍 Number Methods</li>
                <li>• 💻 Tech Courses & Kits</li>
                <li>and many more</li>
              </ul>
              <p className="mb-4"><em>Whether you're a beginner or pro, Hope X is built to empower your tech journey.</em></p>
              <p className="text-center"><strong><em>Explore. Learn. Dominate.</em></strong></p>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-6 mb-8 py-4">
            {/* First row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
              <Button
                className="bg-green-500 hover:bg-green-600 text-white font-medium py-3 px-4 rounded-full"
                onClick={() => window.open("https://whatsapp.com/channel/0029VbB4d6B9mrGgS0iVmK3N", "_blank")}
              >
                WhatsApp Channel
              </Button>
              <Button
                className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-full"
                onClick={() => window.open("https://t.me/techadminmd", "_blank")}
              >
                Telegram Channel
              </Button>
              <Button
                className="bg-cyan-500 hover:bg-cyan-600 text-white font-medium py-3 px-4 rounded-full"
                onClick={() => window.open("https://t.me/h_opeX", "_blank")}
              >
                Contact the Mastermind
              </Button>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mx-auto max-w-md mb-6">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-full"
                onClick={() => window.open("https://whatsapp.com/channel/0029VbAbSj23mFYERb5YuA3H", "_blank")}
              >
                WhatsApp Channel Backup
              </Button>
              <Button
                className="bg-gray-600 hover:bg-gray-500 text-white font-medium py-3 px-4 rounded-full"
                onClick={handleComingSoonClick}
              >
                Hope XmD Bot
              </Button>
            </div>

            {/* YouTube Button */}
            <div className="flex justify-center">
              <Button
                className="bg-red-600 hover:bg-red-700 text-white font-medium py-3 px-6 rounded-full flex items-center gap-2"
                onClick={() => window.open("https://www.youtube.com/@hopetechoff", "_blank")}
              >
                <Youtube className="w-5 h-5" />
                YouTube Channel
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-12 space-y-3">
            <div className="text-gray-400 text-sm">© 2025 Hope X. All rights reserved.</div>
            <div className="text-gray-500 text-xs">Made By Hope-X</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
