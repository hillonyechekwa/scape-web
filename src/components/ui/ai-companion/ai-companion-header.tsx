"use client"
import { Avatar, AvatarImage, AvatarFallback } from "../avatar"
import { Button } from "../button"

interface AICompanionHeaderProps {
  userName?: string
  userAvatar?: string
  onNotifications?: () => void
}

export function AICompanionHeader({ userName = "Alex", userAvatar, onNotifications }: AICompanionHeaderProps) {
  return (
    <header className="flex justify-between items-center pb-6">
      <div className="flex items-center space-x-3">
      </div>
      <div className="flex items-center space-x-4">
        <Button
          onClick={onNotifications}
          variant="ghost"
          size="icon"
          className="relative p-2 rounded-full hover:bg-gray-200"
        >
          <span className="material-symbols-outlined text-gray-600">notifications</span>
          <span className="absolute top-1 right-1 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-blue-50"></span>
        </Button>
        <Avatar className="w-10 h-10 border-2 border-blue-600">
          <AvatarImage
            src={
              userAvatar ||
              "https://lh3.googleusercontent.com/aida-public/AB6AXuB8_GVbxRIQAAfouiQlUNFE8X454L8a6QhsO2t5-gp1CvR58mol_kpMqvdVPzMP21J1bh0Qyn5_OhJG3XWcOhw_4ArcMN2zrN06X_MkCg7Vyw0YOBq_OpjBzEZl7y1EDPsHojtc3bgzpe-2A8YnijWiJ5GIJXqXUbpVCzgVvjmlGR6M6Fuo46l3qfCmyDNPMjTiGEM4F0eHrvYYmDKblF1BSiE-DklSJPFZ5df1FiXl0q4eJekZ3CeCPv19XCbg64QnRJTm1oFsNAM"
            }
            alt={userName}
          />
          <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
