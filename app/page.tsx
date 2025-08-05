"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { useToast } from "@/components/ui/use-toast"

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
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Welcome TO Hope X I am Hope X, a tech enthusiasts, bot specialist, Elite tech security and Founder of Hope
              X Explore my world
            </p>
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
                onClick={() => window.open("https://t.me/@hope_xmd", "_blank")}
              >
                Telegram Contact
              </Button>
            </div>

            {/* Second row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mx-auto max-w-md">
              <Button
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-full"
                onClick={() => window.open("https://whatsapp.com/channel/0029Vb6POdNDZ4LWQEfwfj29", "_blank")}
              >
                WhatsApp Channel Backup
              </Button>
              <Button
                className="bg-gray-600 hover:bg-gray-500 text-white font-medium py-3 px-4 rounded-full"
                onClick={handleComingSoonClick}
              >
                Hope X Coming Soon
              </Button>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center mt-12 space-y-3">
            <div className="text-gray-400 text-sm">© 2024 Hope X. All rights reserved.</div>
            <div className="text-gray-500 text-xs">made by firekid</div>
          </div>
        </Card>
      </div>
    </div>
  )
}
